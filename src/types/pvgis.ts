// PVGIS API Types for Solar Energy Data Integration
// Based on PVGIS v5.2 API documentation

// Base coordinates interface
export interface PVGISCoordinates {
  lat: number;
  lon: number;
}

// PVGIS API Parameters
export interface PVGISPVCalcParams extends PVGISCoordinates {
  peakpower?: number; // Nominal power of the PV system (kW)
  loss?: number; // Sum of system losses (%)
  angle?: number; // Inclination angle from horizontal (degrees)
  aspect?: number; // Orientation (azimuth) angle (degrees)
  mountingplace?: 'free' | 'building'; // Type of mounting
  trackingtype?: 0 | 1 | 2; // 0=fixed, 1=single-axis, 2=two-axis
  pvtechchoice?: 'crystSi' | 'CIS' | 'CdTe' | 'Unknown'; // PV technology
  outputformat?: 'json' | 'csv';
  startyear?: number;
  endyear?: number;
  raddatabase?: string; // Solar radiation database
  browser?: 0 | 1; // For browser compatibility
}

export interface PVGISSeriesCalcParams extends PVGISCoordinates {
  startyear: number;
  endyear: number;
  pvcalculation?: 0 | 1; // Include PV calculation
  peakpower?: number;
  loss?: number;
  angle?: number;
  aspect?: number;
  pvtechchoice?: 'crystSi' | 'CIS' | 'CdTe' | 'Unknown';
  outputformat?: 'json' | 'csv';
  raddatabase?: string;
}

export interface PVGISTMYParams extends PVGISCoordinates {
  outputformat?: 'json' | 'csv';
  raddatabase?: string;
  browser?: 0 | 1;
}

// PVGIS API Response Types
export interface PVGISMonthlyData {
  month: number;
  E_d: number; // Average daily energy production (kWh)
  E_m: number; // Average monthly energy production (kWh)
  H_d: number; // Average daily sum of global irradiation (kWh/m²)
  H_m: number; // Average monthly sum of global irradiation (kWh/m²)
  SD_m: number; // Standard deviation of monthly energy production (kWh)
}

export interface PVGISYearlyTotals {
  E_d: number; // Average daily energy production (kWh)
  E_m: number; // Average monthly energy production (kWh)
  E_y: number; // Average yearly energy production (kWh)
  H_d: number; // Average daily sum of global irradiation (kWh/m²)
  H_m: number; // Average monthly sum of global irradiation (kWh/m²)
  H_y: number; // Average yearly sum of global irradiation (kWh/m²)
  SD_m: number; // Standard deviation of monthly energy production (kWh)
  SD_y: number; // Standard deviation of yearly energy production (kWh)
  l_aoi: number; // Angle of incidence loss (%)
  l_spec: number; // Spectral loss (%)
  l_tg: number; // Temperature and irradiance loss (%)
  l_total: number; // Total loss (%)
}

export interface PVGISInputs {
  location: {
    latitude: number;
    longitude: number;
    elevation: number;
  };
  meteo_data: {
    radiation_db: string;
    meteo_db: string;
    year_min: number;
    year_max: number;
    use_horizon: boolean;
    horizon_db?: string;
  };
  mounting_system?: {
    fixed?: {
      slope: {
        value: number;
        optimal: boolean;
      };
      azimuth: {
        value: number;
        optimal: boolean;
      };
      type: string;
    };
  };
  pv_module: {
    technology: string;
    peak_power: number;
    system_loss: number;
  };
}

export interface PVGISPVCalcResponse {
  inputs: PVGISInputs;
  outputs: {
    monthly: PVGISMonthlyData[];
    totals: PVGISYearlyTotals;
  };
}

// Hourly data types for seriescalc
export interface PVGISHourlyData {
  time: string; // ISO datetime string
  P: number; // PV system power (W)
  'G(i)': number; // Global irradiance on inclined plane (W/m²)
  'Gb(i)': number; // Beam irradiance on inclined plane (W/m²)
  'Gd(i)': number; // Diffuse irradiance on inclined plane (W/m²)
  'Gr(i)': number; // Reflected irradiance on inclined plane (W/m²)
  H_sun: number; // Sun height (degrees)
  T2m: number; // Air temperature at 2m (°C)
  WS10m: number; // Wind speed at 10m (m/s)
  Int: number; // 1=interpolated, 0=not interpolated
}

export interface PVGISSeriesCalcResponse {
  inputs: PVGISInputs;
  outputs: {
    hourly: PVGISHourlyData[];
  };
}

// TMY (Typical Meteorological Year) data types
export interface PVGISTMYData {
  time: string;
  T2m: number; // Air temperature at 2m (°C)
  RH: number; // Relative humidity (%)
  'G(h)': number; // Global horizontal irradiance (W/m²)
  'Gb(n)': number; // Direct normal irradiance (W/m²)
  'Gd(h)': number; // Diffuse horizontal irradiance (W/m²)
  IR_h: number; // Infrared radiation downward (W/m²)
  WS10m: number; // Wind speed at 10m (m/s)
  WD10m: number; // Wind direction at 10m (degrees)
  SP: number; // Surface pressure (Pa)
}

export interface PVGISTMYResponse {
  inputs: {
    location: {
      latitude: number;
      longitude: number;
      elevation: number;
    };
    meteo_data: {
      radiation_db: string;
      meteo_db: string;
      year_min: number;
      year_max: number;
    };
  };
  outputs: {
    tmy_hourly: PVGISTMYData[];
  };
}

// Error response type
export interface PVGISErrorResponse {
  status: string;
  message: string;
}

// Union type for all possible PVGIS responses
export type PVGISResponse = PVGISPVCalcResponse | PVGISSeriesCalcResponse | PVGISTMYResponse | PVGISErrorResponse;

// Utility types for frontend components
export interface PVGISAnalysisResult {
  location: {
    latitude: number;
    longitude: number;
    elevation: number;
  };
  systemConfig: {
    peakPower: number;
    systemLoss: number;
    tilt: number;
    azimuth: number;
    technology: string;
  };
  energyProduction: {
    daily: number;
    monthly: number;
    yearly: number;
  };
  irradiation: {
    daily: number;
    monthly: number;
    yearly: number;
  };
  performance: {
    specificYield: number; // kWh/kWp
    performanceRatio: number;
    totalLosses: number;
  };
  monthlyData: PVGISMonthlyData[];
  variability: {
    monthlyStdDev: number;
    yearlyStdDev: number;
  };
}

// Configuration for PVGIS API calls
export interface PVGISConfig {
  baseUrl: string;
  version: string;
  defaultParams: {
    outputformat: 'json';
    browser: 0;
  };
  endpoints: {
    pvcalc: string;
    seriescalc: string;
    tmy: string;
  };
}

export const PVGIS_CONFIG: PVGISConfig = {
  baseUrl: 'https://re.jrc.ec.europa.eu/api',
  version: 'v5_2',
  defaultParams: {
    outputformat: 'json',
    browser: 0,
  },
  endpoints: {
    pvcalc: 'PVcalc',
    seriescalc: 'seriescalc',
    tmy: 'tmy',
  },
};