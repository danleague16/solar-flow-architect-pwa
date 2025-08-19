-- Update existing cost_analysis table to support visual cost analysis
-- This migration enhances the cost analysis with component-level breakdown

-- Add new columns to cost_analysis table for visual cost analysis
ALTER TABLE public.cost_analysis ADD COLUMN IF NOT EXISTS component_breakdown JSONB DEFAULT '{}';
ALTER TABLE public.cost_analysis ADD COLUMN IF NOT EXISTS visual_data JSONB DEFAULT '{}';
ALTER TABLE public.cost_analysis ADD COLUMN IF NOT EXISTS pricing_sources JSONB DEFAULT '{}';
ALTER TABLE public.cost_analysis ADD COLUMN IF NOT EXISTS cost_optimization JSONB DEFAULT '{}';
ALTER TABLE public.cost_analysis ADD COLUMN IF NOT EXISTS market_analysis JSONB DEFAULT '{}';
ALTER TABLE public.cost_analysis ADD COLUMN IF NOT EXISTS supplier_recommendations JSONB DEFAULT '{}';
ALTER TABLE public.cost_analysis ADD COLUMN IF NOT EXISTS price_alerts JSONB DEFAULT '{}';
ALTER TABLE public.cost_analysis ADD COLUMN IF NOT EXISTS last_price_update TIMESTAMP WITH TIME ZONE;
ALTER TABLE public.cost_analysis ADD COLUMN IF NOT EXISTS analysis_version INTEGER DEFAULT 1;
ALTER TABLE public.cost_analysis ADD COLUMN IF NOT EXISTS confidence_score NUMERIC DEFAULT 0.8 CHECK (confidence_score >= 0 AND confidence_score <= 1);

