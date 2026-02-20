// User & Auth
export type UserRole = "system" | "admin" | "user";

export interface User {
  id: number;
  username: string;
  email: string | null;
  role: UserRole;
  company_id: number | null;
  active: boolean;
  created_at?: string;
  updated_at?: string;
  last_login?: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: {
    id: number;
    username: string;
    email: string | null;
    role: UserRole;
    company_id: number | null;
    active: boolean;
  };
}

// Company
export interface Company {
  id: number;
  name: string;
  nit: string;
  is_active: boolean;
  server_version?: string;
  created_at?: string;
  updated_at?: string;
}

export interface CompanyCreate {
  name: string;
  nit: string;
}

export interface CompanyUpdate {
  name?: string;
  nit?: string;
  is_active?: boolean;
  server_version?: string;
}

// Zone (DEPRECATED - migrar a APS)


// User Management
export interface UserCreate {
  username: string;
  email: string;
  password: string;
  role?: UserRole;
  company_id?: number;
}

export interface UserUpdate {
  email?: string;
  password?: string;
  role?: UserRole;
  active?: boolean;
}


export interface TariffCalculationResult {
  tariff_id: number;
  tariff_name: string;
  input_values: Record<string, number>;
  formula_used: string;
  result: number;
  calculation_breakdown: Record<string, number>;
}

// ============================================
// APS - Área de Prestación del Servicio
// ============================================

