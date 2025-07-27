import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Activity, TrendingUp, TrendingDown, AlertCircle, CheckCircle, Zap, Sun, Wind, Battery } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Facility, PerformanceData } from '@/types/portfolio';

interface SystemPerformanceAnalyzerProps {
  facility: Facility;
}

interface RealTimeMetrics {
  currentPower: number;
  todayGeneration: number;
  efficiency: number;
  availability: number;
  temperature: number;
  windSpeed?: number;
  irradiance?: number;
}

interface AlertItem {
  id: string;
  type: 'warning' | 'error' | 'info';
  message: string;
  timestamp: Date;
  resolved: boolean;
}

export const SystemPerformanceAnalyzer: React.FC<SystemPerformanceAnalyzerProps> = ({ facility }) => {
  const [performanceData, setPerformanceData] = useState<PerformanceData[]>([]);
  const [realTimeMetrics, setRealTimeMetrics] = useState<RealTimeMetrics>({
    currentPower: 0,
    todayGeneration: 0,
    efficiency: 0,
    availability: 0,
    temperature: 0,
  });
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [selectedTimeframe, setSelectedTimeframe] = useState('7d');
  const [loading, setLoading] = useState(true);

  // Mock real-time data simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time metrics updates
      const hour = new Date().getHours();
      const isDaytime = hour >= 6 && hour <= 18;
      
      setRealTimeMetrics(prev => ({
        currentPower: isDaytime ? Math.random() * (facility.capacity_kw || 100) * 0.8 : 0,
        todayGeneration: prev.todayGeneration + (isDaytime ? Math.random() * 10 : 0),
        efficiency: 85 + Math.random() * 10,
        availability: 95 + Math.random() * 5,
        temperature: 20 + Math.random() * 15,
        windSpeed: facility.facility_type === 'wind' ? 5 + Math.random() * 15 : undefined,
        irradiance: facility.facility_type === 'solar' && isDaytime ? 400 + Math.random() * 600 : 0,
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, [facility]);

  // Load performance data
  useEffect(() => {
    const loadPerformanceData = async () => {
      try {
        const { data, error } = await supabase
          .from('performance_data')
          .select('*')
          .eq('facility_id', facility.id)
          .order('measurement_date', { ascending: false })
          .limit(50);

        if (error) throw error;
        setPerformanceData(data || []);
      } catch (error) {
        console.error('Error loading performance data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadPerformanceData();
  }, [facility.id]);

  // Set up real-time subscriptions
  useEffect(() => {
    const channel = supabase
      .channel('performance-updates')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'performance_data',
          filter: `facility_id=eq.${facility.id}`
        },
        (payload) => {
          setPerformanceData(prev => [payload.new as PerformanceData, ...prev.slice(0, 49)]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [facility.id]);

  // Generate mock historical data for charts
  const chartData = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    return {
      date: date.toISOString().split('T')[0],
      actual: Math.random() * 1000 + 500,
      predicted: Math.random() * 1000 + 500,
      efficiency: 85 + Math.random() * 10,
    };
  }).reverse();

  const performanceColors = ['#10b981', '#f59e0b', '#ef4444'];
  const performanceRatioData = [
    { name: 'Optimal', value: 75, color: '#10b981' },
    { name: 'Good', value: 20, color: '#f59e0b' },
    { name: 'Poor', value: 5, color: '#ef4444' },
  ];

  const getStatusIcon = (type: 'warning' | 'error' | 'info') => {
    switch (type) {
      case 'error': return <AlertCircle className="h-4 w-4 text-red-500" />;
      case 'warning': return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      default: return <CheckCircle className="h-4 w-4 text-blue-500" />;
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-center">
            <Activity className="h-8 w-8 mx-auto animate-spin text-muted-foreground mb-2" />
            <p>Loading performance data...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Real-time Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Zap className="h-4 w-4 mr-2" />
              Current Power
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{realTimeMetrics.currentPower.toFixed(1)} kW</div>
            <Progress value={(realTimeMetrics.currentPower / (facility.capacity_kw || 100)) * 100} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              {facility.facility_type === 'solar' ? <Sun className="h-4 w-4 mr-2" /> : <Wind className="h-4 w-4 mr-2" />}
              Today's Generation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{realTimeMetrics.todayGeneration.toFixed(1)} kWh</div>
            <p className="text-xs text-muted-foreground">+12% vs yesterday</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <TrendingUp className="h-4 w-4 mr-2" />
              System Efficiency
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{realTimeMetrics.efficiency.toFixed(1)}%</div>
            <Progress value={realTimeMetrics.efficiency} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <CheckCircle className="h-4 w-4 mr-2" />
              Availability
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{realTimeMetrics.availability.toFixed(1)}%</div>
            <Badge variant={realTimeMetrics.availability > 95 ? "default" : "destructive"}>
              {realTimeMetrics.availability > 95 ? "Excellent" : "Needs Attention"}
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Environmental Conditions */}
      {(facility.facility_type === 'solar' || facility.facility_type === 'wind') && (
        <Card>
          <CardHeader>
            <CardTitle>Environmental Conditions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Temperature</p>
                <p className="text-2xl font-bold">{realTimeMetrics.temperature.toFixed(1)}°C</p>
              </div>
              {facility.facility_type === 'solar' && (
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Solar Irradiance</p>
                  <p className="text-2xl font-bold">{realTimeMetrics.irradiance?.toFixed(0)} W/m²</p>
                </div>
              )}
              {facility.facility_type === 'wind' && realTimeMetrics.windSpeed && (
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Wind Speed</p>
                  <p className="text-2xl font-bold">{realTimeMetrics.windSpeed.toFixed(1)} m/s</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Performance Analysis Tabs */}
      <Tabs defaultValue="trends" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="trends">Performance Trends</TabsTrigger>
          <TabsTrigger value="comparison">Actual vs Predicted</TabsTrigger>
          <TabsTrigger value="efficiency">Efficiency Analysis</TabsTrigger>
          <TabsTrigger value="alerts">Alerts & Maintenance</TabsTrigger>
        </TabsList>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Generation Trends</CardTitle>
                  <CardDescription>Historical performance data</CardDescription>
                </div>
                <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7d">7 days</SelectItem>
                    <SelectItem value="30d">30 days</SelectItem>
                    <SelectItem value="90d">90 days</SelectItem>
                    <SelectItem value="1y">1 year</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="actual" stroke="#10b981" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Actual vs Predicted Performance</CardTitle>
              <CardDescription>Compare real performance with predictions</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData.slice(-7)}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="actual" fill="#10b981" name="Actual" />
                  <Bar dataKey="predicted" fill="#3b82f6" name="Predicted" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="efficiency" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Efficiency Distribution</CardTitle>
                <CardDescription>Performance ratio breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={performanceRatioData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      dataKey="value"
                    >
                      {performanceRatioData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Efficiency Timeline</CardTitle>
                <CardDescription>System efficiency over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={chartData.slice(-14)}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis domain={[80, 100]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="efficiency" stroke="#f59e0b" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>System Alerts & Maintenance</CardTitle>
              <CardDescription>Active alerts and maintenance recommendations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <div>
                      <p className="font-medium">All Systems Operational</p>
                      <p className="text-sm text-muted-foreground">No critical alerts detected</p>
                    </div>
                  </div>
                  <Badge variant="outline">Normal</Badge>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <AlertCircle className="h-4 w-4 text-yellow-500" />
                    <div>
                      <p className="font-medium">Scheduled Maintenance Due</p>
                      <p className="text-sm text-muted-foreground">Inverter cleaning recommended</p>
                    </div>
                  </div>
                  <Badge variant="secondary">Scheduled</Badge>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="h-4 w-4 text-blue-500" />
                    <div>
                      <p className="font-medium">Performance Optimization</p>
                      <p className="text-sm text-muted-foreground">Potential 5% efficiency improvement identified</p>
                    </div>
                  </div>
                  <Badge variant="outline">Recommendation</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};