export interface Portfolio {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface Facility {
  id: string;
  portfolio_id?: string;
  user_id: string;
  name: string;
  facility_type: 'solar' | 'wind' | 'hybrid' | 'commercial' | 'residential';
  location_lat?: number;
  location_lon?: number;
  address?: string;
  capacity_kw?: number;
  annual_consumption_kwh?: number;
  benchmark_score?: number; // 1-5 star rating
  status: 'planning' | 'design' | 'construction' | 'operational' | 'maintenance';
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  facility_id: string;
  user_id: string;
  name: string;
  project_type: 'solar_pv' | 'wind' | 'energy_efficiency' | 'storage';
  status: 'feasibility' | 'design' | 'approved' | 'implementation' | 'completed';
  
  // Technical parameters
  system_capacity_kw?: number;
  annual_generation_kwh?: number;
  capacity_factor?: number;
  
  // Financial parameters
  capital_cost?: number;
  annual_savings?: number;
  npv?: number;
  irr?: number;
  payback_years?: number;
  lcoe?: number;
  
  // Risk assessment
  financial_risk_score?: number; // 1-5
  technical_risk_score?: number; // 1-5
  
  // Environmental impact
  annual_co2_reduction_tons?: number;
  
  created_at: string;
  updated_at: string;
}

export interface PerformanceData {
  id: string;
  project_id?: string;
  facility_id: string;
  user_id: string;
  measurement_date: string;
  actual_generation_kwh?: number;
  predicted_generation_kwh?: number;
  actual_consumption_kwh?: number;
  predicted_consumption_kwh?: number;
  actual_savings?: number;
  predicted_savings?: number;
  performance_ratio?: number;
  created_at: string;
}

export interface BenchmarkData {
  id: string;
  facility_type: string;
  region?: string;
  climate_zone?: string;
  avg_capacity_factor?: number;
  avg_annual_generation_kwh_per_kw?: number;
  avg_lcoe?: number;
  avg_co2_intensity?: number;
  percentile_25?: number;
  percentile_50?: number;
  percentile_75?: number;
  percentile_90?: number;
  created_at: string;
  updated_at: string;
}

export interface AnalysisDashboardData {
  facility: Facility;
  projects: Project[];
  performanceData: PerformanceData[];
  benchmarkData?: BenchmarkData;
  riskScore: number;
  opportunityScore: number;
  recommendations: string[];
}