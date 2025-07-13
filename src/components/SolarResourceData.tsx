import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Sun, Zap, TrendingUp, AlertTriangle, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface LocationData {
  lat: number;
  lon: number;
  address?: string;
}

interface SolarResourceData {
  location: {
    lat: number;
    lon: number;
    elevation: number;
  };
  solarResource: {
    avgDNI: number;
    avgGHI: number;
    avgLatTilt: number;
    monthlyData: {
      dni: number[];
      ghi: number[];
      latTilt: number[];
    };
  };
  metadata: {
    distance: number;
    timezone: number;
  };
}

interface SolarResourceDataProps {
  location: LocationData | null;
  onDataUpdate?: (data: SolarResourceData | null) => void;
}

export const SolarResourceDataComponent: React.FC<SolarResourceDataProps> = ({
  location,
  onDataUpdate
}) => {
  const [solarData, setSolarData] = useState<SolarResourceData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (location) {
      fetchSolarResourceData();
    } else {
      setSolarData(null);
      setError(null);
      onDataUpdate?.(null);
    }
  }, [location]);

  const fetchSolarResourceData = async () => {
    if (!location) return;

    setIsLoading(true);
    setError(null);

    try {
      const { data, error: functionError } = await supabase.functions.invoke('nrel-solar-resource', {
        body: {
          lat: location.lat,
          lon: location.lon
        }
      });

      if (functionError) {
        throw new Error(functionError.message || 'Failed to fetch solar resource data');
      }

      if (data.error) {
        throw new Error(data.error);
      }

      setSolarData(data);
      onDataUpdate?.(data);
      
      toast({
        title: "Solar Data Retrieved",
        description: `Solar resource data loaded for ${location.address || 'selected location'}`,
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      console.error('Error fetching solar resource data:', err);
      
      toast({
        title: "Data Fetch Error",
        description: errorMessage,
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getSolarPotentialRating = (ghi: number) => {
    if (ghi >= 6.5) return { rating: 'Excellent', color: 'bg-green-500', percentage: 100 };
    if (ghi >= 5.5) return { rating: 'Very Good', color: 'bg-lime-500', percentage: 85 };
    if (ghi >= 4.5) return { rating: 'Good', color: 'bg-yellow-500', percentage: 70 };
    if (ghi >= 3.5) return { rating: 'Fair', color: 'bg-orange-500', percentage: 55 };
    return { rating: 'Poor', color: 'bg-red-500', percentage: 30 };
  };

  const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];

  if (!location) {
    return (
      <Card className="border-muted">
        <CardContent className="flex items-center justify-center py-8">
          <div className="text-center text-muted-foreground">
            <Sun className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>Select a location to view solar resource data</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isLoading) {
    return (
      <Card className="border-primary/20">
        <CardContent className="flex items-center justify-center py-8">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2 text-primary" />
            <p className="text-sm text-muted-foreground">Loading solar resource data...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="border-destructive/20">
        <CardContent className="flex items-center justify-center py-8">
          <div className="text-center text-destructive">
            <AlertTriangle className="h-8 w-8 mx-auto mb-2" />
            <p className="font-medium mb-1">Error Loading Data</p>
            <p className="text-sm">{error}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!solarData) {
    return null;
  }

  const potential = getSolarPotentialRating(solarData.solarResource.avgGHI);

  return (
    <div className="space-y-4">
      {/* Overview Card */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sun className="h-5 w-5 text-primary" />
            Solar Resource Analysis
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Solar Potential Rating */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Solar Potential</span>
              <Badge variant="secondary" className={`${potential.color} text-white`}>
                {potential.rating}
              </Badge>
            </div>
            <Progress value={potential.percentage} className="h-2" />
            <p className="text-xs text-muted-foreground">
              Based on {solarData.solarResource.avgGHI.toFixed(1)} kWh/m²/day average solar irradiance
            </p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-1">
                <Zap className="h-3 w-3 text-primary" />
                <span className="text-xs font-medium">Global Horizontal</span>
              </div>
              <p className="text-lg font-bold text-primary">
                {solarData.solarResource.avgGHI.toFixed(1)} 
                <span className="text-xs font-normal text-muted-foreground ml-1">kWh/m²/day</span>
              </p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1">
                <TrendingUp className="h-3 w-3 text-secondary" />
                <span className="text-xs font-medium">Latitude Tilt</span>
              </div>
              <p className="text-lg font-bold text-secondary">
                {solarData.solarResource.avgLatTilt.toFixed(1)}
                <span className="text-xs font-normal text-muted-foreground ml-1">kWh/m²/day</span>
              </p>
            </div>
          </div>

          {/* Location Info */}
          <div className="pt-2 border-t border-border">
            <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
              <div>Elevation: {solarData.location.elevation}m</div>
              <div>Distance: {solarData.metadata.distance.toFixed(1)}km</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Data Card */}
      <Card className="border-muted">
        <CardHeader>
          <CardTitle className="text-lg">Monthly Solar Irradiance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {solarData.solarResource.monthlyData.ghi.map((value, index) => {
              const maxValue = Math.max(...solarData.solarResource.monthlyData.ghi);
              const percentage = (value / maxValue) * 100;
              
              return (
                <div key={index} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{monthNames[index]}</span>
                    <span className="text-muted-foreground">
                      {value.toFixed(1)} kWh/m²/day
                    </span>
                  </div>
                  <Progress value={percentage} className="h-1" />
                </div>
              );
            })}
          </div>
          
          <div className="mt-4 pt-3 border-t border-border">
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="font-medium">Best Month:</span>
                <span className="ml-1 text-muted-foreground">
                  {monthNames[solarData.solarResource.monthlyData.ghi.indexOf(Math.max(...solarData.solarResource.monthlyData.ghi))]}
                </span>
              </div>
              <div>
                <span className="font-medium">Peak Irradiance:</span>
                <span className="ml-1 text-muted-foreground">
                  {Math.max(...solarData.solarResource.monthlyData.ghi).toFixed(1)} kWh/m²/day
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};