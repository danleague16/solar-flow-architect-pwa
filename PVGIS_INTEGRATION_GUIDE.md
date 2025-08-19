# PVGIS API Integration Guide

This comprehensive guide details the integration of the PVGIS (Photovoltaic Geographical Information System) API into a React/TypeScript application for accurate solar energy calculations.

## Overview

PVGIS is a free web application developed by the European Commission's Joint Research Centre that provides solar radiation and photovoltaic system performance data globally. The API v5.2 offers three main endpoints for different types of solar energy analysis.

## API Endpoints

### Base URL
```
https://re.jrc.ec.europa.eu/api/v5_2/
```

### Available Endpoints

1. **PVcalc** - Monthly and yearly PV energy production
2. **seriescalc** - Hourly time series data
3. **TMY** - Typical Meteorological Year data

## Implementation Architecture

### 1. TypeScript Types (`src/types/pvgis.ts`)

Defines comprehensive interfaces for API requests and responses:

```typescript
// Request parameter interfaces
export interface PVGISPVCalcParams {
  lat: number;
  lon: number;
  peakpower?: number;
  loss?: number;
  angle?: number;
  aspect?: number;
  mountingplace?: 'free' | 'building';
  pvtechchoice?: 'crystSi' | 'CIS' | 'CdTe' | 'Unknown';
  outputformat?: 'json' | 'csv';
  startyear?: number;
  endyear?: number;
}

// Response data interfaces
export interface PVGISMonthlyData {
  month: number;
  E_d: number;  // Daily energy production (kWh)
  E_m: number;  // Monthly energy production (kWh)
  H_sun: number; // Sun hours
}

export interface PVGISYearlyTotals {
  E_d: number;   // Daily average (kWh)
  E_m: number;   // Monthly average (kWh)
  E_y: number;   // Yearly total (kWh)
  H_sun: number; // Average sun hours
}
```

### 2. Service Layer (`src/services/pvgisService.ts`)

Handles all API communications with comprehensive error handling:

```typescript
export class PVGISService {
  private baseUrl = 'https://re.jrc.ec.europa.eu/api/v5_2';

  // Main method for PV system analysis
  async getPVCalculation(params: PVGISPVCalcParams): Promise<PVGISPVCalcResponse> {
    const url = this.buildPVCalcUrl(params);
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`PVGIS API error: ${response.status}`);
    }
    
    return response.json();
  }

  // Utility methods for data processing
  calculateOptimalTilt(latitude: number): number {
    return Math.abs(latitude) * 0.87 + 3.1;
  }

  calculateOptimalAzimuth(latitude: number): number {
    return latitude >= 0 ? 180 : 0; // South for Northern, North for Southern hemisphere
  }
}
```

### 3. React Component (`src/components/pvgis/PVGISAnalysis.tsx`)

Provides interactive interface for solar analysis:

```typescript
export const PVGISAnalysis: React.FC = () => {
  const [params, setParams] = useState<PVGISPVCalcParams>({
    lat: 9.0765,
    lon: 7.3986,
    peakpower: 1,
    loss: 14,
    angle: 10,
    aspect: 180,
    pvtechchoice: 'crystSi'
  });

  const [data, setData] = useState<PVGISPVCalcResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Auto-calculate optimal angles based on location
  useEffect(() => {
    if (params.lat) {
      const optimalTilt = pvgisService.calculateOptimalTilt(params.lat);
      const optimalAzimuth = pvgisService.calculateOptimalAzimuth(params.lat);
      
      setParams(prev => ({
        ...prev,
        angle: Math.round(optimalTilt),
        aspect: optimalAzimuth
      }));
    }
  }, [params.lat]);

  const handleAnalysis = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await pvgisService.getPVCalculation(params);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Input Form */}
      <Card>
        <CardHeader>
          <CardTitle>Solar System Parameters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Location inputs */}
            <div>
              <Label htmlFor="latitude">Latitude</Label>
              <Input
                id="latitude"
                type="number"
                step="0.0001"
                value={params.lat}
                onChange={(e) => setParams(prev => ({ ...prev, lat: parseFloat(e.target.value) }))}
              />
            </div>
            {/* Additional parameter inputs... */}
          </div>
          
          <Button onClick={handleAnalysis} disabled={loading} className="mt-4">
            {loading ? 'Analyzing...' : 'Run Analysis'}
          </Button>
        </CardContent>
      </Card>

      {/* Results Display */}
      {data && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Key Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Key Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {data.outputs.totals.fixed.E_y.toFixed(0)} kWh
                  </div>
                  <div className="text-sm text-gray-600">Annual Energy</div>
                </div>
                {/* Additional metrics... */}
              </div>
            </CardContent>
          </Card>

          {/* Monthly Production Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Monthly Energy Production</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={formatChartData(data.outputs.monthly.fixed)}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="E_m" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
```

