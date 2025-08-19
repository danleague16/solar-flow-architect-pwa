import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Alert, AlertDescription } from '../ui/alert';
import { Loader2, MapPin, Zap, Sun, TrendingUp, Info } from 'lucide-react';
import { pvgisService, PVGISUtils } from '../../services/pvgisService';
import { PVGISAnalysisResult, AnalysisType } from '../../types/pvgis';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface LocationData {
  latitude: number;
  longitude: number;
  address?: string;
  method: 'search' | 'gps' | 'map' | 'manual';
}

interface PVGISAnalysisProps {
  analysisType?: AnalysisType;
  location?: LocationData;
  initialLatitude?: number;
  initialLongitude?: number;
}

const PVGISAnalysis: React.FC<PVGISAnalysisProps> = ({
  analysisType = 'grid-connected',
  location,
  initialLatitude = 52.5200,
  initialLongitude = 13.4050
}) => {
  const [latitude, setLatitude] = useState<string>(
    location?.latitude.toString() || initialLatitude.toString()
  );
  const [longitude, setLongitude] = useState<string>(
    location?.longitude.toString() || initialLongitude.toString()
  );
  const [peakPower, setPeakPower] = useState<string>('5');
  const [systemLoss, setSystemLoss] = useState<string>('14');
  const [tilt, setTilt] = useState<string>('');
  const [azimuth, setAzimuth] = useState<string>('');
  const [technology, setTechnology] = useState<'crystSi' | 'CIS' | 'CdTe' | 'Unknown'>('crystSi');
  
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<PVGISAnalysisResult | null>(null);

  // Auto-calculate optimal angles when coordinates change
  useEffect(() => {
    const lat = parseFloat(latitude);
    if (!isNaN(lat) && PVGISUtils.validateCoordinates(lat, parseFloat(longitude))) {
      if (!tilt) {
        setTilt(PVGISUtils.getOptimalTilt(lat).toString());
      }
      if (!azimuth) {
        setAzimuth(PVGISUtils.getOptimalAzimuth(lat).toString());
      }
    }
  }, [latitude, longitude]);

  const handleAnalysis = async () => {
    const lat = parseFloat(latitude);
    const lon = parseFloat(longitude);
    const power = parseFloat(peakPower);
    const loss = parseFloat(systemLoss);
    const tiltAngle = tilt ? parseFloat(tilt) : undefined;
    const azimuthAngle = azimuth ? parseFloat(azimuth) : undefined;

    // Validation
    if (!PVGISUtils.validateCoordinates(lat, lon)) {
      setError('Please enter valid coordinates (latitude: -90 to 90, longitude: -180 to 180)');
      return;
    }

    if (power <= 0 || power > 1000) {
      setError('Peak power must be between 0 and 1000 kW');
      return;
    }

    if (loss < 0 || loss > 50) {
      setError('System losses must be between 0% and 50%');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await pvgisService.performComprehensiveAnalysis({
        lat,
        lon,
        peakpower: power,
        loss: loss,
        angle: tiltAngle,
        aspect: azimuthAngle,
        pvtechchoice: technology,
      });

      setAnalysisResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch solar analysis data');
    } finally {
      setLoading(false);
    }
  };

  const formatChartData = (monthlyData: any[]) => {
    const months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];

    return monthlyData.map((data, index) => ({
      month: months[index],
      energy: Math.round(data.E_m * 100) / 100,
      irradiation: Math.round(data.H_m * 100) / 100,
    }));
  };

  return (
    <div className="space-y-6">
      {/* Input Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            PVGIS Solar Analysis Configuration
          </CardTitle>
          <CardDescription>
            Enter location coordinates and system parameters for detailed solar energy analysis
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="latitude">Latitude</Label>
              <Input
                id="latitude"
                type="number"
                step="0.0001"
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
                placeholder="e.g., 52.5200"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="longitude">Longitude</Label>
              <Input
                id="longitude"
                type="number"
                step="0.0001"
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
                placeholder="e.g., 13.4050"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="peakPower">Peak Power (kW)</Label>
              <Input
                id="peakPower"
                type="number"
                step="0.1"
                value={peakPower}
                onChange={(e) => setPeakPower(e.target.value)}
                placeholder="e.g., 5"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="systemLoss">System Losses (%)</Label>
              <Input
                id="systemLoss"
                type="number"
                step="0.1"
                value={systemLoss}
                onChange={(e) => setSystemLoss(e.target.value)}
                placeholder="e.g., 14"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="tilt">Tilt Angle (°)</Label>
              <Input
                id="tilt"
                type="number"
                step="1"
                value={tilt}
                onChange={(e) => setTilt(e.target.value)}
                placeholder="Optimal"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="azimuth">Azimuth (°)</Label>
              <Input
                id="azimuth"
                type="number"
                step="1"
                value={azimuth}
                onChange={(e) => setAzimuth(e.target.value)}
                placeholder="Optimal"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="technology">PV Technology</Label>
              <Select value={technology} onValueChange={(value: any) => setTechnology(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="crystSi">Crystalline Silicon</SelectItem>
                  <SelectItem value="CIS">CIS</SelectItem>
                  <SelectItem value="CdTe">CdTe</SelectItem>
                  <SelectItem value="Unknown">Unknown</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button 
            onClick={handleAnalysis} 
            disabled={loading}
            className="w-full"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sun className="mr-2 h-4 w-4" />
                Run Solar Analysis
              </>
            )}
          </Button>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Results */}
      {analysisResult && (
        <div className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Annual Energy Production</CardTitle>
                <Zap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {PVGISUtils.formatEnergy(analysisResult.energyProduction.yearly)}
                </div>
                <p className="text-xs text-muted-foreground">
                  {PVGISUtils.formatEnergy(analysisResult.energyProduction.daily)} per day
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Specific Yield</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {analysisResult.performance.specificYield.toFixed(0)} kWh/kWp
                </div>
                <p className="text-xs text-muted-foreground">
                  Performance ratio: {PVGISUtils.formatPercentage(analysisResult.performance.performanceRatio * 100)}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Solar Irradiation</CardTitle>
                <Sun className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {PVGISUtils.formatIrradiation(analysisResult.irradiation.yearly)}
                </div>
                <p className="text-xs text-muted-foreground">
                  {PVGISUtils.formatIrradiation(analysisResult.irradiation.daily)} per day
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Monthly Energy Production Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Monthly Energy Production</CardTitle>
              <CardDescription>
                Monthly energy output and solar irradiation throughout the year
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={formatChartData(analysisResult.monthlyData)}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" orientation="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Line 
                    yAxisId="left"
                    type="monotone" 
                    dataKey="energy" 
                    stroke="#8884d8" 
                    strokeWidth={2}
                    name="Energy (kWh)"
                  />
                  <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="irradiation" 
                    stroke="#82ca9d" 
                    strokeWidth={2}
                    name="Irradiation (kWh/m²)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* System Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="h-5 w-5" />
                  System Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Location:</span>
                  <span className="text-sm font-medium">
                    {analysisResult.location.latitude.toFixed(4)}°, {analysisResult.location.longitude.toFixed(4)}°
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Elevation:</span>
                  <span className="text-sm font-medium">{analysisResult.location.elevation}m</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Peak Power:</span>
                  <span className="text-sm font-medium">{analysisResult.systemConfig.peakPower} kW</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Tilt Angle:</span>
                  <span className="text-sm font-medium">{analysisResult.systemConfig.tilt}°</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Azimuth:</span>
                  <span className="text-sm font-medium">{analysisResult.systemConfig.azimuth}°</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Technology:</span>
                  <span className="text-sm font-medium">{analysisResult.systemConfig.technology}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">System Losses:</span>
                  <span className="text-sm font-medium">
                    {PVGISUtils.formatPercentage(analysisResult.performance.totalLosses)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Performance Ratio:</span>
                  <span className="text-sm font-medium">
                    {PVGISUtils.formatPercentage(analysisResult.performance.performanceRatio * 100)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Monthly Variability:</span>
                  <span className="text-sm font-medium">
                    ±{PVGISUtils.formatEnergy(analysisResult.variability.monthlyStdDev)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Yearly Variability:</span>
                  <span className="text-sm font-medium">
                    ±{PVGISUtils.formatEnergy(analysisResult.variability.yearlyStdDev)}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default PVGISAnalysis;