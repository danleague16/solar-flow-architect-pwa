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
    const { 
      lat, 
      lon, 
      system_capacity, 
      module_type = 0, // Standard module
      array_type = 1, // Fixed (open rack)
      azimuth = 180, // South-facing
      tilt = lat, // Default to latitude
      dataset = 'nsrdb',
      losses = 14,
      dc_ac_ratio = 1.2,
      inv_eff = 96,
      radius = 0
    } = await req.json();
    
    if (!lat || !lon || !system_capacity) {
      throw new Error('Latitude, longitude, and system capacity are required');
    }

    // NREL PVWatts API v6
    const pvwattsUrl = new URL('https://developer.nrel.gov/api/pvwatts/v6.json');
    pvwattsUrl.searchParams.append('api_key', 'DEMO_KEY');
    pvwattsUrl.searchParams.append('lat', lat.toString());
    pvwattsUrl.searchParams.append('lon', lon.toString());
    pvwattsUrl.searchParams.append('system_capacity', system_capacity.toString());
    pvwattsUrl.searchParams.append('module_type', module_type.toString());
    pvwattsUrl.searchParams.append('array_type', array_type.toString());
    pvwattsUrl.searchParams.append('azimuth', azimuth.toString());
    pvwattsUrl.searchParams.append('tilt', tilt.toString());
    pvwattsUrl.searchParams.append('dataset', dataset);
    pvwattsUrl.searchParams.append('losses', losses.toString());
    pvwattsUrl.searchParams.append('dc_ac_ratio', dc_ac_ratio.toString());
    pvwattsUrl.searchParams.append('inv_eff', inv_eff.toString());
    pvwattsUrl.searchParams.append('radius', radius.toString());
    
    console.log(`Calculating PV performance for ${system_capacity}kW system at ${lat}, ${lon}`);
    
    const response = await fetch(pvwattsUrl.toString());
    
    if (!response.ok) {
      throw new Error(`PVWatts API error: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    
    // Process and structure the PVWatts data
    const performanceData = {
      systemInfo: {
        capacity: data.inputs.system_capacity,
        location: {
          lat: data.inputs.lat,
          lon: data.inputs.lon,
          elevation: data.station_info?.elevation || 0,
          timezone: data.station_info?.tz || 0
        },
        configuration: {
          moduleType: data.inputs.module_type,
          arrayType: data.inputs.array_type,
          tilt: data.inputs.tilt,
          azimuth: data.inputs.azimuth,
          losses: data.inputs.losses,
          dcAcRatio: data.inputs.dc_ac_ratio,
          inverterEfficiency: data.inputs.inv_eff
        }
      },
      performance: {
        annualGeneration: data.outputs?.ac_annual || 0, // kWh/year
        monthlyGeneration: data.outputs?.ac_monthly || [],
        capacity_factor: data.outputs?.capacity_factor || 0,
        performance_ratio: data.outputs?.performance_ratio || 0,
        solarResourceData: {
          annualSolarRadiation: data.outputs?.solrad_annual || 0,
          monthlySolarRadiation: data.outputs?.solrad_monthly || []
        }
      },
      economics: {
        firstYearSavings: data.outputs?.ac_annual ? (data.outputs.ac_annual * 0.12) : 0, // Estimated at $0.12/kWh
        lcoe_nominal: data.outputs?.lcoe_nominal || 0,
        lcoe_real: data.outputs?.lcoe_real || 0
      }
    };

    console.log(`PV performance calculated: ${performanceData.performance.annualGeneration} kWh/year`);
    
    return new Response(JSON.stringify(performanceData), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error in nrel-pvwatts function:', error);
    return new Response(JSON.stringify({ 
      error: error.message,
      details: 'Failed to calculate PV system performance'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});