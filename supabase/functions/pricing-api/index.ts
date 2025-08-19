import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface PricingRequest {
  action: 'fetch' | 'update' | 'compare' | 'history'
  componentId?: string
  componentType?: string
  manufacturer?: string
  model?: string
  location?: string
  quantity?: number
  sources?: string[] // ['local', 'alibaba', 'amazon', 'jumia']
}

interface PriceSource {
  name: string
  url?: string
  price: number
  currency: string
  availability: string
  supplier: string
  location?: string
  shippingCost?: number
  shippingTime?: number
  lastUpdated: string
  reliability: number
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

    const requestData: PricingRequest = await req.json()
    const { action } = requestData

    let result: any

    switch (action) {
      case 'fetch':
        result = await fetchComponentPricing(supabaseClient, requestData)
        break
      
      case 'update':
        result = await updateComponentPricing(supabaseClient, requestData)
        break
      
      case 'compare':
        result = await compareComponentPricing(supabaseClient, requestData)
        break
      
      case 'history':
        result = await getPricingHistory(supabaseClient, requestData)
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
    console.error('Error in pricing-api function:', error)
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

async function fetchComponentPricing(supabaseClient: any, request: PricingRequest): Promise<PriceSource[]> {
  const sources = request.sources || ['local', 'market_estimate']
  const results: PriceSource[] = []

  // Fetch from local database first
  if (sources.includes('local')) {
    const localPrices = await fetchLocalPricing(supabaseClient, request)
    results.push(...localPrices)
  }

  // Fetch from external sources (simulated for now)
  if (sources.includes('market_estimate')) {
    const marketEstimate = await generateMarketEstimate(request)
    results.push(marketEstimate)
  }

  // Add Nigerian market-specific sources
  if (sources.includes('nigerian_suppliers')) {
    const nigerianPrices = await fetchNigerianSupplierPricing(request)
    results.push(...nigerianPrices)
  }

  return results.sort((a, b) => a.price - b.price)
}

async function fetchLocalPricing(supabaseClient: any, request: PricingRequest): Promise<PriceSource[]> {
  let query = supabaseClient
    .from('component_pricing')
    .select(`
      *,
      solar_components(name, manufacturer, model)
    `)
    .eq('is_active', true)

  if (request.componentId) {
    query = query.eq('component_id', request.componentId)
  }

  if (request.location) {
    query = query.ilike('location', `%${request.location}%`)
  }

  const { data, error } = await query.order('price_ngn')

  if (error) {
    console.error('Error fetching local pricing:', error)
    return []
  }

  return data.map((item: any) => ({
    name: 'Local Database',
    price: item.price_ngn,
    currency: item.currency || 'NGN',
    availability: 'Available',
    supplier: item.supplier_name,
    location: item.location,
    shippingCost: item.shipping_cost_ngn,
    shippingTime: item.shipping_time_days,
    lastUpdated: item.updated_at,
    reliability: item.reliability_score || 7
  }))
}

async function generateMarketEstimate(request: PricingRequest): Promise<PriceSource> {
  // This is a simplified market estimation algorithm
  // In a real implementation, this would use ML models and market data
  
  let basePrice = 50000 // Default base price in NGN
  
  // Estimate based on component type
  if (request.componentType) {
    const priceMultipliers: { [key: string]: number } = {
      'panels': 120000,
      'inverters': 500000,
      'batteries': 300000,
      'charge_controllers': 150000,
      'mounting': 25000,
      'protection': 15000,
      'monitoring': 80000,
      'cables': 5000,
      'accessories': 10000
    }
    basePrice = priceMultipliers[request.componentType] || basePrice
  }

  // Apply quantity discounts
  if (request.quantity && request.quantity > 1) {
    const discountRate = Math.min(0.3, (request.quantity - 1) * 0.05) // Max 30% discount
    basePrice *= (1 - discountRate)
  }

  // Add market volatility (±15%)
  const volatility = (Math.random() - 0.5) * 0.3
  const estimatedPrice = basePrice * (1 + volatility)

  return {
    name: 'Market Estimate',
    price: Math.round(estimatedPrice),
    currency: 'NGN',
    availability: 'Estimated',
    supplier: 'Market Analysis',
    location: request.location || 'Nigeria',
    lastUpdated: new Date().toISOString(),
    reliability: 6
  }
}

async function fetchNigerianSupplierPricing(request: PricingRequest): Promise<PriceSource[]> {
  // Simulated Nigerian supplier data
  // In a real implementation, this would integrate with actual supplier APIs
  
  const suppliers = [
    {
      name: 'Lagos Solar Hub',
      location: 'Lagos',
      reliability: 8,
      priceMultiplier: 1.0,
      shippingCost: 5000,
      shippingTime: 3
    },
    {
      name: 'Abuja Energy Solutions',
      location: 'Abuja',
      reliability: 7,
      priceMultiplier: 1.1,
      shippingCost: 8000,
      shippingTime: 5
    },
    {
      name: 'Port Harcourt Solar',
      location: 'Port Harcourt',
      reliability: 6,
      priceMultiplier: 1.15,
      shippingCost: 12000,
      shippingTime: 7
    }
  ]

  const marketEstimate = await generateMarketEstimate(request)
  const basePrice = marketEstimate.price

  return suppliers.map(supplier => ({
    name: 'Nigerian Supplier',
    price: Math.round(basePrice * supplier.priceMultiplier),
    currency: 'NGN',
    availability: 'Available',
    supplier: supplier.name,
    location: supplier.location,
    shippingCost: supplier.shippingCost,
    shippingTime: supplier.shippingTime,
    lastUpdated: new Date().toISOString(),
    reliability: supplier.reliability
  }))
}

async function updateComponentPricing(supabaseClient: any, request: PricingRequest) {
  if (!request.componentId) {
    throw new Error('Component ID is required for price updates')
  }

  // Fetch latest pricing from all sources
  const latestPrices = await fetchComponentPricing(supabaseClient, {
    ...request,
    sources: ['market_estimate', 'nigerian_suppliers']
  })

  // Update database with new pricing data
  const updates = []
  for (const priceData of latestPrices) {
    const { data, error } = await supabaseClient
      .from('component_pricing')
      .upsert({
        component_id: request.componentId,
        supplier_name: priceData.supplier,
        price_ngn: priceData.price,
        currency: priceData.currency,
        location: priceData.location,
        shipping_cost_ngn: priceData.shippingCost || 0,
        shipping_time_days: priceData.shippingTime || 7,
        price_source: 'api',
        reliability_score: priceData.reliability,
        last_verified: new Date().toISOString(),
        is_active: true
      })
      .select()

    if (!error) {
      updates.push(data)
    }
  }

  return {
    updated_count: updates.length,
    latest_prices: latestPrices
  }
}

async function compareComponentPricing(supabaseClient: any, request: PricingRequest) {
  const allPrices = await fetchComponentPricing(supabaseClient, {
    ...request,
    sources: ['local', 'market_estimate', 'nigerian_suppliers']
  })

  const analysis = {
    lowest_price: Math.min(...allPrices.map(p => p.price)),
    highest_price: Math.max(...allPrices.map(p => p.price)),
    average_price: allPrices.reduce((sum, p) => sum + p.price, 0) / allPrices.length,
    price_variance: 0,
    recommended_supplier: null as PriceSource | null,
    all_prices: allPrices
  }

  // Calculate price variance
  const variance = allPrices.reduce((sum, p) => sum + Math.pow(p.price - analysis.average_price, 2), 0) / allPrices.length
  analysis.price_variance = Math.sqrt(variance)

  // Recommend supplier based on price, reliability, and shipping
  analysis.recommended_supplier = allPrices.reduce((best, current) => {
    const currentScore = (current.reliability * 0.4) + 
                        ((analysis.highest_price - current.price) / analysis.highest_price * 0.4) +
                        ((30 - (current.shippingTime || 7)) / 30 * 0.2)
    
    const bestScore = best ? (best.reliability * 0.4) + 
                            ((analysis.highest_price - best.price) / analysis.highest_price * 0.4) +
                            ((30 - (best.shippingTime || 7)) / 30 * 0.2) : 0
    
    return currentScore > bestScore ? current : best
  }, null as PriceSource | null)

  return analysis
}

async function getPricingHistory(supabaseClient: any, request: PricingRequest) {
  if (!request.componentId) {
    throw new Error('Component ID is required for pricing history')
  }

  const { data, error } = await supabaseClient
    .from('component_pricing')
    .select('*')
    .eq('component_id', request.componentId)
    .order('created_at', { ascending: false })
    .limit(50)

  if (error) {
    throw new Error(`Failed to fetch pricing history: ${error.message}`)
  }

  // Group by supplier and calculate trends
  const supplierHistory: { [key: string]: any[] } = {}
  data.forEach((record: any) => {
    if (!supplierHistory[record.supplier_name]) {
      supplierHistory[record.supplier_name] = []
    }
    supplierHistory[record.supplier_name].push({
      price: record.price_ngn,
      date: record.created_at,
      reliability: record.reliability_score
    })
  })

  // Calculate price trends
  const trends = Object.entries(supplierHistory).map(([supplier, history]) => {
    const sortedHistory = history.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    const latestPrice = sortedHistory[sortedHistory.length - 1]?.price || 0
    const oldestPrice = sortedHistory[0]?.price || 0
    const trend = oldestPrice > 0 ? ((latestPrice - oldestPrice) / oldestPrice * 100) : 0

    return {
      supplier,
      current_price: latestPrice,
      price_trend_percent: trend,
      data_points: sortedHistory.length,
      history: sortedHistory
    }
  })

  return {
    component_id: request.componentId,
    total_records: data.length,
    supplier_trends: trends,
    raw_data: data
  }
}