export interface APS {
  id: number;
  company_id: number;
  name: string;
  code: string;
  municipality: string;
  department: string;
  centroid_lat: number | null;
  centroid_lon: number | null;
  centroid_calculation_method: string;
  distance_to_landfill_km: number;
  unpaved_road_percentage: number;
  landfill_name: string | null;
  landfill_location: string | null;
  uses_transfer_station: boolean;
  transfer_station_distance_km: number | null;
  segment: 1 | 2;
  is_coastal_municipality: boolean;
  billing_type: "acueducto" | "energia";
  billing_frequency: "monthly" | "bimonthly";
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface APSCreate {
  company_id: number;
  name: string;
  code: string;
  municipality: string;
  department: string;
  centroid_lat?: number;
  centroid_lon?: number;
  centroid_calculation_method?: string;
  distance_to_landfill_km: number;
  unpaved_road_percentage?: number;
  landfill_name?: string;
  landfill_location?: string;
  uses_transfer_station?: boolean;
  transfer_station_distance_km?: number;
  segment?: 1 | 2;
  is_coastal_municipality?: boolean;
  billing_type?: "acueducto" | "energia";
  billing_frequency?: "monthly" | "bimonthly";
}

export interface APSUpdate {
  name?: string;
  municipality?: string;
  department?: string;
  centroid_lat?: number;
  centroid_lon?: number;
  distance_to_landfill_km?: number;
  unpaved_road_percentage?: number;
  landfill_name?: string;
  uses_transfer_station?: boolean;
  transfer_station_distance_km?: number;
  segment?: 1 | 2;
  is_coastal_municipality?: boolean;
  billing_type?: "acueducto" | "energia";
  is_active?: boolean;
}

export interface APSSummary {
  aps: APS;
  last_month_data: APSMonthlyData | null;
  six_month_averages: Record<string, number> | null;
  effective_distance_km: number;
  total_months_registered: number;
}

// Datos mensuales operativos
export interface APSMonthlyData {
  id: number;
  aps_id: number;
  period: string;
  year: number;
  month: number;
  num_subscribers_total: number;
  num_subscribers_occupied: number;
  num_subscribers_vacant: number;
  num_subscribers_large_producers: number;
  subscribers_stratum_1: number;
  subscribers_stratum_2: number;
  subscribers_stratum_3: number;
  subscribers_stratum_4: number;
  subscribers_stratum_5: number;
  subscribers_stratum_6: number;
  subscribers_commercial: number;
  tons_collected_non_recyclable: number;
  tons_collected_sweeping: number;
  tons_collected_urban_cleaning: number;
  tons_collected_recyclable: number;
  tons_rejection_recycling: number;
  trees_pruned: number;
  cost_tree_pruning: number;
  grass_area_cut_m2: number;
  public_areas_washed_m2: number;
  beach_cleaning_m2: number;
  beach_cleaning_km: number;
  baskets_installed: number;
  baskets_maintained: number;
  sweeping_length_km: number;
  sweeping_area_m2: number;
  tons_received_landfill: number;
  leachate_volume_m3: number;
  leachate_treatment_scenario: 1 | 2 | 3 | 4 | 5;
  environmental_tax_rate: number;
  fleet_average_age_years: number;
  fleet_daily_shifts: number;
  verified: boolean;
  verified_by: number | null;
  verified_at: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface APSMonthlyDataCreate {
  aps_id: number;
  period: string;
  num_subscribers_total: number;
  num_subscribers_occupied: number;
  num_subscribers_vacant: number;
  num_subscribers_large_producers?: number;
  subscribers_stratum_1?: number;
  subscribers_stratum_2?: number;
  subscribers_stratum_3?: number;
  subscribers_stratum_4?: number;
  subscribers_stratum_5?: number;
  subscribers_stratum_6?: number;
  subscribers_commercial?: number;
  tons_collected_non_recyclable: number;
  tons_collected_sweeping?: number;
  tons_collected_urban_cleaning?: number;
  tons_collected_recyclable?: number;
  tons_rejection_recycling?: number;
  trees_pruned?: number;
  cost_tree_pruning?: number;
  grass_area_cut_m2?: number;
  public_areas_washed_m2?: number;
  beach_cleaning_m2?: number;
  baskets_installed?: number;
  baskets_maintained?: number;
  sweeping_length_km?: number;
  tons_received_landfill: number;
  leachate_volume_m3?: number;
  leachate_treatment_scenario?: 1 | 2 | 3 | 4 | 5;
  environmental_tax_rate?: number;
  fleet_average_age_years?: number;
  fleet_daily_shifts?: number;
  notes?: string;
}

// Cálculo tarifario Resolución 720
export interface TariffCalculation720 {
  id: number;
  company_id: number;
  aps_id: number;
  calculation_type: "official" | "simulation" | "test";
  period: string;
  calculated_by: number;
  calculation_date: string;
  cft: number;
  ccs: number;
  clus: number;
  cbls: number;
  clus_breakdown: Record<string, number>;
  cvna: number;
  crt: number;
  cdf: number;
  ctl: number;
  crt_function_used: string;
  crt_distance_km: number;
  crt_avg_tons: number;
  crt_tolls: number;
  crt_coastal_adjustment: boolean;
  crt_fleet_age_discount: number;
  cdf_vu: number;
  cdf_pc: number;
  cdf_avg_tons_landfill: number;
  cdf_adjustment_small_landfill: number;
  ctl_scenario: number;
  ctl_volume_m3: number;
  ctl_environmental_tax: number;
  ctl_vu: number;
  ctl_pc: number;
  vba: number;
  vba_incentive_discount: number;
  trbl: number;
  trlu: number;
  trra: number;
  tra: number;
  trna_stratum_1: number;
  trna_stratum_2: number;
  trna_stratum_3: number;
  trna_stratum_4: number;
  trna_stratum_5: number;
  trna_stratum_6: number;
  trna_commercial: number;
  tariff_stratum_1_base: number;
  tariff_stratum_2_base: number;
  tariff_stratum_3_base: number;
  tariff_stratum_4_base: number;
  tariff_stratum_5_base: number;
  tariff_stratum_6_base: number;
  tariff_commercial_base: number;
  tariff_stratum_1_final: number;
  tariff_stratum_2_final: number;
  tariff_stratum_3_final: number;
  tariff_stratum_4_final: number;
  tariff_stratum_5_final: number;
  tariff_stratum_6_final: number;
  tariff_commercial_final: number;
  subsidy_contribution_factors: Record<string, number>;
  input_data: Record<string, any>;
  formulas_used: Record<string, string>;
  regulatory_references: Record<string, string[]>;
  validations: {
    min_frequency_met: boolean;
    compaction_density_ok: boolean;
    within_max_costs: boolean;
    alerts: string[];
  };
  is_simulation: boolean;
  simulation_name: string | null;
  notes: string | null;
  created_at: string;
}

export interface TariffCalculationRequest720 {
  aps_id: number;
  period: string;
  calculation_type?: "official" | "simulation" | "test";
  is_simulation?: boolean;
  simulation_name?: string;
  simulation_data?: Record<string, any>;
  subsidy_contribution_factors?: Record<string, number>;
}

export interface TariffComparisonResult {
  calculation_1: {
    id: number;
    period: string;
    type: string;
    is_simulation: boolean;
  };
  calculation_2: {
    id: number;
    period: string;
    type: string;
    is_simulation: boolean;
  };
  differences: Record<string, {
    calc1: number;
    calc2: number;
    diff: number;
    diff_pct: number;
  }>;
  significant_changes: Array<{
    component: string;
    change_pct: number;
    direction: "increase" | "decrease";
  }>;
  summary: {
    total_components_analyzed: number;
    significant_changes_count: number;
    overall_trend: "increase" | "decrease";
  };
}

// API Response
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  status: number;
}

// ============================================
// Validador de Tarifas - Input/Output
// ============================================

export interface TariffCalculationInput {
  // CFT components
  segment: 1 | 2;
  billing_type: 'acueducto' | 'energia';
  has_recycling: boolean;
  green_area_m2: number;
  beach_km: number;
  baskets_count: number;
  sweep_area_m2: number;
  
