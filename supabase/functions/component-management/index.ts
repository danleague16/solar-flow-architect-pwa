import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface ComponentRequest {
  action: 'list' | 'get' | 'create' | 'update' | 'delete' | 'search' | 'pricing'
  category?: string
  componentId?: string
  searchQuery?: string
  filters?: {
    manufacturer?: string
    powerRange?: { min: number; max: number }
    priceRange?: { min: number; max: number }
    efficiency?: { min: number; max: number }
  }
  component?: {
    name: string
    manufacturer?: string
    model?: string
    description?: string
    category_id: string
    specifications?: any
    power_rating_w?: number
    voltage_v?: number
    current_a?: number
    efficiency_percent?: number
    warranty_years?: number
    dimensions_mm?: any
    weight_kg?: number
    certifications?: string[]
    standards_compliance?: string[]
    base_price_ngn?: number
    availability_status?: string
    lead_time_days?: number
    image_url?: string
  }
  pricing?: {
    component_id: string
    supplier_name: string
    supplier_contact?: string
    price_ngn: number
    quantity_min?: number
    quantity_max?: number
    price_type?: string
    discount_percent?: number
    valid_from?: string
    valid_until?: string
    location?: string
    shipping_cost_ngn?: number
    shipping_time_days?: number
    notes?: string
  }
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // Create Supabase client
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      {
        global: {
          headers: { Authorization: req.headers.get('Authorization')! },
        },
      }
    )

    // Get user from auth header
    const authHeader = req.headers.get('Authorization')
    if (!authHeader) {
      throw new Error('No authorization header')
    }

    const { data: { user }, error: userError } = await supabaseClient.auth.getUser(
      authHeader.replace('Bearer ', '')
    )

    if (userError || !user) {
      throw new Error('Invalid user token')
    }

    const requestData: ComponentRequest = await req.json()
    const { action } = requestData

    let result: any

    switch (action) {
      case 'list':
        result = await listComponents(supabaseClient, requestData)
        break
      
      case 'get':
        if (!requestData.componentId) {
          throw new Error('Component ID is required')
        }
        result = await getComponent(supabaseClient, requestData.componentId)
        break
      
      case 'create':
        if (!requestData.component) {
          throw new Error('Component data is required')
        }
        result = await createComponent(supabaseClient, requestData.component, user.id)
        break
      
      case 'update':
        if (!requestData.componentId || !requestData.component) {
          throw new Error('Component ID and data are required')
        }
        result = await updateComponent(supabaseClient, requestData.componentId, requestData.component, user.id)
        break
      
      case 'delete':
        if (!requestData.componentId) {
          throw new Error('Component ID is required')
        }
        result = await deleteComponent(supabaseClient, requestData.componentId, user.id)
        break
      
      case 'search':
        result = await searchComponents(supabaseClient, requestData)
        break
      
      case 'pricing':
        if (requestData.pricing) {
          result = await addComponentPricing(supabaseClient, requestData.pricing)
        } else if (requestData.componentId) {
          result = await getComponentPricing(supabaseClient, requestData.componentId)
        } else {
          throw new Error('Either pricing data or component ID is required')
        }
        break
      
      default:
        throw new Error(`Unknown action: ${action}`)
    }

    return new Response(
      JSON.stringify({ success: true, data: result }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      },
    )

  } catch (error) {
    console.error('Error in component-management function:', error)
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message || 'An unexpected error occurred' 
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      },
    )
  }
})

// Helper functions

async function listComponents(supabaseClient: any, request: ComponentRequest) {
  let query = supabaseClient
    .from('solar_components')
    .select(`
      *,
      component_categories!inner(name, display_name, icon_name, color_scheme)
    `)
    .eq('is_active', true)
    .order('name')

  // Apply category filter
  if (request.category) {
    query = query.eq('component_categories.name', request.category)
  }

  // Apply filters
  if (request.filters) {
    const { manufacturer, powerRange, priceRange, efficiency } = request.filters
    
    if (manufacturer) {
      query = query.ilike('manufacturer', `%${manufacturer}%`)
    }
    
    if (powerRange) {
      query = query.gte('power_rating_w', powerRange.min)
                   .lte('power_rating_w', powerRange.max)
    }
    
    if (priceRange) {
      query = query.gte('base_price_ngn', priceRange.min)
                   .lte('base_price_ngn', priceRange.max)
    }
    
    if (efficiency) {
      query = query.gte('efficiency_percent', efficiency.min)
                   .lte('efficiency_percent', efficiency.max)
    }
  }

  const { data, error } = await query

  if (error) {
    throw new Error(`Failed to fetch components: ${error.message}`)
  }

  return data
}

async function getComponent(supabaseClient: any, componentId: string) {
  const { data, error } = await supabaseClient
    .from('solar_components')
    .select(`
      *,
      component_categories(name, display_name, icon_name, color_scheme)
    `)
    .eq('id', componentId)
    .single()

  if (error) {
    throw new Error(`Failed to fetch component: ${error.message}`)
  }

  return data
}

async function createComponent(supabaseClient: any, component: any, userId: string) {
  const componentData = {
    ...component,
    created_by: userId,
    is_active: true
  }

  const { data, error } = await supabaseClient
    .from('solar_components')
    .insert([componentData])
    .select()
    .single()

  if (error) {
    throw new Error(`Failed to create component: ${error.message}`)
  }

  return data
}

async function updateComponent(supabaseClient: any, componentId: string, component: any, userId: string) {
  const { data, error } = await supabaseClient
    .from('solar_components')
    .update(component)
    .eq('id', componentId)
    .select()
    .single()

  if (error) {
    throw new Error(`Failed to update component: ${error.message}`)
  }

  return data
}

async function deleteComponent(supabaseClient: any, componentId: string, userId: string) {
  // Soft delete by setting is_active to false
  const { data, error } = await supabaseClient
    .from('solar_components')
    .update({ is_active: false })
    .eq('id', componentId)
    .select()
    .single()

  if (error) {
    throw new Error(`Failed to delete component: ${error.message}`)
  }

  return data
}

async function searchComponents(supabaseClient: any, request: ComponentRequest) {
  if (!request.searchQuery) {
    return await listComponents(supabaseClient, request)
  }

  const searchTerm = `%${request.searchQuery}%`
  
  const { data, error } = await supabaseClient
    .from('solar_components')
    .select(`
      *,
      component_categories(name, display_name, icon_name, color_scheme)
    `)
    .eq('is_active', true)
    .or(`name.ilike.${searchTerm},manufacturer.ilike.${searchTerm},model.ilike.${searchTerm},description.ilike.${searchTerm}`)
    .order('name')

  if (error) {
    throw new Error(`Failed to search components: ${error.message}`)
  }

  return data
}

async function getComponentPricing(supabaseClient: any, componentId: string) {
  const { data, error } = await supabaseClient
    .from('component_pricing')
    .select('*')
    .eq('component_id', componentId)
    .eq('is_active', true)
    .order('price_ngn')

  if (error) {
    throw new Error(`Failed to fetch component pricing: ${error.message}`)
  }

  return data
}

async function addComponentPricing(supabaseClient: any, pricing: any) {
  const { data, error } = await supabaseClient
    .from('component_pricing')
    .insert([pricing])
    .select()
    .single()

  if (error) {
    throw new Error(`Failed to add component pricing: ${error.message}`)
  }

  return data
}