export interface SolarComponent {
  id: string;
  type: ComponentType;
  subType?: ComponentSubType;
  position: { x: number; y: number; z?: number };
  rotation: number;
  specifications: ComponentSpecifications;
  connections: ConnectionPoint[];
  status: ComponentStatus;
  visualStyle: ComponentVisualStyle;
  manufacturer?: string;
  model?: string;
  customSpecs?: Record<string, any>;
}

export type ComponentType = 
  | 'solar-panel' 
  | 'battery' 
  | 'inverter' 
  | 'charge-controller' 
  | 'appliance' 
  | 'wire' 
  | 'meter'
  | 'combiner-box'
  | 'breaker'
  | 'fuse'
  | 'surge-protector'
  | 'mounting'
  | 'busbar'
  | 'monitor';

export type ComponentSubType = 
  // Inverter Types
  | 'pure-sine-wave-inverter'
  | 'modified-sine-wave-inverter'
  | 'grid-tied-inverter'
  | 'off-grid-inverter'
  | 'hybrid-inverter'
  | 'microinverter'
  // Battery Types
  | 'lead-acid-flooded'
  | 'agm-battery'
  | 'gel-battery'
  | 'lithium-ion'
  | 'tubular-battery'
  // Solar Panel Types
  | 'monocrystalline'
  | 'polycrystalline'
  | 'thin-film'
  | 'bifacial'
  | 'perc'
  // Charge Controller Types
  | 'pwm-controller'
  | 'mppt-controller'
  | 'hybrid-controller'
  // Wire Types
  | 'pv-wire'
  | 'battery-cable'
  | 'ac-cable'
  | 'ground-wire'
  | 'mc4-connector'
  // Load Types
  | 'ac-load'
  | 'dc-load'
  | 'resistive-load'
  | 'motor-load';

export type ComponentStatus = 
  | 'active' 
  | 'inactive' 
  | 'generating' 
  | 'charging' 
  | 'discharging' 
  | 'consuming'
  | 'error'
  | 'standby'
  | 'overload'
  | 'maintenance';

export interface ComponentSpecifications {
  // Power ratings
  power?: number; // Watts
  kva?: number; // KVA rating
  voltage?: number; // Volts
  current?: number; // Amps
  capacity?: number; // Ah for batteries
  efficiency?: number; // Percentage
  powerFactor?: number;
  
  // Physical specifications
  dimensions?: { width: number; height: number; depth: number }; // mm
  weight?: number; // kg
  
  // Operating conditions
  operatingTemp?: { min: number; max: number }; // Celsius
  operatingHumidity?: { min: number; max: number }; // Percentage
  
  // Electrical specifications
  maxVoltage?: number; // Maximum system voltage
  shortCircuitCurrent?: number; // Isc in Amps
  openCircuitVoltage?: number; // Voc in Volts
  mpptVoltageRange?: { min: number; max: number };
  
  // Safety ratings
  ipRating?: string; // IP65, IP67, etc.
  certifications?: string[]; // CE, UL, IEC, etc.
  
  // Battery specific
  cycleLife?: number; // Number of charge cycles
  depthOfDischarge?: number; // Percentage
  chargingVoltage?: number;
  floatVoltage?: number;
  
  // Wire specific
  wireGauge?: string; // AWG size
  currentRating?: number; // Ampacity
  temperatureRating?: number; // Temperature coefficient
  
  // Installation
  mountingType?: 'roof' | 'ground' | 'pole' | 'wall';
  tiltAngle?: number;
  azimuthAngle?: number;
}

export interface ConnectionPoint {
  id: string;
  type: ConnectionType;
  position: { x: number; y: number };
  connectedTo?: string[];
  maxCurrent?: number;
  voltage?: number;
  isRequired?: boolean;
  polarity?: 'positive' | 'negative' | 'neutral';
  phase?: 'L1' | 'L2' | 'L3' | 'N' | 'PE';
}

export type ConnectionType = 
  | 'dc-positive' 
  | 'dc-negative' 
  | 'ac-line' 
  | 'ac-neutral' 
  | 'ac-ground'
  | 'data' 
  | 'ground'
  | 'bypass'
  | 'load'
  | 'input'
  | 'output';

export interface ConnectionValidation {
  isValid: boolean;
  errors: string[];
  warnings: string[];
  powerFlow?: number;
  voltageDrop?: number;
}

export interface ComponentVisualStyle {
  width: number;
  height: number;
  color: string;
  borderColor: string;
  backgroundImage?: string;
  iconType: 'svg' | 'emoji' | 'image';
  icon: string;
  showLabels: boolean;
  showSpecs: boolean;
}

export interface SolarSystemConfig {
  components: SolarComponent[];
  connections: WireConnection[];
  systemSpecs: {
    totalPower: number;
    totalCapacity: number;
    systemVoltage: number;
    dailyEnergyProduction: number;
    dailyEnergyConsumption: number;
    autonomyDays: number;
  };
}

export interface WireConnection {
  id: string;
  from: { componentId: string; connectionPointId: string };
  to: { componentId: string; connectionPointId: string };
  wireType: ConnectionType;
  wireGauge: string; // AWG size
  length: number; // meters
  current: number; // Amps
  powerLoss: number; // Watts
  voltageDrop: number; // Volts
  validation: ConnectionValidation;
  visualPath?: { x: number; y: number }[];
  isHighlighted?: boolean;
}

export interface ComponentFormData {
  manufacturer: string;
  model: string;
  specifications: ComponentSpecifications;
  customFields?: Record<string, any>;
}