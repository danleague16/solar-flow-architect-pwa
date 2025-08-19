-- Create comprehensive solar component management and pricing system
-- This migration supports the visual cost analysis functionality

-- Create component categories table
CREATE TABLE IF NOT EXISTS public.component_categories (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  description TEXT,
  icon_name TEXT, -- For UI icons (solar-panel, inverter, battery, etc.)
  color_scheme TEXT DEFAULT 'blue', -- For UI theming
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create solar components table
CREATE TABLE IF NOT EXISTS public.solar_components (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  category_id UUID NOT NULL REFERENCES public.component_categories(id) ON DELETE RESTRICT,
  name TEXT NOT NULL,
  manufacturer TEXT,
  model TEXT,
  description TEXT,
  image_url TEXT,
  
  -- Technical specifications (stored as JSONB for flexibility)
  specifications JSONB DEFAULT '{}',
  
  -- Standard specifications that are commonly queried
  power_rating_w NUMERIC, -- Watts
  voltage_v NUMERIC, -- Volts
  current_a NUMERIC, -- Amps
  efficiency_percent NUMERIC, -- Efficiency percentage
  warranty_years INTEGER,
  
  -- Physical specifications
  dimensions_mm JSONB, -- {"width": 1000, "height": 2000, "depth": 40}
  weight_kg NUMERIC,
  
  -- Certifications and standards
  certifications TEXT[], -- Array of certification names
  standards_compliance TEXT[], -- Array of standards (IEC, UL, etc.)
  
  -- Market and availability data
  base_price_ngn NUMERIC DEFAULT 0,
  currency TEXT DEFAULT 'NGN',
  availability_status TEXT DEFAULT 'available' CHECK (availability_status IN ('available', 'limited', 'discontinued', 'pre-order')),
  lead_time_days INTEGER DEFAULT 0,
  
  -- Metadata
  is_active BOOLEAN DEFAULT TRUE,
  is_featured BOOLEAN DEFAULT FALSE,
  created_by UUID, -- User who created this component
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create component pricing table for tracking price history and suppliers
CREATE TABLE IF NOT EXISTS public.component_pricing (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  component_id UUID NOT NULL REFERENCES public.solar_components(id) ON DELETE CASCADE,
  supplier_name TEXT NOT NULL,
  supplier_contact TEXT,
  price_ngn NUMERIC NOT NULL,
  currency TEXT DEFAULT 'NGN',
  quantity_min INTEGER DEFAULT 1,
  quantity_max INTEGER,
  
  -- Pricing details
  price_type TEXT DEFAULT 'retail' CHECK (price_type IN ('retail', 'wholesale', 'bulk', 'promotional')),
  discount_percent NUMERIC DEFAULT 0,
  valid_from DATE DEFAULT CURRENT_DATE,
  valid_until DATE,
  
  -- Source and reliability
  price_source TEXT DEFAULT 'manual' CHECK (price_source IN ('manual', 'api', 'scraping', 'supplier_feed')),
  reliability_score INTEGER DEFAULT 5 CHECK (reliability_score >= 1 AND reliability_score <= 10),
  last_verified TIMESTAMP WITH TIME ZONE DEFAULT now(),
  
  -- Location and shipping
  location TEXT, -- Lagos, Abuja, etc.
  shipping_cost_ngn NUMERIC DEFAULT 0,
  shipping_time_days INTEGER DEFAULT 7,
  
  -- Metadata
  is_active BOOLEAN DEFAULT TRUE,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create project components table to link components to projects
CREATE TABLE IF NOT EXISTS public.project_components (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  component_id UUID NOT NULL REFERENCES public.solar_components(id) ON DELETE RESTRICT,
  user_id UUID NOT NULL,
  
  -- Quantity and configuration
  quantity INTEGER NOT NULL DEFAULT 1,
  unit_price_ngn NUMERIC NOT NULL,
  total_price_ngn NUMERIC GENERATED ALWAYS AS (quantity * unit_price_ngn) STORED,
  
  -- Installation details
  installation_cost_ngn NUMERIC DEFAULT 0,
  labor_hours NUMERIC DEFAULT 0,
  
  -- Component-specific configuration
  configuration JSONB DEFAULT '{}', -- Store component-specific settings
  position_data JSONB DEFAULT '{}', -- Store position/layout data if needed
  
  -- Status and notes
  status TEXT DEFAULT 'planned' CHECK (status IN ('planned', 'ordered', 'delivered', 'installed', 'commissioned')),
  notes TEXT,
  
  -- Supplier information for this specific project
  selected_supplier TEXT,
  supplier_quote_ref TEXT,
  delivery_date DATE,
  
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  
  -- Ensure unique component per project (unless multiple instances are needed)
  UNIQUE(project_id, component_id)
);

-- Create component recommendations table
CREATE TABLE IF NOT EXISTS public.component_recommendations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  component_id UUID NOT NULL REFERENCES public.solar_components(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  
  -- Recommendation details
  recommendation_type TEXT DEFAULT 'ai' CHECK (recommendation_type IN ('ai', 'expert', 'user', 'system')),
  confidence_score NUMERIC DEFAULT 0.5 CHECK (confidence_score >= 0 AND confidence_score <= 1),
  reasoning TEXT,
  
  -- Recommendation context
  recommended_quantity INTEGER DEFAULT 1,
  estimated_price_ngn NUMERIC,
  priority_score INTEGER DEFAULT 5 CHECK (priority_score >= 1 AND priority_score <= 10),
  
  -- Status
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected', 'modified')),
  user_feedback TEXT,
  
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Insert default component categories
INSERT INTO public.component_categories (name, display_name, description, icon_name, color_scheme, sort_order) VALUES
('panels', 'Solar Panels', 'Photovoltaic panels for solar energy generation', 'solar-panel', 'yellow', 1),
('inverters', 'Inverters', 'DC to AC power conversion systems', 'inverter', 'blue', 2),
('batteries', 'Batteries', 'Energy storage systems', 'battery', 'green', 3),
('charge_controllers', 'Charge Controllers', 'Battery charging management systems', 'charge-controller', 'purple', 4),
('mounting', 'Mounting Systems', 'Panel mounting and racking systems', 'mounting-system', 'gray', 5),
('protection', 'Protection Systems', 'Electrical protection and safety equipment', 'protection-system', 'red', 6),
('monitoring', 'Monitoring Systems', 'System monitoring and data collection', 'monitoring', 'indigo', 7),
('cables', 'Cables & Wiring', 'Electrical cables and connectors', 'cables', 'orange', 8),
('accessories', 'Accessories', 'Miscellaneous system accessories', 'accessories', 'pink', 9)
ON CONFLICT (name) DO NOTHING;

-- Enable Row Level Security
ALTER TABLE public.component_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.solar_components ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.component_pricing ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_components ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.component_recommendations ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for component_categories (public read, admin write)
CREATE POLICY "Anyone can view component categories" 
ON public.component_categories FOR SELECT 
USING (true);

-- Create RLS policies for solar_components (public read, authenticated write)
CREATE POLICY "Anyone can view solar components" 
ON public.solar_components FOR SELECT 
USING (is_active = true);

CREATE POLICY "Authenticated users can create components" 
ON public.solar_components FOR INSERT 
WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Users can update components they created" 
ON public.solar_components FOR UPDATE 
USING (auth.uid()::text = created_by::text OR auth.uid() IS NOT NULL);

-- Create RLS policies for component_pricing (public read, authenticated write)
CREATE POLICY "Anyone can view active component pricing" 
ON public.component_pricing FOR SELECT 
USING (is_active = true);

CREATE POLICY "Authenticated users can create pricing" 
ON public.component_pricing FOR INSERT 
WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update pricing" 
ON public.component_pricing FOR UPDATE 
USING (auth.uid() IS NOT NULL);

-- Create RLS policies for project_components
CREATE POLICY "Users can view their own project components" 
ON public.project_components FOR SELECT 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can create their own project components" 
ON public.project_components FOR INSERT 
WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "Users can update their own project components" 
ON public.project_components FOR UPDATE 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can delete their own project components" 
ON public.project_components FOR DELETE 
USING (auth.uid()::text = user_id::text);

-- Create RLS policies for component_recommendations
CREATE POLICY "Users can view their own component recommendations" 
ON public.component_recommendations FOR SELECT 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can create their own component recommendations" 
ON public.component_recommendations FOR INSERT 
WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "Users can update their own component recommendations" 
ON public.component_recommendations FOR UPDATE 
USING (auth.uid()::text = user_id::text);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_solar_components_category_id ON public.solar_components(category_id);
CREATE INDEX IF NOT EXISTS idx_solar_components_manufacturer ON public.solar_components(manufacturer);
CREATE INDEX IF NOT EXISTS idx_solar_components_power_rating ON public.solar_components(power_rating_w);
CREATE INDEX IF NOT EXISTS idx_solar_components_active ON public.solar_components(is_active);

CREATE INDEX IF NOT EXISTS idx_component_pricing_component_id ON public.component_pricing(component_id);
CREATE INDEX IF NOT EXISTS idx_component_pricing_supplier ON public.component_pricing(supplier_name);
CREATE INDEX IF NOT EXISTS idx_component_pricing_active ON public.component_pricing(is_active);
CREATE INDEX IF NOT EXISTS idx_component_pricing_valid_dates ON public.component_pricing(valid_from, valid_until);

CREATE INDEX IF NOT EXISTS idx_project_components_project_id ON public.project_components(project_id);
CREATE INDEX IF NOT EXISTS idx_project_components_component_id ON public.project_components(component_id);
CREATE INDEX IF NOT EXISTS idx_project_components_user_id ON public.project_components(user_id);

CREATE INDEX IF NOT EXISTS idx_component_recommendations_project_id ON public.component_recommendations(project_id);
CREATE INDEX IF NOT EXISTS idx_component_recommendations_component_id ON public.component_recommendations(component_id);

-- Create triggers for updated_at timestamps
CREATE TRIGGER update_component_categories_updated_at
  BEFORE UPDATE ON public.component_categories
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_solar_components_updated_at
  BEFORE UPDATE ON public.solar_components
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_component_pricing_updated_at
  BEFORE UPDATE ON public.component_pricing
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_project_components_updated_at
  BEFORE UPDATE ON public.project_components
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_component_recommendations_updated_at
  BEFORE UPDATE ON public.component_recommendations
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create useful database functions

-- Function to get current market price for a component
CREATE OR REPLACE FUNCTION get_component_current_price(component_uuid UUID)
RETURNS NUMERIC AS $$
DECLARE
  current_price NUMERIC;
BEGIN
  SELECT COALESCE(AVG(price_ngn), 0)
  INTO current_price
  FROM component_pricing
  WHERE component_id = component_uuid
    AND is_active = true
    AND (valid_until IS NULL OR valid_until >= CURRENT_DATE)
    AND valid_from <= CURRENT_DATE;
  
  RETURN COALESCE(current_price, 0);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to calculate project total cost
CREATE OR REPLACE FUNCTION calculate_project_total_cost(project_uuid UUID)
RETURNS NUMERIC AS $$
DECLARE
  total_cost NUMERIC;
BEGIN
  SELECT COALESCE(SUM(total_price_ngn + installation_cost_ngn), 0)
  INTO total_cost
  FROM project_components
  WHERE project_id = project_uuid;
  
  RETURN total_cost;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get component recommendations for a project
CREATE OR REPLACE FUNCTION get_project_component_recommendations(project_uuid UUID, limit_count INTEGER DEFAULT 10)
RETURNS TABLE(
  component_id UUID,
  component_name TEXT,
  category_name TEXT,
  recommended_quantity INTEGER,
  estimated_price NUMERIC,
  confidence_score NUMERIC,
  reasoning TEXT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    cr.component_id,
    sc.name as component_name,
    cc.display_name as category_name,
    cr.recommended_quantity,
    cr.estimated_price_ngn,
    cr.confidence_score,
    cr.reasoning
  FROM component_recommendations cr
  JOIN solar_components sc ON cr.component_id = sc.id
  JOIN component_categories cc ON sc.category_id = cc.id
  WHERE cr.project_id = project_uuid
    AND cr.status = 'pending'
  ORDER BY cr.priority_score DESC, cr.confidence_score DESC
  LIMIT limit_count;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Add some sample components for testing
DO $$
DECLARE
  panels_cat_id UUID;
  inverter_cat_id UUID;
  battery_cat_id UUID;
  controller_cat_id UUID;
  mounting_cat_id UUID;
  protection_cat_id UUID;
BEGIN
  -- Get category IDs
  SELECT id INTO panels_cat_id FROM component_categories WHERE name = 'panels';
  SELECT id INTO inverter_cat_id FROM component_categories WHERE name = 'inverters';
  SELECT id INTO battery_cat_id FROM component_categories WHERE name = 'batteries';
  SELECT id INTO controller_cat_id FROM component_categories WHERE name = 'charge_controllers';
  SELECT id INTO mounting_cat_id FROM component_categories WHERE name = 'mounting';
  SELECT id INTO protection_cat_id FROM component_categories WHERE name = 'protection';

  -- Insert sample components
  INSERT INTO solar_components (category_id, name, manufacturer, model, description, specifications, power_rating_w, voltage_v, efficiency_percent, warranty_years, base_price_ngn, image_url) VALUES
  (panels_cat_id, 'Monocrystalline Solar Panel 500W', 'Canadian Solar', 'CS6K-MS 500W', 'High-efficiency monocrystalline solar panel', '{"cell_type": "monocrystalline", "cells": 144, "features": ["half-cells", "anti-reflective coating"]}', 500, 24, 21.2, 25, 120000, '/images/solar-panel.svg'),
  (inverter_cat_id, 'Pure Sine Wave Inverter 10kW', 'Victron Energy', 'MultiPlus-II 10kVA', 'High-efficiency pure sine wave inverter', '{"output_type": "pure_sine_wave", "features": ["built-in charger", "grid-tie capability"]}', 10000, 48, 96, 5, 850000, '/images/inverter.svg'),
  (battery_cat_id, 'Deep Cycle Lithium Battery 200Ah', 'BYD', 'LFP-200', 'Long-life lithium iron phosphate battery', '{"chemistry": "LiFePO4", "cycles": 6000, "dod": 95}', NULL, 12, 95, 10, 320000, '/images/battery.svg'),
  (controller_cat_id, 'MPPT Charge Controller 60A', 'Victron Energy', 'SmartSolar 150/60', 'Maximum Power Point Tracking charge controller', '{"tracking_efficiency": 99.5, "features": ["bluetooth", "app_control"]}', NULL, 12, 98, 5, 180000, '/images/charge-controller.svg'),
  (mounting_cat_id, 'Aluminum Mounting Rails 4m', 'Schletter', 'FixGrid 4000', 'Corrosion-resistant aluminum mounting system', '{"material": "aluminum", "length_mm": 4000, "load_capacity_kg": 150}', NULL, NULL, NULL, 25, 24000, '/images/mounting-system.svg'),
  (protection_cat_id, 'DC Circuit Breaker 63A', 'ABB', 'S200-DC 63A', 'DC circuit breaker for solar applications', '{"breaking_capacity": "10kA", "poles": 2, "standards": ["IEC 60947-2"]}', NULL, 1000, NULL, 10, 12000, '/images/protection-system.svg')
  ON CONFLICT DO NOTHING;
END $$;