### 4. Dedicated Page (`src/pages/PVGISPage.tsx`)

Provides complete user interface with navigation and context:

```typescript
export const PVGISPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header with navigation */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" onClick={() => navigate('/')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <h1 className="text-3xl font-bold">PVGIS Solar Analysis</h1>
        </div>

        {/* Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <Globe className="h-8 w-8 text-blue-600 mb-4" />
              <h3 className="font-semibold mb-2">Global Coverage</h3>
              <p className="text-sm text-gray-600">
                Access solar data for any location worldwide with high accuracy
              </p>
            </CardContent>
          </Card>
          {/* Additional info cards... */}
        </div>

        {/* Main Analysis Component */}
        <PVGISAnalysis />

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-gray-500">
          <p>
            Data provided by PVGIS © European Union, 2001-2024
            <br />
            <a href="https://re.jrc.ec.europa.eu/pvg_tools/en/" className="text-blue-600 hover:underline">
              Learn more about PVGIS
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};
```

## Key Features

### 1. Automatic Optimization
- **Optimal Tilt Calculation**: `tilt = |latitude| × 0.87 + 3.1`
- **Optimal Azimuth**: 180° (South) for Northern Hemisphere, 0° (North) for Southern Hemisphere

### 2. Comprehensive Data Processing
- Monthly energy production analysis
- Yearly totals and averages
- Performance ratio calculations
- Solar radiation data

### 3. Interactive Visualizations
- Monthly production bar charts
- Key performance metrics display
- Responsive design for all devices

### 4. Error Handling
- API request validation
- Coordinate boundary checking
- User-friendly error messages
- Loading states and feedback

## API Parameters Reference

### Required Parameters
- `lat`: Latitude (-90 to 90)
- `lon`: Longitude (-180 to 180)

### Optional Parameters
- `peakpower`: Nominal power of PV system (kW)
- `loss`: System losses (%) - default 14%
- `angle`: Tilt angle (0-90°)
- `aspect`: Azimuth angle (0-360°)
- `pvtechchoice`: Technology type
- `mountingplace`: Mounting configuration
- `startyear`/`endyear`: Data period

## Response Data Structure

### Monthly Data
```json
{
  "month": 1,
  "E_d": 3.45,    // Daily energy (kWh)
  "E_m": 107.0,   // Monthly energy (kWh)
  "H_sun": 6.2    // Sun hours
}
```

### Yearly Totals
```json
{
  "E_d": 4.12,     // Daily average (kWh)
  "E_m": 125.6,    // Monthly average (kWh)
  "E_y": 1507.0,   // Yearly total (kWh)
  "H_sun": 6.8     // Average sun hours
}
```

## Integration Steps

1. **Install Dependencies**
   ```bash
   npm install recharts
   ```

2. **Add Route Configuration**
   ```typescript
   // In App.tsx
   import { PVGISPage } from './pages/PVGISPage';
   
   <Route path="/pvgis" element={<PVGISPage />} />
   ```

3. **Add Navigation Link**
   ```typescript
   // In navigation component
   <Button onClick={() => navigate('/pvgis')}>
     <Globe className="h-4 w-4" />
     PVGIS Analysis
   </Button>
   ```

## Best Practices

### 1. Performance Optimization
- Implement request debouncing for parameter changes
- Cache API responses for repeated requests
- Use loading states for better UX

### 2. Error Handling
- Validate coordinates before API calls
- Provide fallback values for failed requests
- Display user-friendly error messages

### 3. Data Validation
- Check latitude/longitude bounds
- Validate numeric inputs
- Ensure required parameters are present

### 4. User Experience
- Auto-calculate optimal angles
- Provide real-time parameter feedback
- Include helpful tooltips and descriptions

## Troubleshooting

### Common Issues

1. **CORS Errors**
   - PVGIS API supports CORS for browser requests
   - Ensure proper error handling for network issues

2. **Invalid Coordinates**
   - Validate latitude (-90 to 90) and longitude (-180 to 180)
   - Check for ocean locations that may have limited data

3. **API Rate Limits**
   - Implement request throttling
   - Add retry logic with exponential backoff

4. **Data Accuracy**
   - PVGIS data is most accurate for land-based locations
   - Some remote areas may have interpolated data

## Conclusion

This integration provides a complete solution for accessing and displaying PVGIS solar energy data. The modular architecture allows for easy extension and customization while maintaining type safety and robust error handling.

The implementation includes:
- Type-safe API integration
- Interactive user interface
- Comprehensive data visualization
- Automatic optimization calculations
- Responsive design
- Proper error handling

For additional features, consider integrating with other solar APIs or adding advanced analytics capabilities.