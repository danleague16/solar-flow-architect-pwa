// Types for the comprehensive energy analysis platform

export interface ProjectTemplate {
  id: string;
  name: string;
  description: string;
  type: 'solar_pv' | 'wind' | 'hybrid' | 'energy_efficiency' | 'storage';
  defaultSettings: {
    projectLifeYears: number;
    discountRate: number;
    escalationRate: number;
  };
}

export interface AnalysisStep {
  id: number;
  name: string;
  title: string;
  description: string;
  icon: string;
  isCompleted: boolean;
  isActive: boolean;
  requiredFields: string[];
}

export interface ProjectWizardData {
  // Step 1: File/Project
  projectName: string;
  projectDescription: string;
  templateType: string;
  
  // Step 2: Location
  location: {
    latitude: number;
    longitude: number;
    address: string;
    elevation?: number;
    climateZone?: string;
    heatingDegreeDays?: number;
    coolingDegreeDays?: number;
  };
  
  // Step 3: Facility
  facility: {
    name: string;
    type: 'solar' | 'wind' | 'hybrid' | 'commercial' | 'residential';
    floorArea?: number;
    occupancy?: number;
    operatingHours?: number;
    operatingDays?: number;
    heatingSystem?: string;
    coolingSystem?: string;
    lightingType?: string;
    insulationLevel?: string;
    windowType?: string;
    buildingVintage?: string;
  };
  
  // Step 4: Energy Model
  energyModel: {
    systemCapacityKw?: number;
    monthlyConsumption?: number[];
    monthlyGeneration?: number[];
    systemEfficiency?: number;
    capacityFactor?: number;
  };
  
  // Step 5: Cost Analysis
  costAnalysis: {
    equipmentCost: number;
    installationCost: number;
    softCosts: number;
    annualOMCost: number;
    replacementCost: number;
    electricityRate: number;
    escalationRate: number;
    discountRate: number;
    projectLifeYears: number;
    incentivesAmount: number;
  };
  
  // Step 6: Emissions
  emissionsAnalysis: {
    baselineEmissions: number;
    annualEmissionReduction: number;
    carbonCreditPrice: number;
    emissionFactor: number;
  };
  
  // Step 7: Financial Analysis
  financialAnalysis: {
    npv?: number;
    irr?: number;
    paybackPeriod?: number;
    lcoe?: number;
    benefitCostRatio?: number;
  };
  
  // Step 8: Risk Assessment
  riskAnalysis: {
    technicalRisk: number;
    financialRisk: number;
    marketRisk: number;
    regulatoryRisk: number;
    mitigationStrategies: string[];
  };
}

export interface ProjectProgress {
  currentStep: number;
  completedSteps: number[];
  totalSteps: number;
  percentComplete: number;
}