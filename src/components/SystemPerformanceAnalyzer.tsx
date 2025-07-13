import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Calculator, Zap, DollarSign, TrendingUp, AlertCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface LocationData {
  lat: number;
  lon: number;
  address?: string;
}

interface SystemConfig {
  capacity: number;
  moduleType: number;
  arrayType: number;
  tilt: number;
  azimuth: number;
  losses: number;
}

interface PerformanceData {
  systemInfo: {
    capacity: number;
    location: {
      lat: number;
      lon: number;
      elevation: number;
      timezone: number;
    };
    configuration: {
      moduleType: number;
      arrayType: number;
      tilt: number;
      azimuth: number;
      losses: number;
      dcAcRatio: number;
      inverterEfficiency: number;
    };
  };
  performance: {
    annualGeneration: number;
    monthlyGeneration: number[];
    capacity_factor: number;
    performance_ratio: number;
    solarResourceData: {
      annualSolarRadiation: number;
      monthlySolarRadiation: number[];
    };
  };
  economics: {
    firstYearSavings: number;
    lcoe_nominal: number;
    lcoe_real: number;
  };
}

interface SystemPerformanceAnalyzerProps {
  location: LocationData | null;
  totalSystemCapacity?: number;
}

export const SystemPerformanceAnalyzer: React.FC<SystemPerformanceAnalyzerProps> = ({
  location,
  totalSystemCapacity = 5.0
}) => {
  const [systemConfig, setSystemConfig] = useState<SystemConfig>({
    capacity: totalSystemCapacity,
    moduleType: 0, // Standard
    arrayType: 1, // Fixed Open Rack
    tilt: location?.lat || 30,
    azimuth: 180, // South-facing
    losses: 14 // Default system losses %
  });
  
  const [performanceData, setPerformanceData] = useState<PerformanceData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  // Update tilt when location changes
  useEffect(() => {
    if (location) {
      setSystemConfig(prev => ({
        ...prev,
        tilt: Math.abs(location.lat) // Use absolute latitude as default tilt
      }));
    }
  }, [location]);

  // Update capacity when totalSystemCapacity changes
  useEffect(() => {
    setSystemConfig(prev => ({
      ...prev,
      capacity: totalSystemCapacity
    }));
  }, [totalSystemCapacity]);

  const calculatePerformance = async () => {
    if (!location) {
      toast({
        title: "Location Required",
        description: "Please select a location first",
        variant: "destructive"
      });
      return;
    }

    if (systemConfig.capacity <= 0) {
      toast({
        title: "Invalid System Size",
        description: "System capacity must be greater than 0 kW",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const { data, error: functionError } = await supabase.functions.invoke('nrel-pvwatts', {
        body: {
          lat: location.lat,
          lon: location.lon,
          system_capacity: systemConfig.capacity,
          module_type: systemConfig.moduleType,
          array_type: systemConfig.arrayType,
          tilt: systemConfig.tilt,
          azimuth: systemConfig.azimuth,
          losses: systemConfig.losses
        }
      });

      if (functionError) {
        throw new Error(functionError.message || 'Failed to calculate system performance');
      }

      if (data.error) {
        throw new Error(data.error);
      }

      setPerformanceData(data);
      
      toast({
        title: "Performance Calculated",
        description: `Annual generation: ${data.performance.annualGeneration.toLocaleString()} kWh`,
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      console.error('Error calculating system performance:', err);
      
      toast({
        title: "Calculation Error",
        description: errorMessage,
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const moduleTypes = [
    { value: 0, label: 'Standard' },
    { value: 1, label: 'Premium' },
    { value: 2, label: 'Thin Film' }
  ];

  const arrayTypes = [
    { value: 0, label: 'Fixed - Roof Mounted' },
    { value: 1, label: 'Fixed - Open Rack' },
    { value: 2, label: 'Single-Axis Tracking' },
    { value: 3, label: 'Dual-Axis Tracking' },
    { value: 4, label: 'Fixed - Roof Mounted (Flush)' }
  ];

  const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];

  const getCapacityFactorRating = (cf: number) => {
    if (cf >= 25) return { rating: 'Excellent', color: 'bg-green-500' };
    if (cf >= 20) return { rating: 'Very Good', color: 'bg-lime-500' };
    if (cf >= 15) return { rating: 'Good', color: 'bg-yellow-500' };
    if (cf >= 10) return { rating: 'Fair', color: 'bg-orange-500' };
    return { rating: 'Poor', color: 'bg-red-500' };
  };

  return (
    <div className="space-y-4">
      {/* System Configuration */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-primary" />
            System Performance Calculator
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="capacity">System Size (kW)</Label>
              <Input
                id="capacity"
                type="number"
                value={systemConfig.capacity}
                onChange={(e) => setSystemConfig(prev => ({
                  ...prev,
                  capacity: parseFloat(e.target.value) || 0
                }))}
                step="0.1"
                min="0.1"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="losses">System Losses (%)</Label>
              <Input
                id="losses"
                type="number"
                value={systemConfig.losses}
                onChange={(e) => setSystemConfig(prev => ({
                  ...prev,
                  losses: parseFloat(e.target.value) || 0
                }))}
                step="0.1"
                min="0"
                max="50"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Module Type</Label>
              <Select
                value={systemConfig.moduleType.toString()}
                onValueChange={(value) => setSystemConfig(prev => ({
                  ...prev,
                  moduleType: parseInt(value)
                }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {moduleTypes.map(type => (
                    <SelectItem key={type.value} value={type.value.toString()}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Array Type</Label>
              <Select
                value={systemConfig.arrayType.toString()}
                onValueChange={(value) => setSystemConfig(prev => ({
                  ...prev,
                  arrayType: parseInt(value)
                }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {arrayTypes.map(type => (
                    <SelectItem key={type.value} value={type.value.toString()}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="tilt">Tilt Angle (°)</Label>
              <Input
                id="tilt"
                type="number"
                value={systemConfig.tilt}
                onChange={(e) => setSystemConfig(prev => ({
                  ...prev,
                  tilt: parseFloat(e.target.value) || 0
                }))}
                step="1"
                min="0"
                max="90"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="azimuth">Azimuth Angle (°)</Label>
              <Input
                id="azimuth"
                type="number"
                value={systemConfig.azimuth}
                onChange={(e) => setSystemConfig(prev => ({
                  ...prev,
                  azimuth: parseFloat(e.target.value) || 0
                }))}
                step="1"
                min="0"
                max="360"
              />
            </div>
          </div>

          <Button 
            onClick={calculatePerformance}
            disabled={isLoading || !location}
            className="w-full"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Calculating Performance...
              </>
            ) : (
              <>
                <Calculator className="mr-2 h-4 w-4" />
                Calculate System Performance
              </>
            )}
          </Button>

          {!location && (
            <div className="flex items-center gap-2 p-3 bg-warning/10 border border-warning/20 rounded-lg">
              <AlertCircle className="h-4 w-4 text-warning" />
              <span className="text-sm text-warning-foreground">
                Select a location to enable performance calculations
              </span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Performance Results */}
      {performanceData && (
        <div className="space-y-4">
          {/* Key Metrics */}
          <Card className="border-secondary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-secondary" />
                Performance Results
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-1">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">Annual Generation</span>
                  </div>
                  <p className="text-2xl font-bold text-primary">
                    {performanceData.performance.annualGeneration.toLocaleString()}
                    <span className="text-sm font-normal text-muted-foreground ml-1">kWh/year</span>
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium">Annual Savings</span>
                  </div>
                  <p className="text-2xl font-bold text-green-600">
                    ${performanceData.economics.firstYearSavings.toLocaleString()}
                    <span className="text-sm font-normal text-muted-foreground ml-1">/year</span>
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Capacity Factor</span>
                  <Badge variant="secondary" className={`${getCapacityFactorRating(performanceData.performance.capacity_factor).color} text-white`}>
                    {getCapacityFactorRating(performanceData.performance.capacity_factor).rating}
                  </Badge>
                </div>
                <Progress value={performanceData.performance.capacity_factor} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  {performanceData.performance.capacity_factor.toFixed(1)}% capacity factor
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 text-sm">
                <div>
                  <span className="font-medium">Performance Ratio:</span>
                  <span className="ml-1 text-muted-foreground">
                    {performanceData.performance.performance_ratio.toFixed(1)}%
                  </span>
                </div>
                <div>
                  <span className="font-medium">Solar Resource:</span>
                  <span className="ml-1 text-muted-foreground">
                    {performanceData.performance.solarResourceData.annualSolarRadiation.toFixed(1)} kWh/m²/day
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Monthly Generation */}
          <Card className="border-muted">
            <CardHeader>
              <CardTitle className="text-lg">Monthly Energy Production</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {performanceData.performance.monthlyGeneration.map((value, index) => {
                  const maxValue = Math.max(...performanceData.performance.monthlyGeneration);
                  const percentage = (value / maxValue) * 100;
                  
                  return (
                    <div key={index} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{monthNames[index]}</span>
                        <span className="text-muted-foreground">
                          {value.toLocaleString()} kWh
                        </span>
                      </div>
                      <Progress value={percentage} className="h-1" />
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {error && (
        <Card className="border-destructive/20">
          <CardContent className="flex items-center justify-center py-8">
            <div className="text-center text-destructive">
              <AlertCircle className="h-8 w-8 mx-auto mb-2" />
              <p className="font-medium mb-1">Calculation Error</p>
              <p className="text-sm">{error}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};