-- Create cost analysis snapshots table for historical tracking
CREATE TABLE IF NOT EXISTS public.cost_analysis_snapshots (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  cost_analysis_id UUID NOT NULL REFERENCES public.cost_analysis(id) ON DELETE CASCADE,
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  
  -- Snapshot data
  snapshot_date TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  total_cost_ngn NUMERIC NOT NULL,
  component_costs JSONB NOT NULL DEFAULT '{}',
  market_conditions JSONB DEFAULT '{}',
  
  -- Analysis metadata
  analysis_type TEXT DEFAULT 'automatic' CHECK (analysis_type IN ('automatic', 'manual', 'scheduled')),
  trigger_reason TEXT, -- 'price_change', 'component_update', 'user_request', etc.
  cost_variance_percent NUMERIC DEFAULT 0,
  
  -- Comparison with previous snapshot
  previous_snapshot_id UUID REFERENCES public.cost_analysis_snapshots(id),
  cost_change_ngn NUMERIC DEFAULT 0,
  significant_changes JSONB DEFAULT '{}',
  
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create cost optimization recommendations table
CREATE TABLE IF NOT EXISTS public.cost_optimization_recommendations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  cost_analysis_id UUID NOT NULL REFERENCES public.cost_analysis(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  
  -- Recommendation details
  recommendation_type TEXT NOT NULL CHECK (recommendation_type IN ('component_substitution', 'supplier_change', 'quantity_optimization', 'timing_optimization', 'bulk_purchase', 'alternative_design')),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  
  -- Financial impact
  potential_savings_ngn NUMERIC DEFAULT 0,
  savings_percentage NUMERIC DEFAULT 0,
  implementation_cost_ngn NUMERIC DEFAULT 0,
  net_savings_ngn NUMERIC GENERATED ALWAYS AS (potential_savings_ngn - implementation_cost_ngn) STORED,
  
  -- Recommendation specifics
  affected_components JSONB DEFAULT '{}', -- Component IDs and details
  recommended_actions JSONB DEFAULT '{}', -- Specific actions to take
  alternative_options JSONB DEFAULT '{}', -- Alternative components or suppliers
  
  -- Risk and feasibility
  risk_level TEXT DEFAULT 'low' CHECK (risk_level IN ('low', 'medium', 'high')),
  feasibility_score NUMERIC DEFAULT 0.8 CHECK (feasibility_score >= 0 AND feasibility_score <= 1),
  implementation_complexity TEXT DEFAULT 'simple' CHECK (implementation_complexity IN ('simple', 'moderate', 'complex')),
  
  -- Status and tracking
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected', 'implemented', 'expired')),
  priority_score INTEGER DEFAULT 5 CHECK (priority_score >= 1 AND priority_score <= 10),
  expires_at TIMESTAMP WITH TIME ZONE DEFAULT (now() + INTERVAL '30 days'),
  
  -- User interaction
  user_feedback TEXT,
  implementation_notes TEXT,
  implemented_at TIMESTAMP WITH TIME ZONE,
  
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create price alerts table
CREATE TABLE IF NOT EXISTS public.price_alerts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
  component_id UUID REFERENCES public.solar_components(id) ON DELETE CASCADE,
  
  -- Alert configuration
  alert_type TEXT NOT NULL CHECK (alert_type IN ('price_drop', 'price_increase', 'availability_change', 'new_supplier', 'bulk_discount')),
  threshold_value NUMERIC, -- Price threshold or percentage change
  threshold_type TEXT DEFAULT 'absolute' CHECK (threshold_type IN ('absolute', 'percentage')),
  
  -- Alert details
  title TEXT NOT NULL,
  description TEXT,
  notification_methods TEXT[] DEFAULT ARRAY['email'], -- email, sms, push, in_app
  
  -- Status and tracking
  is_active BOOLEAN DEFAULT TRUE,
  last_triggered TIMESTAMP WITH TIME ZONE,
  trigger_count INTEGER DEFAULT 0,
  max_triggers INTEGER DEFAULT 10, -- Prevent spam
  
  -- Conditions
  conditions JSONB DEFAULT '{}', -- Additional conditions like location, supplier, etc.
  
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.cost_analysis_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cost_optimization_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.price_alerts ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for cost_analysis_snapshots
CREATE POLICY "Users can view their own cost analysis snapshots" 
ON public.cost_analysis_snapshots FOR SELECT 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can create their own cost analysis snapshots" 
ON public.cost_analysis_snapshots FOR INSERT 
WITH CHECK (auth.uid()::text = user_id::text);

-- Create RLS policies for cost_optimization_recommendations
CREATE POLICY "Users can view their own cost optimization recommendations" 
ON public.cost_optimization_recommendations FOR SELECT 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can create their own cost optimization recommendations" 
ON public.cost_optimization_recommendations FOR INSERT 
WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "Users can update their own cost optimization recommendations" 
ON public.cost_optimization_recommendations FOR UPDATE 
USING (auth.uid()::text = user_id::text);

-- Create RLS policies for price_alerts
CREATE POLICY "Users can view their own price alerts" 
ON public.price_alerts FOR SELECT 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can create their own price alerts" 
ON public.price_alerts FOR INSERT 
WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "Users can update their own price alerts" 
ON public.price_alerts FOR UPDATE 
USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can delete their own price alerts" 
ON public.price_alerts FOR DELETE 
USING (auth.uid()::text = user_id::text);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_cost_analysis_snapshots_cost_analysis_id ON public.cost_analysis_snapshots(cost_analysis_id);
CREATE INDEX IF NOT EXISTS idx_cost_analysis_snapshots_project_id ON public.cost_analysis_snapshots(project_id);
CREATE INDEX IF NOT EXISTS idx_cost_analysis_snapshots_user_id ON public.cost_analysis_snapshots(user_id);
CREATE INDEX IF NOT EXISTS idx_cost_analysis_snapshots_date ON public.cost_analysis_snapshots(snapshot_date);

CREATE INDEX IF NOT EXISTS idx_cost_optimization_recommendations_project_id ON public.cost_optimization_recommendations(project_id);
CREATE INDEX IF NOT EXISTS idx_cost_optimization_recommendations_cost_analysis_id ON public.cost_optimization_recommendations(cost_analysis_id);
CREATE INDEX IF NOT EXISTS idx_cost_optimization_recommendations_status ON public.cost_optimization_recommendations(status);
CREATE INDEX IF NOT EXISTS idx_cost_optimization_recommendations_priority ON public.cost_optimization_recommendations(priority_score);

CREATE INDEX IF NOT EXISTS idx_price_alerts_user_id ON public.price_alerts(user_id);
CREATE INDEX IF NOT EXISTS idx_price_alerts_component_id ON public.price_alerts(component_id);
CREATE INDEX IF NOT EXISTS idx_price_alerts_active ON public.price_alerts(is_active);
CREATE INDEX IF NOT EXISTS idx_price_alerts_type ON public.price_alerts(alert_type);

-- Create triggers for updated_at timestamps
CREATE TRIGGER update_cost_optimization_recommendations_updated_at
  BEFORE UPDATE ON public.cost_optimization_recommendations
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_price_alerts_updated_at
  BEFORE UPDATE ON public.price_alerts
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create enhanced database functions for cost analysis

-- Function to create a cost analysis snapshot
CREATE OR REPLACE FUNCTION create_cost_analysis_snapshot(
  p_cost_analysis_id UUID,
  p_trigger_reason TEXT DEFAULT 'manual'
)
RETURNS UUID AS $$
DECLARE
  v_snapshot_id UUID;
  v_project_id UUID;
  v_user_id UUID;
  v_total_cost NUMERIC;
  v_component_costs JSONB;
  v_previous_snapshot_id UUID;
  v_previous_cost NUMERIC;
  v_cost_change NUMERIC;
BEGIN
  -- Get cost analysis details
  SELECT ca.project_id, p.user_id, ca.total_system_cost
  INTO v_project_id, v_user_id, v_total_cost
  FROM cost_analysis ca
  JOIN projects p ON ca.project_id = p.id
  WHERE ca.id = p_cost_analysis_id;

  -- Get component costs
  SELECT COALESCE(jsonb_object_agg(sc.name, pc.total_price_ngn), '{}'::jsonb)
  INTO v_component_costs
  FROM project_components pc
  JOIN solar_components sc ON pc.component_id = sc.id
  WHERE pc.project_id = v_project_id;

  -- Get previous snapshot for comparison
  SELECT id, total_cost_ngn
  INTO v_previous_snapshot_id, v_previous_cost
  FROM cost_analysis_snapshots
  WHERE cost_analysis_id = p_cost_analysis_id
  ORDER BY snapshot_date DESC
  LIMIT 1;

  -- Calculate cost change
  v_cost_change := COALESCE(v_total_cost - v_previous_cost, 0);

  -- Create snapshot
  INSERT INTO cost_analysis_snapshots (
    cost_analysis_id,
    project_id,
    user_id,
    total_cost_ngn,
    component_costs,
    trigger_reason,
    previous_snapshot_id,
    cost_change_ngn,
    cost_variance_percent
  ) VALUES (
    p_cost_analysis_id,
    v_project_id,
    v_user_id,
    v_total_cost,
    v_component_costs,
    p_trigger_reason,
    v_previous_snapshot_id,
    v_cost_change,
    CASE WHEN v_previous_cost > 0 THEN (v_cost_change / v_previous_cost * 100) ELSE 0 END
  ) RETURNING id INTO v_snapshot_id;

  RETURN v_snapshot_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to generate cost optimization recommendations
CREATE OR REPLACE FUNCTION generate_cost_optimization_recommendations(
  p_project_id UUID,
  p_cost_analysis_id UUID
)
RETURNS INTEGER AS $$
DECLARE
  v_user_id UUID;
  v_recommendations_count INTEGER := 0;
  v_component RECORD;
  v_avg_price NUMERIC;
  v_current_price NUMERIC;
  v_potential_savings NUMERIC;
BEGIN
  -- Get project user
  SELECT user_id INTO v_user_id FROM projects WHERE id = p_project_id;

  -- Clear existing pending recommendations
  DELETE FROM cost_optimization_recommendations 
  WHERE project_id = p_project_id AND status = 'pending';

  -- Analyze each component for optimization opportunities
  FOR v_component IN 
    SELECT pc.*, sc.name, sc.manufacturer, sc.base_price_ngn
    FROM project_components pc
    JOIN solar_components sc ON pc.component_id = sc.id
    WHERE pc.project_id = p_project_id
  LOOP
    -- Get average market price for this component
    SELECT AVG(price_ngn) INTO v_avg_price
    FROM component_pricing cp
    WHERE cp.component_id = v_component.component_id
      AND cp.is_active = true
      AND (cp.valid_until IS NULL OR cp.valid_until >= CURRENT_DATE);

    v_current_price := v_component.unit_price_ngn;
    
    -- Check if current price is significantly higher than market average
    IF v_avg_price IS NOT NULL AND v_current_price > v_avg_price * 1.15 THEN
      v_potential_savings := (v_current_price - v_avg_price) * v_component.quantity;
      
      INSERT INTO cost_optimization_recommendations (
        project_id,
        cost_analysis_id,
        user_id,
        recommendation_type,
        title,
        description,
        potential_savings_ngn,
        savings_percentage,
        affected_components,
        risk_level,
        priority_score
      ) VALUES (
        p_project_id,
        p_cost_analysis_id,
        v_user_id,
        'supplier_change',
        'Consider Alternative Supplier for ' || v_component.name,
        'Current price is ' || ROUND((v_current_price / v_avg_price - 1) * 100, 1) || '% above market average. Consider switching suppliers.',
        v_potential_savings,
        ROUND((v_potential_savings / (v_current_price * v_component.quantity)) * 100, 1),
        jsonb_build_object('component_id', v_component.component_id, 'current_price', v_current_price, 'market_average', v_avg_price),
        'low',
        CASE 
          WHEN v_potential_savings > 100000 THEN 9
          WHEN v_potential_savings > 50000 THEN 7
          ELSE 5
        END
      );
      
      v_recommendations_count := v_recommendations_count + 1;
    END IF;
  END LOOP;

  RETURN v_recommendations_count;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to check and trigger price alerts
CREATE OR REPLACE FUNCTION check_price_alerts()
RETURNS INTEGER AS $$
DECLARE
  v_alert RECORD;
  v_current_price NUMERIC;
  v_triggered_count INTEGER := 0;
BEGIN
  -- Check all active price alerts
  FOR v_alert IN 
    SELECT * FROM price_alerts 
    WHERE is_active = true 
      AND (max_triggers IS NULL OR trigger_count < max_triggers)
  LOOP
    -- Get current price for the component
    SELECT AVG(price_ngn) INTO v_current_price
    FROM component_pricing
    WHERE component_id = v_alert.component_id
      AND is_active = true
      AND (valid_until IS NULL OR valid_until >= CURRENT_DATE);

    -- Check if alert conditions are met
    IF v_current_price IS NOT NULL THEN
      CASE v_alert.alert_type
        WHEN 'price_drop' THEN
          IF (v_alert.threshold_type = 'absolute' AND v_current_price <= v_alert.threshold_value) OR
             (v_alert.threshold_type = 'percentage' AND v_current_price <= v_alert.threshold_value * 0.01 * v_current_price) THEN
            -- Trigger alert
            UPDATE price_alerts 
            SET last_triggered = now(), trigger_count = trigger_count + 1
            WHERE id = v_alert.id;
            v_triggered_count := v_triggered_count + 1;
          END IF;
        WHEN 'price_increase' THEN
          IF (v_alert.threshold_type = 'absolute' AND v_current_price >= v_alert.threshold_value) OR
             (v_alert.threshold_type = 'percentage' AND v_current_price >= v_alert.threshold_value * 0.01 * v_current_price) THEN
            -- Trigger alert
            UPDATE price_alerts 
            SET last_triggered = now(), trigger_count = trigger_count + 1
            WHERE id = v_alert.id;
            v_triggered_count := v_triggered_count + 1;
          END IF;
      END CASE;
    END IF;
  END LOOP;

  RETURN v_triggered_count;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to update cost analysis with latest component pricing
CREATE OR REPLACE FUNCTION update_cost_analysis_pricing(
  p_cost_analysis_id UUID
)
RETURNS BOOLEAN AS $$
DECLARE
  v_project_id UUID;
  v_total_cost NUMERIC := 0;
  v_component_breakdown JSONB := '{}'::jsonb;
  v_component RECORD;
  v_current_price NUMERIC;
BEGIN
  -- Get project ID
  SELECT project_id INTO v_project_id FROM cost_analysis WHERE id = p_cost_analysis_id;

  -- Update pricing for each component
  FOR v_component IN 
    SELECT pc.*, sc.name
    FROM project_components pc
    JOIN solar_components sc ON pc.component_id = sc.id
    WHERE pc.project_id = v_project_id
  LOOP
    -- Get latest market price
    v_current_price := get_component_current_price(v_component.component_id);
    
    IF v_current_price > 0 THEN
      -- Update project component with latest price
      UPDATE project_components 
      SET unit_price_ngn = v_current_price
      WHERE id = v_component.id;
      
      -- Add to breakdown
      v_component_breakdown := v_component_breakdown || 
        jsonb_build_object(
          v_component.name, 
          jsonb_build_object(
            'quantity', v_component.quantity,
            'unit_price', v_current_price,
            'total_price', v_current_price * v_component.quantity
          )
        );
      
      v_total_cost := v_total_cost + (v_current_price * v_component.quantity);
    END IF;
  END LOOP;

  -- Update cost analysis
  UPDATE cost_analysis 
  SET 
    total_system_cost = v_total_cost,
    component_breakdown = v_component_breakdown,
    last_price_update = now(),
    analysis_version = analysis_version + 1
  WHERE id = p_cost_analysis_id;

  -- Create snapshot
  PERFORM create_cost_analysis_snapshot(p_cost_analysis_id, 'price_update');

  RETURN true;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;