-- Create comprehensive project management tables for RETScreen-style analysis

-- Enhanced projects table with comprehensive fields
ALTER TABLE projects ADD COLUMN IF NOT EXISTS project_description TEXT;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS template_type TEXT DEFAULT 'custom';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS analysis_step INTEGER DEFAULT 1;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS is_completed BOOLEAN DEFAULT FALSE;

-- Location and climate data
CREATE TABLE IF NOT EXISTS project_location_data (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID NOT NULL,
  user_id UUID NOT NULL,
  latitude NUMERIC NOT NULL,
  longitude NUMERIC NOT NULL,
  elevation_m NUMERIC,
  climate_zone TEXT,
  heating_degree_days NUMERIC,
  cooling_degree_days NUMERIC,
  average_temperature NUMERIC,
  annual_solar_radiation NUMERIC,
  wind_resource_class INTEGER,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Facility detailed specifications
CREATE TABLE IF NOT EXISTS facility_specifications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  facility_id UUID NOT NULL,
  user_id UUID NOT NULL,
  floor_area_m2 NUMERIC,
  occupancy_count INTEGER,
  operating_hours_per_day NUMERIC DEFAULT 8,
  operating_days_per_week NUMERIC DEFAULT 5,
  heating_system_type TEXT,
  cooling_system_type TEXT,
  lighting_type TEXT,
  insulation_level TEXT,
  window_type TEXT,
  building_vintage TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Energy model data
CREATE TABLE IF NOT EXISTS energy_model (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID NOT NULL,
  user_id UUID NOT NULL,
  month INTEGER NOT NULL CHECK (month >= 1 AND month <= 12),
  baseline_consumption_kwh NUMERIC DEFAULT 0,
  renewable_generation_kwh NUMERIC DEFAULT 0,
  net_consumption_kwh NUMERIC DEFAULT 0,
  peak_demand_kw NUMERIC DEFAULT 0,
  capacity_factor NUMERIC,
  system_efficiency NUMERIC,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Cost analysis data
CREATE TABLE IF NOT EXISTS cost_analysis (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID NOT NULL,
  user_id UUID NOT NULL,
  equipment_cost NUMERIC DEFAULT 0,
  installation_cost NUMERIC DEFAULT 0,
  soft_costs NUMERIC DEFAULT 0,
  annual_om_cost NUMERIC DEFAULT 0,
  replacement_cost NUMERIC DEFAULT 0,
  fuel_cost_per_unit NUMERIC DEFAULT 0,
  electricity_rate NUMERIC DEFAULT 0,
  escalation_rate NUMERIC DEFAULT 0.03,
  discount_rate NUMERIC DEFAULT 0.06,
  project_life_years INTEGER DEFAULT 25,
  incentives_amount NUMERIC DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Emissions analysis
CREATE TABLE IF NOT EXISTS emissions_analysis (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID NOT NULL,
  user_id UUID NOT NULL,
  baseline_emissions_co2_tons NUMERIC DEFAULT 0,
  annual_emission_reduction_co2_tons NUMERIC DEFAULT 0,
  lifetime_emission_reduction_co2_tons NUMERIC DEFAULT 0,
  carbon_credit_price_per_ton NUMERIC DEFAULT 0,
  emission_factor_kg_co2_per_kwh NUMERIC DEFAULT 0.5,
  ghg_protocol_compliant BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Financial analysis results
CREATE TABLE IF NOT EXISTS financial_analysis (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID NOT NULL,
  user_id UUID NOT NULL,
  net_present_value NUMERIC DEFAULT 0,
  internal_rate_of_return NUMERIC DEFAULT 0,
  simple_payback_years NUMERIC DEFAULT 0,
  discounted_payback_years NUMERIC DEFAULT 0,
  levelized_cost_of_energy NUMERIC DEFAULT 0,
  benefit_cost_ratio NUMERIC DEFAULT 0,
  annual_cash_flow JSONB, -- Store year-by-year cash flows
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Risk and sensitivity analysis
CREATE TABLE IF NOT EXISTS risk_analysis (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID NOT NULL,
  user_id UUID NOT NULL,
  technical_risk_score INTEGER DEFAULT 3 CHECK (technical_risk_score >= 1 AND technical_risk_score <= 5),
  financial_risk_score INTEGER DEFAULT 3 CHECK (financial_risk_score >= 1 AND financial_risk_score <= 5),
  market_risk_score INTEGER DEFAULT 3 CHECK (market_risk_score >= 1 AND market_risk_score <= 5),
  regulatory_risk_score INTEGER DEFAULT 3 CHECK (regulatory_risk_score >= 1 AND regulatory_risk_score <= 5),
  overall_risk_score NUMERIC DEFAULT 0,
  sensitivity_parameters JSONB, -- Store sensitivity analysis data
  monte_carlo_results JSONB, -- Store Monte Carlo simulation results
  mitigation_strategies TEXT[],
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all new tables
ALTER TABLE project_location_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE facility_specifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE energy_model ENABLE ROW LEVEL SECURITY;
ALTER TABLE cost_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE emissions_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE financial_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE risk_analysis ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for project_location_data
CREATE POLICY "Users can view their own project location data" 
ON project_location_data FOR SELECT 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can create their own project location data" 
ON project_location_data FOR INSERT 
WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "Users can update their own project location data" 
ON project_location_data FOR UPDATE 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can delete their own project location data" 
ON project_location_data FOR DELETE 
USING (auth.uid()::text = user_id::text);

-- Create RLS policies for facility_specifications
CREATE POLICY "Users can view their own facility specifications" 
ON facility_specifications FOR SELECT 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can create their own facility specifications" 
ON facility_specifications FOR INSERT 
WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "Users can update their own facility specifications" 
ON facility_specifications FOR UPDATE 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can delete their own facility specifications" 
ON facility_specifications FOR DELETE 
USING (auth.uid()::text = user_id::text);

-- Create RLS policies for energy_model
CREATE POLICY "Users can view their own energy model data" 
ON energy_model FOR SELECT 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can create their own energy model data" 
ON energy_model FOR INSERT 
WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "Users can update their own energy model data" 
ON energy_model FOR UPDATE 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can delete their own energy model data" 
ON energy_model FOR DELETE 
USING (auth.uid()::text = user_id::text);

-- Create RLS policies for cost_analysis
CREATE POLICY "Users can view their own cost analysis" 
ON cost_analysis FOR SELECT 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can create their own cost analysis" 
ON cost_analysis FOR INSERT 
WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "Users can update their own cost analysis" 
ON cost_analysis FOR UPDATE 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can delete their own cost analysis" 
ON cost_analysis FOR DELETE 
USING (auth.uid()::text = user_id::text);

-- Create RLS policies for emissions_analysis
CREATE POLICY "Users can view their own emissions analysis" 
ON emissions_analysis FOR SELECT 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can create their own emissions analysis" 
ON emissions_analysis FOR INSERT 
WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "Users can update their own emissions analysis" 
ON emissions_analysis FOR UPDATE 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can delete their own emissions analysis" 
ON emissions_analysis FOR DELETE 
USING (auth.uid()::text = user_id::text);

-- Create RLS policies for financial_analysis
CREATE POLICY "Users can view their own financial analysis" 
ON financial_analysis FOR SELECT 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can create their own financial analysis" 
ON financial_analysis FOR INSERT 
WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "Users can update their own financial analysis" 
ON financial_analysis FOR UPDATE 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can delete their own financial analysis" 
ON financial_analysis FOR DELETE 
USING (auth.uid()::text = user_id::text);

-- Create RLS policies for risk_analysis
CREATE POLICY "Users can view their own risk analysis" 
ON risk_analysis FOR SELECT 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can create their own risk analysis" 
ON risk_analysis FOR INSERT 
WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "Users can update their own risk analysis" 
ON risk_analysis FOR UPDATE 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can delete their own risk analysis" 
ON risk_analysis FOR DELETE 
USING (auth.uid()::text = user_id::text);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_project_location_data_project_id ON project_location_data(project_id);
CREATE INDEX IF NOT EXISTS idx_facility_specifications_facility_id ON facility_specifications(facility_id);
CREATE INDEX IF NOT EXISTS idx_energy_model_project_id ON energy_model(project_id);
CREATE INDEX IF NOT EXISTS idx_cost_analysis_project_id ON cost_analysis(project_id);
CREATE INDEX IF NOT EXISTS idx_emissions_analysis_project_id ON emissions_analysis(project_id);
CREATE INDEX IF NOT EXISTS idx_financial_analysis_project_id ON financial_analysis(project_id);
CREATE INDEX IF NOT EXISTS idx_risk_analysis_project_id ON risk_analysis(project_id);

-- Create triggers for updated_at timestamps
CREATE TRIGGER update_project_location_data_updated_at
  BEFORE UPDATE ON project_location_data
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_facility_specifications_updated_at
  BEFORE UPDATE ON facility_specifications
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_energy_model_updated_at
  BEFORE UPDATE ON energy_model
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_cost_analysis_updated_at
  BEFORE UPDATE ON cost_analysis
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_emissions_analysis_updated_at
  BEFORE UPDATE ON emissions_analysis
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_financial_analysis_updated_at
  BEFORE UPDATE ON financial_analysis
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_risk_analysis_updated_at
  BEFORE UPDATE ON risk_analysis
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();