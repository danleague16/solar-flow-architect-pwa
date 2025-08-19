// Mock API for real-time price searching
// In a real implementation, this would connect to actual pricing databases

interface PriceSearchRequest {
  query: string;
  component: string;
  batteryType?: string;
}

interface PriceSearchResponse {
  price: number;
  source: string;
  confidence: number;
  lastUpdated: string;
}

// Mock pricing data with realistic variations
const mockPriceDatabase = {
  solarPanels: {
    basePrice: 450,
    sources: ['Solar Nigeria Ltd', 'Green Energy Store', 'SunPower Nigeria', 'Solar Market NG'],
    variation: 0.15 // ±15% price variation
  },
  inverter: {
    basePrice: 180000,
    sources: ['Inverter Pro Nigeria', 'Power Solutions NG', 'Solar Tech Lagos', 'Energy Systems Ltd'],
    variation: 0.20 // ±20% price variation
  },
  battery: {
    'lithium-ion': {
      basePrice: 250000,
      sources: ['Battery World NG', 'Lithium Power Nigeria', 'Energy Storage Pro', 'Solar Battery Store'],
      variation: 0.25
    },
    'lead-acid': {
      basePrice: 120000,
      sources: ['Lead Battery Nigeria', 'Traditional Power NG', 'Battery Depot Lagos', 'Power Storage Ltd'],
      variation: 0.18
    },
    'gel': {
      basePrice: 180000,
      sources: ['Gel Battery Pro', 'Advanced Power NG', 'Solar Gel Store', 'Energy Solutions Lagos'],
      variation: 0.22
    }
  },
  installation: {
    basePrice: 85000,
    sources: ['Solar Install NG', 'Professional Solar Lagos', 'Green Install Pro', 'Solar Services Nigeria'],
    variation: 0.30 // ±30% variation for installation
  },
  miscellaneous: {
    basePrice: 45000,
    sources: ['Solar Accessories NG', 'Component Store Lagos', 'Solar Parts Pro', 'Energy Hardware Ltd'],
    variation: 0.25
  }
};

// Simulate network delay and price variation
const simulateRealTimePriceSearch = async (request: PriceSearchRequest): Promise<PriceSearchResponse> => {
  // Simulate network delay (500ms - 2000ms)
  const delay = Math.random() * 1500 + 500;
  await new Promise(resolve => setTimeout(resolve, delay));
  
  let priceData;
  
  if (request.component === 'battery' && request.batteryType) {
    priceData = mockPriceDatabase.battery[request.batteryType as keyof typeof mockPriceDatabase.battery];
  } else {
    priceData = mockPriceDatabase[request.component as keyof typeof mockPriceDatabase];
  }
  
  if (!priceData) {
    throw new Error(`Component ${request.component} not found in price database`);
  }
  
  // Apply random price variation to simulate market fluctuations
  const variation = (Math.random() - 0.5) * 2 * priceData.variation;
  const adjustedPrice = Math.round(priceData.basePrice * (1 + variation));
  
  // Select random source
  const randomSource = priceData.sources[Math.floor(Math.random() * priceData.sources.length)];
  
  // Calculate confidence based on how recent the "search" is
  const confidence = Math.random() * 0.3 + 0.7; // 70-100% confidence
  
  return {
    price: adjustedPrice,
    source: randomSource,
    confidence: Math.round(confidence * 100) / 100,
    lastUpdated: new Date().toISOString()
  };
};

export { simulateRealTimePriceSearch, type PriceSearchRequest, type PriceSearchResponse };