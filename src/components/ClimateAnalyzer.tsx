import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Thermometer, Droplets, Wind, Cloud, Calendar } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";

interface LocationData {
  lat: number;
  lon: number;
  address?: string;
}

interface ClimateData {
  location: {
    lat: string;
    lon: string;
    elevation: number;
  };
  climateData: {
    avgTemperature: number;
    avgHumidity: number;
    avgWindSpeed: number;
    avgDewPoint: number;
    monthlyData: {
      temperature: number[];
      humidity: number[];
      windSpeed: number[];
      dewPoint: number[];
    };
  };
  metadata: {
    distance: number;
    timezone: number;
    dataSource: string;
  };
}

interface ClimateAnalyzerProps {
  location: LocationData | null;
  onDataUpdate?: (data: ClimateData | null) => void;
}

const ClimateAnalyzer: React.FC<ClimateAnalyzerProps> = ({ location, onDataUpdate }) => {
  const [climateData, setClimateData] = useState<ClimateData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (location) {
      fetchClimateData();
    } else {
      setClimateData(null);
      setError(null);
      if (onDataUpdate) onDataUpdate(null);
    }
  }, [location]);

  const fetchClimateData = async () => {
    if (!location) return;

    setIsLoading(true);
    setError(null);

    try {
      const { data, error: supabaseError } = await supabase.functions.invoke('nrel-climate-data', {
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

      setClimateData(data);
      if (onDataUpdate) onDataUpdate(data);
      
      toast({
        title: "Climate Data Retrieved",
        description: "Climate analysis completed successfully",
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch climate data';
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

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  if (!location) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Cloud className="h-5 w-5" />
            Climate Analysis
          </CardTitle>
          <CardDescription>
            Please select a location to analyze climate conditions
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
            <Cloud className="h-5 w-5" />
            Climate Analysis
          </CardTitle>
          <CardDescription>
            Fetching climate data for {location.address || `${location.lat.toFixed(4)}, ${location.lon.toFixed(4)}`}...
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
            <Cloud className="h-5 w-5" />
            Climate Analysis
          </CardTitle>
          <CardDescription>Error loading climate data</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-red-500 text-sm">{error}</div>
        </CardContent>
      </Card>
    );
  }

  if (!climateData) {
    return null;
  }

  const monthlyChartData = climateData.climateData.monthlyData.temperature.map((temp, index) => ({
    month: monthNames[index],
    temperature: temp,
    humidity: climateData.climateData.monthlyData.humidity[index],
    windSpeed: climateData.climateData.monthlyData.windSpeed[index],
    dewPoint: climateData.climateData.monthlyData.dewPoint[index]
  }));

  return (
    <div className="space-y-6">
      {/* Overview Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Cloud className="h-5 w-5" />
            Climate Overview
          </CardTitle>
          <CardDescription>
            Location: {location.address || `${location.lat.toFixed(4)}, ${location.lon.toFixed(4)}`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex flex-col items-center p-4 border rounded-lg">
              <Thermometer className="h-8 w-8 text-red-500 mb-2" />
              <div className="text-2xl font-bold">{climateData.climateData.avgTemperature.toFixed(1)}°C</div>
              <div className="text-sm text-muted-foreground">Avg Temperature</div>
            </div>
            
            <div className="flex flex-col items-center p-4 border rounded-lg">
              <Droplets className="h-8 w-8 text-blue-500 mb-2" />
              <div className="text-2xl font-bold">{climateData.climateData.avgHumidity.toFixed(0)}%</div>
              <div className="text-sm text-muted-foreground">Avg Humidity</div>
            </div>
            
            <div className="flex flex-col items-center p-4 border rounded-lg">
              <Wind className="h-8 w-8 text-green-500 mb-2" />
              <div className="text-2xl font-bold">{climateData.climateData.avgWindSpeed.toFixed(1)} m/s</div>
              <div className="text-sm text-muted-foreground">Avg Wind Speed</div>
            </div>
            
            <div className="flex flex-col items-center p-4 border rounded-lg">
              <Cloud className="h-8 w-8 text-purple-500 mb-2" />
              <div className="text-2xl font-bold">{climateData.climateData.avgDewPoint.toFixed(1)}°C</div>
              <div className="text-sm text-muted-foreground">Avg Dew Point</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Climate Data Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Monthly Climate Analysis
          </CardTitle>
          <CardDescription>
            Temperature, humidity, and wind patterns throughout the year
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  formatter={(value, name) => {
                    switch(name) {
                      case 'temperature':
                      case 'dewPoint':
                        return [`${value}°C`, name === 'temperature' ? 'Temperature' : 'Dew Point'];
                      case 'humidity':
                        return [`${value}%`, 'Humidity'];
                      case 'windSpeed':
                        return [`${value} m/s`, 'Wind Speed'];
                      default:
                        return [value, name];
                    }
                  }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="temperature" 
                  stroke="#ef4444" 
                  strokeWidth={2}
                  name="Temperature (°C)"
                />
                <Line 
                  type="monotone" 
                  dataKey="humidity" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  name="Humidity (%)"
                />
                <Line 
                  type="monotone" 
                  dataKey="windSpeed" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  name="Wind Speed (m/s)"
                />
                <Line 
                  type="monotone" 
                  dataKey="dewPoint" 
                  stroke="#8b5cf6" 
                  strokeWidth={2}
                  name="Dew Point (°C)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ClimateAnalyzer;