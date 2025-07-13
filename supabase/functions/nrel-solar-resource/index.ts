import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { lat, lon } = await req.json();
    
    if (!lat || !lon) {
      throw new Error('Latitude and longitude are required');
    }

    // NREL Solar Resource API (no API key required for basic usage)
    const nrelUrl = `https://developer.nrel.gov/api/solar/solar_resource/v1.json?api_key=DEMO_KEY&lat=${lat}&lon=${lon}`;
    
    console.log(`Fetching solar data for coordinates: ${lat}, ${lon}`);
    
    const response = await fetch(nrelUrl);
    
    if (!response.ok) {
      throw new Error(`NREL API error: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    
    // Extract key solar resource data
    const solarData = {
      location: {
        lat: data.inputs.lat,
        lon: data.inputs.lon,
        elevation: data.outputs.elevation
      },
      solarResource: {
        avgDNI: data.outputs.avg_dni?.annual || 0, // Direct Normal Irradiance
        avgGHI: data.outputs.avg_ghi?.annual || 0, // Global Horizontal Irradiance
        avgLatTilt: data.outputs.avg_lat_tilt?.annual || 0, // Latitude Tilt Irradiance
        monthlyData: {
          dni: data.outputs.avg_dni?.monthly || [],
          ghi: data.outputs.avg_ghi?.monthly || [],
          latTilt: data.outputs.avg_lat_tilt?.monthly || []
        }
      },
      metadata: {
        distance: data.outputs.distance || 0,
        timezone: data.outputs.timezone || 0
      }
    };

    console.log('Solar resource data retrieved successfully');
    
    return new Response(JSON.stringify(solarData), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error in nrel-solar-resource function:', error);
    return new Response(JSON.stringify({ 
      error: error.message,
      details: 'Failed to fetch solar resource data'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});