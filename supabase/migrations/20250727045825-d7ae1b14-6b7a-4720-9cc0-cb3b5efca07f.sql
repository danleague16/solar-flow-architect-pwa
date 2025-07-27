-- Create portfolios table for managing multiple facilities/projects
CREATE TABLE public.portfolios (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create facilities table for individual energy facilities
CREATE TABLE public.facilities (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  portfolio_id UUID REFERENCES public.portfolios(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  name TEXT NOT NULL,
  facility_type TEXT NOT NULL, -- 'solar', 'wind', 'hybrid', 'commercial', 'residential'
  location_lat DECIMAL(10,8),
  location_lon DECIMAL(11,8),
  address TEXT,
  capacity_kw DECIMAL(10,2),
  annual_consumption_kwh DECIMAL(15,2),
  benchmark_score INTEGER CHECK (benchmark_score >= 1 AND benchmark_score <= 5),
  status TEXT DEFAULT 'planning' CHECK (status IN ('planning', 'design', 'construction', 'operational', 'maintenance')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create projects table for feasibility analysis
CREATE TABLE public.projects (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  facility_id UUID REFERENCES public.facilities(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  name TEXT NOT NULL,
  project_type TEXT NOT NULL, -- 'solar_pv', 'wind', 'energy_efficiency', 'storage'
  status TEXT DEFAULT 'feasibility' CHECK (status IN ('feasibility', 'design', 'approved', 'implementation', 'completed')),
  
  -- Technical parameters
  system_capacity_kw DECIMAL(10,2),
  annual_generation_kwh DECIMAL(15,2),
  capacity_factor DECIMAL(5,2),
  
  -- Financial parameters
  capital_cost DECIMAL(15,2),
  annual_savings DECIMAL(15,2),
  npv DECIMAL(15,2),
  irr DECIMAL(5,2),
  payback_years DECIMAL(5,2),
  lcoe DECIMAL(8,4),
  
  -- Risk assessment
  financial_risk_score INTEGER CHECK (financial_risk_score >= 1 AND financial_risk_score <= 5),
  technical_risk_score INTEGER CHECK (technical_risk_score >= 1 AND technical_risk_score <= 5),
  
  -- Environmental impact
  annual_co2_reduction_tons DECIMAL(10,2),
  
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create performance_data table for monitoring and verification
CREATE TABLE public.performance_data (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
  facility_id UUID REFERENCES public.facilities(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  
  measurement_date DATE NOT NULL,
  actual_generation_kwh DECIMAL(12,2),
  predicted_generation_kwh DECIMAL(12,2),
  actual_consumption_kwh DECIMAL(12,2),
  predicted_consumption_kwh DECIMAL(12,2),
  actual_savings DECIMAL(10,2),
  predicted_savings DECIMAL(10,2),
  performance_ratio DECIMAL(5,2),
  
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create benchmark_data table for performance comparison
CREATE TABLE public.benchmark_data (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  facility_type TEXT NOT NULL,
  region TEXT,
  climate_zone TEXT,
  
  -- Benchmark metrics
  avg_capacity_factor DECIMAL(5,2),
  avg_annual_generation_kwh_per_kw DECIMAL(8,2),
  avg_lcoe DECIMAL(8,4),
  avg_co2_intensity DECIMAL(8,4),
  
  percentile_25 DECIMAL(8,2),
  percentile_50 DECIMAL(8,2),
  percentile_75 DECIMAL(8,2),
  percentile_90 DECIMAL(8,2),
  
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.portfolios ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.facilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.performance_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.benchmark_data ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for portfolios
CREATE POLICY "Users can view their own portfolios" 
ON public.portfolios 
FOR SELECT 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can create their own portfolios" 
ON public.portfolios 
FOR INSERT 
WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "Users can update their own portfolios" 
ON public.portfolios 
FOR UPDATE 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can delete their own portfolios" 
ON public.portfolios 
FOR DELETE 
USING (auth.uid()::text = user_id::text);

-- Create RLS policies for facilities
CREATE POLICY "Users can view their own facilities" 
ON public.facilities 
FOR SELECT 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can create their own facilities" 
ON public.facilities 
FOR INSERT 
WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "Users can update their own facilities" 
ON public.facilities 
FOR UPDATE 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can delete their own facilities" 
ON public.facilities 
FOR DELETE 
USING (auth.uid()::text = user_id::text);

-- Create RLS policies for projects
CREATE POLICY "Users can view their own projects" 
ON public.projects 
FOR SELECT 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can create their own projects" 
ON public.projects 
FOR INSERT 
WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "Users can update their own projects" 
ON public.projects 
FOR UPDATE 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can delete their own projects" 
ON public.projects 
FOR DELETE 
USING (auth.uid()::text = user_id::text);

-- Create RLS policies for performance_data
CREATE POLICY "Users can view their own performance data" 
ON public.performance_data 
FOR SELECT 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can create their own performance data" 
ON public.performance_data 
FOR INSERT 
WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "Users can update their own performance data" 
ON public.performance_data 
FOR UPDATE 
USING (auth.uid()::text = user_id::text);

-- Benchmark data is publicly readable but only admins can modify
CREATE POLICY "Anyone can view benchmark data" 
ON public.benchmark_data 
FOR SELECT 
USING (true);

-- Create indexes for better performance
CREATE INDEX idx_portfolios_user_id ON public.portfolios(user_id);
CREATE INDEX idx_facilities_portfolio_id ON public.facilities(portfolio_id);
CREATE INDEX idx_facilities_user_id ON public.facilities(user_id);
CREATE INDEX idx_projects_facility_id ON public.projects(facility_id);
CREATE INDEX idx_projects_user_id ON public.projects(user_id);
CREATE INDEX idx_performance_data_project_id ON public.performance_data(project_id);
CREATE INDEX idx_performance_data_facility_id ON public.performance_data(facility_id);
CREATE INDEX idx_performance_data_date ON public.performance_data(measurement_date);

-- Create triggers for updated_at timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_portfolios_updated_at
  BEFORE UPDATE ON public.portfolios
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_facilities_updated_at
  BEFORE UPDATE ON public.facilities
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_benchmark_data_updated_at
  BEFORE UPDATE ON public.benchmark_data
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();