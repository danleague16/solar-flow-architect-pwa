export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.12 (cd3cf9e)"
  }
  public: {
    Tables: {
      benchmark_data: {
        Row: {
          avg_annual_generation_kwh_per_kw: number | null
          avg_capacity_factor: number | null
          avg_co2_intensity: number | null
          avg_lcoe: number | null
          climate_zone: string | null
          created_at: string
          facility_type: string
          id: string
          percentile_25: number | null
          percentile_50: number | null
          percentile_75: number | null
          percentile_90: number | null
          region: string | null
          updated_at: string
        }
        Insert: {
          avg_annual_generation_kwh_per_kw?: number | null
          avg_capacity_factor?: number | null
          avg_co2_intensity?: number | null
          avg_lcoe?: number | null
          climate_zone?: string | null
          created_at?: string
          facility_type: string
          id?: string
          percentile_25?: number | null
          percentile_50?: number | null
          percentile_75?: number | null
          percentile_90?: number | null
          region?: string | null
          updated_at?: string
        }
        Update: {
          avg_annual_generation_kwh_per_kw?: number | null
          avg_capacity_factor?: number | null
          avg_co2_intensity?: number | null
          avg_lcoe?: number | null
          climate_zone?: string | null
          created_at?: string
          facility_type?: string
          id?: string
          percentile_25?: number | null
          percentile_50?: number | null
          percentile_75?: number | null
          percentile_90?: number | null
          region?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      cost_analysis: {
        Row: {
          annual_om_cost: number | null
          created_at: string
          discount_rate: number | null
          electricity_rate: number | null
          equipment_cost: number | null
          escalation_rate: number | null
          fuel_cost_per_unit: number | null
          id: string
          incentives_amount: number | null
          installation_cost: number | null
          project_id: string
          project_life_years: number | null
          replacement_cost: number | null
          soft_costs: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          annual_om_cost?: number | null
          created_at?: string
          discount_rate?: number | null
          electricity_rate?: number | null
          equipment_cost?: number | null
          escalation_rate?: number | null
          fuel_cost_per_unit?: number | null
          id?: string
          incentives_amount?: number | null
          installation_cost?: number | null
          project_id: string
          project_life_years?: number | null
          replacement_cost?: number | null
          soft_costs?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          annual_om_cost?: number | null
          created_at?: string
          discount_rate?: number | null
          electricity_rate?: number | null
          equipment_cost?: number | null
          escalation_rate?: number | null
          fuel_cost_per_unit?: number | null
          id?: string
          incentives_amount?: number | null
          installation_cost?: number | null
          project_id?: string
          project_life_years?: number | null
          replacement_cost?: number | null
          soft_costs?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      emissions_analysis: {
        Row: {
          annual_emission_reduction_co2_tons: number | null
          baseline_emissions_co2_tons: number | null
          carbon_credit_price_per_ton: number | null
          created_at: string
          emission_factor_kg_co2_per_kwh: number | null
          ghg_protocol_compliant: boolean | null
          id: string
          lifetime_emission_reduction_co2_tons: number | null
          project_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          annual_emission_reduction_co2_tons?: number | null
          baseline_emissions_co2_tons?: number | null
          carbon_credit_price_per_ton?: number | null
          created_at?: string
          emission_factor_kg_co2_per_kwh?: number | null
          ghg_protocol_compliant?: boolean | null
          id?: string
          lifetime_emission_reduction_co2_tons?: number | null
          project_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          annual_emission_reduction_co2_tons?: number | null
          baseline_emissions_co2_tons?: number | null
          carbon_credit_price_per_ton?: number | null
          created_at?: string
          emission_factor_kg_co2_per_kwh?: number | null
          ghg_protocol_compliant?: boolean | null
          id?: string
          lifetime_emission_reduction_co2_tons?: number | null
          project_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      energy_model: {
        Row: {
          baseline_consumption_kwh: number | null
          capacity_factor: number | null
          created_at: string
          id: string
          month: number
          net_consumption_kwh: number | null
          peak_demand_kw: number | null
          project_id: string
          renewable_generation_kwh: number | null
          system_efficiency: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          baseline_consumption_kwh?: number | null
          capacity_factor?: number | null
          created_at?: string
          id?: string
          month: number
          net_consumption_kwh?: number | null
          peak_demand_kw?: number | null
          project_id: string
          renewable_generation_kwh?: number | null
          system_efficiency?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          baseline_consumption_kwh?: number | null
          capacity_factor?: number | null
          created_at?: string
          id?: string
          month?: number
          net_consumption_kwh?: number | null
          peak_demand_kw?: number | null
          project_id?: string
          renewable_generation_kwh?: number | null
          system_efficiency?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      facilities: {
        Row: {
          address: string | null
          annual_consumption_kwh: number | null
          benchmark_score: number | null
          capacity_kw: number | null
          created_at: string
          facility_type: string
          id: string
          location_lat: number | null
          location_lon: number | null
          name: string
          portfolio_id: string | null
          status: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          address?: string | null
          annual_consumption_kwh?: number | null
          benchmark_score?: number | null
          capacity_kw?: number | null
          created_at?: string
          facility_type: string
          id?: string
          location_lat?: number | null
          location_lon?: number | null
          name: string
          portfolio_id?: string | null
          status?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string | null
          annual_consumption_kwh?: number | null
          benchmark_score?: number | null
          capacity_kw?: number | null
          created_at?: string
          facility_type?: string
          id?: string
          location_lat?: number | null
          location_lon?: number | null
          name?: string
          portfolio_id?: string | null
          status?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "facilities_portfolio_id_fkey"
            columns: ["portfolio_id"]
            isOneToOne: false
            referencedRelation: "portfolios"
            referencedColumns: ["id"]
          },
        ]
      }
      facility_specifications: {
        Row: {
          building_vintage: string | null
          cooling_system_type: string | null
          created_at: string
          facility_id: string
          floor_area_m2: number | null
          heating_system_type: string | null
          id: string
          insulation_level: string | null
          lighting_type: string | null
          occupancy_count: number | null
          operating_days_per_week: number | null
          operating_hours_per_day: number | null
          updated_at: string
          user_id: string
          window_type: string | null
        }
        Insert: {
          building_vintage?: string | null
          cooling_system_type?: string | null
          created_at?: string
          facility_id: string
          floor_area_m2?: number | null
          heating_system_type?: string | null
          id?: string
          insulation_level?: string | null
          lighting_type?: string | null
          occupancy_count?: number | null
          operating_days_per_week?: number | null
          operating_hours_per_day?: number | null
          updated_at?: string
          user_id: string
          window_type?: string | null
        }
        Update: {
          building_vintage?: string | null
          cooling_system_type?: string | null
          created_at?: string
          facility_id?: string
          floor_area_m2?: number | null
          heating_system_type?: string | null
          id?: string
          insulation_level?: string | null
          lighting_type?: string | null
          occupancy_count?: number | null
          operating_days_per_week?: number | null
          operating_hours_per_day?: number | null
          updated_at?: string
          user_id?: string
          window_type?: string | null
        }
        Relationships: []
      }
      financial_analysis: {
        Row: {
          annual_cash_flow: Json | null
          benefit_cost_ratio: number | null
          created_at: string
          discounted_payback_years: number | null
          id: string
          internal_rate_of_return: number | null
          levelized_cost_of_energy: number | null
          net_present_value: number | null
          project_id: string
          simple_payback_years: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          annual_cash_flow?: Json | null
          benefit_cost_ratio?: number | null
          created_at?: string
          discounted_payback_years?: number | null
          id?: string
          internal_rate_of_return?: number | null
          levelized_cost_of_energy?: number | null
          net_present_value?: number | null
          project_id: string
          simple_payback_years?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          annual_cash_flow?: Json | null
          benefit_cost_ratio?: number | null
          created_at?: string
          discounted_payback_years?: number | null
          id?: string
          internal_rate_of_return?: number | null
          levelized_cost_of_energy?: number | null
          net_present_value?: number | null
          project_id?: string
          simple_payback_years?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      performance_data: {
        Row: {
          actual_consumption_kwh: number | null
          actual_generation_kwh: number | null
          actual_savings: number | null
          created_at: string
          facility_id: string | null
          id: string
          measurement_date: string
          performance_ratio: number | null
          predicted_consumption_kwh: number | null
          predicted_generation_kwh: number | null
          predicted_savings: number | null
          project_id: string | null
          user_id: string
        }
        Insert: {
          actual_consumption_kwh?: number | null
          actual_generation_kwh?: number | null
          actual_savings?: number | null
          created_at?: string
          facility_id?: string | null
          id?: string
          measurement_date: string
          performance_ratio?: number | null
          predicted_consumption_kwh?: number | null
          predicted_generation_kwh?: number | null
          predicted_savings?: number | null
          project_id?: string | null
          user_id: string
        }
        Update: {
          actual_consumption_kwh?: number | null
          actual_generation_kwh?: number | null
          actual_savings?: number | null
          created_at?: string
          facility_id?: string | null
          id?: string
          measurement_date?: string
          performance_ratio?: number | null
          predicted_consumption_kwh?: number | null
          predicted_generation_kwh?: number | null
          predicted_savings?: number | null
          project_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "performance_data_facility_id_fkey"
            columns: ["facility_id"]
            isOneToOne: false
            referencedRelation: "facilities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "performance_data_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      portfolios: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      project_location_data: {
        Row: {
          annual_solar_radiation: number | null
          average_temperature: number | null
          climate_zone: string | null
          cooling_degree_days: number | null
          created_at: string
          elevation_m: number | null
          heating_degree_days: number | null
          id: string
          latitude: number
          longitude: number
          project_id: string
          updated_at: string
          user_id: string
          wind_resource_class: number | null
        }
        Insert: {
          annual_solar_radiation?: number | null
          average_temperature?: number | null
          climate_zone?: string | null
          cooling_degree_days?: number | null
          created_at?: string
          elevation_m?: number | null
          heating_degree_days?: number | null
          id?: string
          latitude: number
          longitude: number
          project_id: string
          updated_at?: string
          user_id: string
          wind_resource_class?: number | null
        }
        Update: {
          annual_solar_radiation?: number | null
          average_temperature?: number | null
          climate_zone?: string | null
          cooling_degree_days?: number | null
          created_at?: string
          elevation_m?: number | null
          heating_degree_days?: number | null
          id?: string
          latitude?: number
          longitude?: number
          project_id?: string
          updated_at?: string
          user_id?: string
          wind_resource_class?: number | null
        }
        Relationships: []
      }
      projects: {
        Row: {
          analysis_step: number | null
          annual_co2_reduction_tons: number | null
          annual_generation_kwh: number | null
          annual_savings: number | null
          capacity_factor: number | null
          capital_cost: number | null
          created_at: string
          facility_id: string | null
          financial_risk_score: number | null
          id: string
          irr: number | null
          is_completed: boolean | null
          lcoe: number | null
          name: string
          npv: number | null
          payback_years: number | null
          project_description: string | null
          project_type: string
          status: string | null
          system_capacity_kw: number | null
          technical_risk_score: number | null
          template_type: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          analysis_step?: number | null
          annual_co2_reduction_tons?: number | null
          annual_generation_kwh?: number | null
          annual_savings?: number | null
          capacity_factor?: number | null
          capital_cost?: number | null
          created_at?: string
          facility_id?: string | null
          financial_risk_score?: number | null
          id?: string
          irr?: number | null
          is_completed?: boolean | null
          lcoe?: number | null
          name: string
          npv?: number | null
          payback_years?: number | null
          project_description?: string | null
          project_type: string
          status?: string | null
          system_capacity_kw?: number | null
          technical_risk_score?: number | null
          template_type?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          analysis_step?: number | null
          annual_co2_reduction_tons?: number | null
          annual_generation_kwh?: number | null
          annual_savings?: number | null
          capacity_factor?: number | null
          capital_cost?: number | null
          created_at?: string
          facility_id?: string | null
          financial_risk_score?: number | null
          id?: string
          irr?: number | null
          is_completed?: boolean | null
          lcoe?: number | null
          name?: string
          npv?: number | null
          payback_years?: number | null
          project_description?: string | null
          project_type?: string
          status?: string | null
          system_capacity_kw?: number | null
          technical_risk_score?: number | null
          template_type?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_facility_id_fkey"
            columns: ["facility_id"]
            isOneToOne: false
            referencedRelation: "facilities"
            referencedColumns: ["id"]
          },
        ]
      }
      risk_analysis: {
        Row: {
          created_at: string
          financial_risk_score: number | null
          id: string
          market_risk_score: number | null
          mitigation_strategies: string[] | null
          monte_carlo_results: Json | null
          overall_risk_score: number | null
          project_id: string
          regulatory_risk_score: number | null
          sensitivity_parameters: Json | null
          technical_risk_score: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          financial_risk_score?: number | null
          id?: string
          market_risk_score?: number | null
          mitigation_strategies?: string[] | null
          monte_carlo_results?: Json | null
          overall_risk_score?: number | null
          project_id: string
          regulatory_risk_score?: number | null
          sensitivity_parameters?: Json | null
          technical_risk_score?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          financial_risk_score?: number | null
          id?: string
          market_risk_score?: number | null
          mitigation_strategies?: string[] | null
          monte_carlo_results?: Json | null
          overall_risk_score?: number | null
          project_id?: string
          regulatory_risk_score?: number | null
          sensitivity_parameters?: Json | null
          technical_risk_score?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
