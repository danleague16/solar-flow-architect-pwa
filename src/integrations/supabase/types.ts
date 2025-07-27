export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instanciate createClient with right options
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
      projects: {
        Row: {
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
          lcoe: number | null
          name: string
          npv: number | null
          payback_years: number | null
          project_type: string
          status: string | null
          system_capacity_kw: number | null
          technical_risk_score: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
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
          lcoe?: number | null
          name: string
          npv?: number | null
          payback_years?: number | null
          project_type: string
          status?: string | null
          system_capacity_kw?: number | null
          technical_risk_score?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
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
          lcoe?: number | null
          name?: string
          npv?: number | null
          payback_years?: number | null
          project_type?: string
          status?: string | null
          system_capacity_kw?: number | null
          technical_risk_score?: number | null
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
