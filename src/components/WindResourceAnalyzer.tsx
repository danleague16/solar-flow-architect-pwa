import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wind, Zap, TrendingUp, Calendar } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";

interface LocationData {
  lat: number;
  lon: number;
  address?: string;
}

interface WindResourceData {
  location: {
    lat: string;
    lon: string;
    elevation: number;
  };
  windResource: {
    avgWindSpeed: number;
    avgWindPower: number;
    windSpeedAt80m: number;
    windSpeedAt100m: number;
    monthlyData: {
      windSpeed: number[];
      windPower: number[];
    };
  };
  metadata: {
    distance: number;
    timezone: number;
  };
}

interface WindResourceAnalyzerProps {
  location: LocationData | null;
  onDataUpdate?: (data: WindResourceData | null) => void;
}

const WindResourceAnalyzer: React.FC<WindResourceAnalyzerProps> = ({ location, onDataUpdate }) => {
  const [windData, setWindData] = useState<WindResourceData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (location) {
      fetchWindResourceData();
    } else {
      setWindData(null);
      setError(null);
      if (onDataUpdate) onDataUpdate(null);
    }
  }, [location]);

  const fetchWindResourceData = async () => {
    if (!location) return;

    setIsLoading(true);
    setError(null);

    try {
      const { data, error: supabaseError } = await supabase.functions.invoke('nrel-wind-resource', {
        body: {
          lat: location.lat,
          lon: location.lon
        }
      });

      if (supabaseError) {
        throw new Error(supabaseError.message);
      }

      if (data.error) {
        throw new Error(data.error);
      }

      setWindData(data);
      if (onDataUpdate) onDataUpdate(data);
      
      toast({
        title: "Wind Data Retrieved",
        description: "Wind resource analysis completed successfully",
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch wind resource data';
      setError(errorMessage);
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getWindPotentialRating = (windSpeed: number): { rating: string; color: string } => {
    if (windSpeed >= 8) return { rating: "Excellent", color: "bg-green-500" };
    if (windSpeed >= 6.5) return { rating: "Good", color: "bg-blue-500" };
    if (windSpeed >= 5) return { rating: "Fair", color: "bg-yellow-500" };
    if (windSpeed >= 3.5) return { rating: "Poor", color: "bg-orange-500" };
    return { rating: "Very Poor", color: "bg-red-500" };
  };

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  if (!location) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wind className="h-5 w-5" />
            Wind Resource Analysis
          </CardTitle>
          <CardDescription>
            Please select a location to analyze wind resource potential
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wind className="h-5 w-5" />
            Wind Resource Analysis
          </CardTitle>
          <CardDescription>
            Fetching wind resource data for {location.address || `${location.lat.toFixed(4)}, ${location.lon.toFixed(4)}`}...
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wind className="h-5 w-5" />
            Wind Resource Analysis
          </CardTitle>
          <CardDescription>Error loading wind data</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-red-500 text-sm">{error}</div>
        </CardContent>
      </Card>
    );
  }

  if (!windData) {
    return null;
  }

  const windPotential = getWindPotentialRating(windData.windResource.avgWindSpeed);

  const monthlyChartData = windData.windResource.monthlyData.windSpeed.map((speed, index) => ({
    month: monthNames[index],
    windSpeed: speed,
    windPower: windData.windResource.monthlyData.windPower[index]
  }));

  return (
    <div className="space-y-6">
      {/* Overview Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wind className="h-5 w-5" />
            Wind Resource Overview
          </CardTitle>
          <CardDescription>
            Location: {location.address || `${location.lat.toFixed(4)}, ${location.lon.toFixed(4)}`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex flex-col items-center p-4 border rounded-lg">
              <Wind className="h-8 w-8 text-blue-500 mb-2" />
              <div className="text-2xl font-bold">{windData.windResource.avgWindSpeed.toFixed(1)} m/s</div>
              <div className="text-sm text-muted-foreground">Avg Wind Speed</div>
              <Badge className={`mt-2 ${windPotential.color} text-white`}>
                {windPotential.rating}
              </Badge>
            </div>
            
            <div className="flex flex-col items-center p-4 border rounded-lg">
              <Zap className="h-8 w-8 text-yellow-500 mb-2" />
              <div className="text-2xl font-bold">{windData.windResource.avgWindPower.toFixed(0)} W/m²</div>
              <div className="text-sm text-muted-foreground">Wind Power Density</div>
            </div>
            
            <div className="flex flex-col items-center p-4 border rounded-lg">
              <TrendingUp className="h-8 w-8 text-green-500 mb-2" />
              <div className="text-2xl font-bold">{windData.windResource.windSpeedAt80m.toFixed(1)} m/s</div>
              <div className="text-sm text-muted-foreground">Speed at 80m</div>
            </div>
            
            <div className="flex flex-col items-center p-4 border rounded-lg">
              <TrendingUp className="h-8 w-8 text-purple-500 mb-2" />
              <div className="text-2xl font-bold">{windData.windResource.windSpeedAt100m.toFixed(1)} m/s</div>
              <div className="text-sm text-muted-foreground">Speed at 100m</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Wind Data Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Monthly Wind Analysis
          </CardTitle>
          <CardDescription>
            Average wind speed and power density throughout the year
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" orientation="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip 
                  formatter={(value, name) => [
                    name === 'windSpeed' ? `${value} m/s` : `${value} W/m²`,
                    name === 'windSpeed' ? 'Wind Speed' : 'Wind Power'
                  ]}
                />
                <Legend />
                <Line 
                  yAxisId="left"
                  type="monotone" 
                  dataKey="windSpeed" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  name="Wind Speed (m/s)"
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="windPower" 
                  stroke="#f59e0b" 
                  strokeWidth={2}
                  name="Wind Power (W/m²)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WindResourceAnalyzer;