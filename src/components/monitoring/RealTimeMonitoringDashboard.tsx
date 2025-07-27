import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Zap, Target, AlertTriangle, TrendingUp, Activity, Gauge, Bell, CheckCircle, XCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Facility, PerformanceData } from '@/types/portfolio';

interface RealTimeMonitoringDashboardProps {
  facility: Facility;
}

interface RealTimeMetrics {
  currentGeneration: number;
  targetGeneration: number;
  efficiency: number;
  performanceRatio: number;
  availability: number;
  alerts: Alert[];
  trends: {
    daily: number[];
    weekly: number[];
    monthly: number[];
  };
}

interface Alert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  timestamp: string;
  acknowledged: boolean;
}

interface EnergyTarget {
  daily: number;
  monthly: number;
  annual: number;
}

export const RealTimeMonitoringDashboard: React.FC<RealTimeMonitoringDashboardProps> = ({ facility }) => {
  const [metrics, setMetrics] = useState<RealTimeMetrics | null>(null);
  const [performanceData, setPerformanceData] = useState<PerformanceData[]>([]);
  const [targets, setTargets] = useState<EnergyTarget>({
    daily: 1000,
    monthly: 30000,
    annual: 365000
  });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  // Mock real-time data generation
  useEffect(() => {
    const generateMockMetrics = (): RealTimeMetrics => {
      const baseGeneration = 850;
      const variation = Math.sin(Date.now() / 60000) * 100; // Simulate daily variation
      const currentGeneration = Math.max(0, baseGeneration + variation + (Math.random() - 0.5) * 50);
      
      return {
        currentGeneration,
        targetGeneration: targets.daily,
        efficiency: Math.min(100, 85 + Math.random() * 10),
        performanceRatio: Math.min(100, 88 + Math.random() * 8),
        availability: Math.min(100, 95 + Math.random() * 4),
        alerts: generateMockAlerts(),
        trends: {
          daily: Array.from({ length: 24 }, (_, i) => Math.max(0, baseGeneration + Math.sin(i / 4) * 200 + (Math.random() - 0.5) * 100)),
          weekly: Array.from({ length: 7 }, () => Math.max(0, baseGeneration * 24 + (Math.random() - 0.5) * 5000)),
          monthly: Array.from({ length: 30 }, () => Math.max(0, baseGeneration * 24 + (Math.random() - 0.5) * 3000))
        }
      };
    };

    const generateMockAlerts = (): Alert[] => {
      const alerts: Alert[] = [];
      
      if (Math.random() > 0.7) {
        alerts.push({
          id: 'alert-1',
          type: 'warning',
          title: 'Performance Below Target',
          description: 'Current generation is 8% below daily target',
          timestamp: new Date().toISOString(),
          acknowledged: false
        });
      }
      
      if (Math.random() > 0.9) {
        alerts.push({
          id: 'alert-2',
          type: 'critical',
          title: 'Inverter Offline',
          description: 'Inverter #3 has been offline for 15 minutes',
          timestamp: new Date().toISOString(),
          acknowledged: false
        });
      }
      
      if (Math.random() > 0.8) {
        alerts.push({
          id: 'alert-3',
          type: 'info',
          title: 'Maintenance Due',
          description: 'Quarterly system maintenance scheduled for next week',
          timestamp: new Date().toISOString(),
          acknowledged: true
        });
      }
      
      return alerts;
    };

    // Simulate real-time updates
    const interval = setInterval(() => {
      setMetrics(generateMockMetrics());
    }, 5000);

    // Initial load
    setMetrics(generateMockMetrics());
    setLoading(false);

    return () => clearInterval(interval);
  }, [targets]);

  // Fetch historical performance data
  useEffect(() => {
    const fetchPerformanceData = async () => {
      const { data, error } = await supabase
        .from('performance_data')
        .select('*')
        .eq('facility_id', facility.id)
        .order('measurement_date', { ascending: false })
        .limit(30);

      if (error) {
        console.error('Error fetching performance data:', error);
        return;
      }

      setPerformanceData(data || []);
    };

    fetchPerformanceData();

    // Set up real-time subscription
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
          setPerformanceData(prev => [payload.new as PerformanceData, ...prev.slice(0, 29)]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [facility.id]);

  const acknowledgeAlert = (alertId: string) => {
    setMetrics(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        alerts: prev.alerts.map(alert => 
          alert.id === alertId ? { ...alert, acknowledged: true } : alert
        )
      };
    });
  };

  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'critical': return <XCircle className="h-4 w-4 text-red-500" />;
      case 'warning': return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'info': return <CheckCircle className="h-4 w-4 text-blue-500" />;
    }
  };

  const getAlertColor = (type: Alert['type']): "default" | "destructive" => {
    switch (type) {
      case 'critical': return 'destructive';
      case 'warning': return 'default';
      case 'info': return 'default';
    }
  };

  if (loading || !metrics) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-center">
            <Activity className="h-8 w-8 mx-auto animate-pulse text-muted-foreground" />
            <p className="text-muted-foreground mt-2">Loading real-time data...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const efficiencyProgress = (metrics.currentGeneration / metrics.targetGeneration) * 100;

  return (
    <div className="space-y-6">
      {/* Real-time Status Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Activity className="h-5 w-5 text-green-500 animate-pulse" />
          <span className="text-sm text-muted-foreground">
            Live • Last updated {new Date().toLocaleTimeString()}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant={metrics.alerts.some(a => !a.acknowledged) ? 'destructive' : 'default'}>
            <Bell className="h-3 w-3 mr-1" />
            {metrics.alerts.filter(a => !a.acknowledged).length} Active Alerts
          </Badge>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Zap className="h-4 w-4 mr-2" />
              Current Generation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {metrics.currentGeneration.toFixed(1)} kWh
            </div>
            <Progress value={efficiencyProgress} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              {efficiencyProgress.toFixed(1)}% of daily target
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Gauge className="h-4 w-4 mr-2" />
              Performance Ratio
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {metrics.performanceRatio.toFixed(1)}%
            </div>
            <Badge variant={metrics.performanceRatio > 85 ? 'default' : 'secondary'} className="mt-2">
              {metrics.performanceRatio > 85 ? 'Excellent' : 'Good'}
            </Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Target className="h-4 w-4 mr-2" />
              System Availability
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {metrics.availability.toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Uptime in last 24h
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <TrendingUp className="h-4 w-4 mr-2" />
              Efficiency
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {metrics.efficiency.toFixed(1)}%
            </div>
            <Badge variant={metrics.efficiency > 90 ? 'default' : 'secondary'} className="mt-2">
              {metrics.efficiency > 90 ? 'Optimal' : 'Normal'}
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Active Alerts */}
      {metrics.alerts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Bell className="h-5 w-5 mr-2" />
              Active Alerts
            </CardTitle>
            <CardDescription>
              Monitor system alerts and recommendations
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {metrics.alerts.map((alert) => (
              <Alert key={alert.id} variant={getAlertColor(alert.type)}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-2">
                    {getAlertIcon(alert.type)}
                    <div>
                      <AlertTitle>{alert.title}</AlertTitle>
                      <AlertDescription>{alert.description}</AlertDescription>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(alert.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  {!alert.acknowledged && (
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => acknowledgeAlert(alert.id)}
                    >
                      Acknowledge
                    </Button>
                  )}
                </div>
              </Alert>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Detailed Analytics Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="targets">Targets & Goals</TabsTrigger>
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Daily Generation Pattern</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={metrics.trends.daily.map((value, index) => ({ hour: index, generation: value }))}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="generation" stroke="hsl(var(--primary))" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Weekly Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={metrics.trends.weekly.map((value, index) => ({ day: `Day ${index + 1}`, generation: value }))}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="generation" fill="hsl(var(--primary))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Trend Analysis</CardTitle>
              <CardDescription>
                Performance trends over the last 30 days
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={metrics.trends.monthly.map((value, index) => ({ day: index + 1, generation: value }))}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="generation" stroke="hsl(var(--primary))" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="targets" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Performance Targets</CardTitle>
              <CardDescription>
                Current progress against energy generation targets
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Daily Target</span>
                  <span>{metrics.currentGeneration.toFixed(0)} / {targets.daily} kWh</span>
                </div>
                <Progress value={(metrics.currentGeneration / targets.daily) * 100} />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Monthly Target</span>
                  <span>{(metrics.currentGeneration * 20).toFixed(0)} / {targets.monthly} kWh</span>
                </div>
                <Progress value={(metrics.currentGeneration * 20 / targets.monthly) * 100} />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Annual Target</span>
                  <span>{(metrics.currentGeneration * 300).toFixed(0)} / {targets.annual} kWh</span>
                </div>
                <Progress value={(metrics.currentGeneration * 300 / targets.annual) * 100} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Optimization Opportunities</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Panel cleaning could improve efficiency by 3-5%</span>
                </div>
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm">Inverter #2 showing reduced performance</span>
                </div>
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">Peak shaving opportunity identified</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Maintenance Schedule</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">Panel Inspection</span>
                  <Badge variant="outline">Due in 5 days</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Inverter Service</span>
                  <Badge variant="outline">Due in 2 weeks</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Performance Test</span>
                  <Badge variant="secondary">Completed</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};