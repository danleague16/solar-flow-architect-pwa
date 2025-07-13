export interface SolarComponent {
  id: string;
  type: 'solar-panel' | 'battery' | 'inverter' | 'charge-controller' | 'appliance' | 'wire' | 'meter';
  position: { x: number; y: number; z?: number };
  rotation: number;
  specifications: ComponentSpecifications;
  connections: ConnectionPoint[];
  status: 'active' | 'inactive' | 'generating' | 'charging' | 'discharging' | 'error';
  visualStyle: ComponentVisualStyle;
  manufacturer?: string;
  model?: string;
}

export interface ComponentSpecifications {
  power?: number; // Watts
  voltage?: number; // Volts
  current?: number; // Amps
  capacity?: number; // Ah for batteries
  efficiency?: number; // Percentage
  powerFactor?: number;
  dimensions?: { width: number; height: number; depth: number };
  weight?: number; // kg
  operatingTemp?: { min: number; max: number }; // Celsius
}

export interface ConnectionPoint {
  id: string;
  type: 'positive' | 'negative' | 'ac-in' | 'ac-out' | 'data' | 'ground';
  position: { x: number; y: number };
  connectedTo?: string[];
  maxCurrent?: number;
  voltage?: number;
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
  wireType: 'dc-positive' | 'dc-negative' | 'ac-line' | 'ac-neutral' | 'ground' | 'data';
  wireGauge: string; // AWG size
  length: number; // meters
  current: number; // Amps
  powerLoss: number; // Watts
}