  // CRT components
  crt_function: 'f1' | 'f2';
  distance_km: number;
  unpaved_roads_km: number;
  fleet_age_years: number;
  is_coastal: boolean;
  avg_tons_collected: number;
  tolls_per_ton: number;
  
  // CDF components
  avg_tons_landfill: number;
  is_small_landfill: boolean;
  
  // CTL components
  ctl_scenario: 1 | 2 | 3 | 4 | 5;
  leachate_volume_m3: number;
  
  // Tons per subscriber
  tons_per_subscriber_sweep: number;
  tons_per_subscriber_urban: number;
  tons_per_subscriber_recycled: number;
  tons_per_subscriber_rejected: number;
  tons_per_subscriber_non_recoverable: number;
  
  // Other
  subsidy_contribution_factor: number;
  inflation_rate: number;
}

export interface ComponentBreakdown {
  name: string;
  value: number;
  description?: string;
  details?: Record<string, number>;
}

export interface TariffCalculationResult {
  // CFT
  ccs: number;
  clus: number;
  cbls: number;
  cft: number;
  cft_breakdown: ComponentBreakdown[];
  
  // CVNA
  crt: number;
  crt_details: Record<string, any>;
  cdf: number;
  cdf_details: Record<string, any>;
  ctl: number;
  ctl_details: Record<string, any>;
  cvna: number;
  
  // VBA
  vba: number;
  
  // Tons
  total_tons_non_recyclable: number;
  total_tons_recyclable: number;
  
  // Tarif
  tariff_base: number;
  subsidy_contribution: number;
  tariff_final: number;
  
  // Audit
  formula_notes: string[];
  applied_adjustments: string[];
}

export interface SimulateTariffRequest {
  aps_id?: number;
  period?: string;
  input_data: TariffCalculationInput;
}

export interface CreateTariffRequest {
  aps_id: number;
  period: string;
  calculation_type?: 'official' | 'simulation' | 'test';
  input_data: TariffCalculationInput;
  notes?: string;
}

export interface TariffHistoryItem {
  id: number;
  period: string;
  tariff_final: number;
  calculated_by?: number;
  calculation_date: string;
  calculation_type: string;
  notes?: string;
}

export interface TariffHistoryResponse {
  aps_id: number;
  total_count: number;
  tariffs: TariffHistoryItem[];
}