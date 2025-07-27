import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Target, TrendingUp, Download, AlertTriangle, CheckCircle, Calendar, FileText } from 'lucide-react';
import { Facility } from '@/types/portfolio';

interface MTRSystemProps {
  facility: Facility;
}

interface EnergyTarget {
  id: string;
  period: 'daily' | 'weekly' | 'monthly' | 'annual';
  targetValue: number;
  actualValue: number;
  unit: 'kWh' | 'MW' | '%';
  description: string;
  deadline: string;
  status: 'on-track' | 'at-risk' | 'behind' | 'achieved';
}

interface ReportData {
  id: string;
  title: string;
  period: string;
  generatedDate: string;
  type: 'energy' | 'financial' | 'environmental' | 'compliance';
  status: 'draft' | 'final' | 'submitted';
}

export const MTRSystem: React.FC<MTRSystemProps> = ({ facility }) => {
  const [targets, setTargets] = useState<EnergyTarget[]>([]);
  const [selectedPeriod, setSelectedPeriod] = useState<'daily' | 'weekly' | 'monthly' | 'annual'>('monthly');
  const [newTarget, setNewTarget] = useState({
    period: 'monthly' as const,
    targetValue: '',
    description: '',
    deadline: ''
  });
  const [reports, setReports] = useState<ReportData[]>([]);
  const [activeTab, setActiveTab] = useState('targets');

  useEffect(() => {
    // Initialize with sample targets
    setTargets([
      {
        id: '1',
        period: 'daily',
        targetValue: 1200,
        actualValue: 1180,
        unit: 'kWh',
        description: 'Daily energy generation target',
        deadline: '2024-12-31',
        status: 'on-track'
      },
      {
        id: '2',
        period: 'monthly',
        targetValue: 35000,
        actualValue: 32500,
        unit: 'kWh',
        description: 'Monthly energy generation target',
        deadline: '2024-12-31',
        status: 'at-risk'
      },
      {
        id: '3',
        period: 'annual',
        targetValue: 420000,
        actualValue: 180000,
        unit: 'kWh',
        description: 'Annual energy generation target',
        deadline: '2024-12-31',
        status: 'on-track'
      },
      {
        id: '4',
        period: 'monthly',
        targetValue: 95,
        actualValue: 92,
        unit: '%',
        description: 'System availability target',
        deadline: '2024-12-31',
        status: 'behind'
      }
    ]);

    // Initialize with sample reports
    setReports([
      {
        id: '1',
        title: 'Monthly Energy Performance Report',
        period: 'November 2024',
        generatedDate: '2024-11-30',
        type: 'energy',
        status: 'final'
      },
      {
        id: '2',
        title: 'Quarterly Financial Analysis',
        period: 'Q4 2024',
        generatedDate: '2024-11-28',
        type: 'financial',
        status: 'draft'
      },
      {
        id: '3',
        title: 'Environmental Impact Report',
        period: 'Annual 2024',
        generatedDate: '2024-11-25',
        type: 'environmental',
        status: 'submitted'
      },
      {
        id: '4',
        title: 'Compliance Status Report',
        period: 'November 2024',
        generatedDate: '2024-11-30',
        type: 'compliance',
        status: 'final'
      }
    ]);
  }, []);

  const addTarget = () => {
    if (!newTarget.targetValue || !newTarget.description || !newTarget.deadline) return;

    const target: EnergyTarget = {
      id: Date.now().toString(),
      period: newTarget.period,
      targetValue: parseFloat(newTarget.targetValue),
      actualValue: 0,
      unit: 'kWh',
      description: newTarget.description,
      deadline: newTarget.deadline,
      status: 'on-track'
    };

    setTargets(prev => [...prev, target]);
    setNewTarget({
      period: 'monthly',
      targetValue: '',
      description: '',
      deadline: ''
    });
  };

  const getStatusColor = (status: EnergyTarget['status']) => {
    switch (status) {
      case 'achieved': return 'default';
      case 'on-track': return 'secondary';
      case 'at-risk': return 'default';
      case 'behind': return 'destructive';
    }
  };

  const getStatusIcon = (status: EnergyTarget['status']) => {
    switch (status) {
      case 'achieved': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'on-track': return <TrendingUp className="h-4 w-4 text-blue-500" />;
      case 'at-risk': return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'behind': return <AlertTriangle className="h-4 w-4 text-red-500" />;
    }
  };

  const getReportTypeColor = (type: ReportData['type']) => {
    switch (type) {
      case 'energy': return 'default';
      case 'financial': return 'secondary';
      case 'environmental': return 'outline';
      case 'compliance': return 'destructive';
    }
  };

  const filteredTargets = targets.filter(target => target.period === selectedPeriod);

  const chartData = targets.map(target => ({
    name: target.description.substring(0, 20) + '...',
    target: target.targetValue,
    actual: target.actualValue,
    progress: (target.actualValue / target.targetValue) * 100
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Monitoring, Targeting & Reporting</h2>
          <p className="text-muted-foreground">Energy performance tracking and automated reporting for {facility.name}</p>
        </div>
        <Button>
          <Download className="h-4 w-4 mr-2" />
          Export Data
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Target className="h-4 w-4 mr-2" />
              Active Targets
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{targets.length}</div>
            <p className="text-xs text-muted-foreground">
              {targets.filter(t => t.status === 'on-track').length} on track
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <CheckCircle className="h-4 w-4 mr-2" />
              Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {targets.filter(t => t.status === 'achieved').length}
            </div>
            <p className="text-xs text-muted-foreground">Targets achieved</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <AlertTriangle className="h-4 w-4 mr-2" />
              At Risk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {targets.filter(t => t.status === 'at-risk' || t.status === 'behind').length}
            </div>
            <p className="text-xs text-muted-foreground">Need attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <FileText className="h-4 w-4 mr-2" />
              Reports Generated
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reports.length}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="targets">Targets & Monitoring</TabsTrigger>
          <TabsTrigger value="tracking">Performance Tracking</TabsTrigger>
          <TabsTrigger value="reporting">Automated Reporting</TabsTrigger>
        </TabsList>

        <TabsContent value="targets" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Add New Target */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Add New Target</CardTitle>
                <CardDescription>Set performance targets for monitoring</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="period">Period</Label>
                  <Select value={newTarget.period} onValueChange={(value: any) => setNewTarget(prev => ({ ...prev, period: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="annual">Annual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="targetValue">Target Value</Label>
                  <Input
                    id="targetValue"
                    type="number"
                    placeholder="e.g., 1000"
                    value={newTarget.targetValue}
                    onChange={(e) => setNewTarget(prev => ({ ...prev, targetValue: e.target.value }))}
                  />
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    placeholder="e.g., Daily energy generation"
                    value={newTarget.description}
                    onChange={(e) => setNewTarget(prev => ({ ...prev, description: e.target.value }))}
                  />
                </div>

                <div>
                  <Label htmlFor="deadline">Deadline</Label>
                  <Input
                    id="deadline"
                    type="date"
                    value={newTarget.deadline}
                    onChange={(e) => setNewTarget(prev => ({ ...prev, deadline: e.target.value }))}
                  />
                </div>

                <Button onClick={addTarget} className="w-full">
                  Add Target
                </Button>
              </CardContent>
            </Card>

            {/* Current Targets */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Current Targets</h3>
                <Select value={selectedPeriod} onValueChange={(value: any) => setSelectedPeriod(value)}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="annual">Annual</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                {filteredTargets.map((target) => (
                  <Card key={target.id}>
                    <CardContent className="pt-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(target.status)}
                          <span className="font-medium">{target.description}</span>
                        </div>
                        <Badge variant={getStatusColor(target.status)}>
                          {target.status.charAt(0).toUpperCase() + target.status.slice(1)}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{target.actualValue} / {target.targetValue} {target.unit}</span>
                        </div>
                        <Progress value={(target.actualValue / target.targetValue) * 100} />
                        <p className="text-xs text-muted-foreground">
                          Due: {new Date(target.deadline).toLocaleDateString()}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="tracking" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Target vs Actual Performance</CardTitle>
              <CardDescription>
                Visual comparison of target values against actual performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="target" fill="hsl(var(--muted))" name="Target" />
                  <Bar dataKey="actual" fill="hsl(var(--primary))" name="Actual" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Performance Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="progress" stroke="hsl(var(--primary))" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Key Performance Indicators</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">Overall Achievement Rate</span>
                  <span className="font-bold">87%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Energy Efficiency</span>
                  <span className="font-bold">92%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Target Compliance</span>
                  <span className="font-bold">95%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Monthly Variance</span>
                  <span className="font-bold text-green-600">-2.1%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="reporting" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Generate New Report</CardTitle>
                <CardDescription>Create automated performance reports</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Report Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="energy">Energy Performance</SelectItem>
                      <SelectItem value="financial">Financial Analysis</SelectItem>
                      <SelectItem value="environmental">Environmental Impact</SelectItem>
                      <SelectItem value="compliance">Compliance Status</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Period</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="annual">Annual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button className="w-full">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
              </CardContent>
            </Card>

            <div className="lg:col-span-2">
              <h3 className="text-lg font-semibold mb-4">Recent Reports</h3>
              <div className="space-y-3">
                {reports.map((report) => (
                  <Card key={report.id}>
                    <CardContent className="pt-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{report.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {report.period} • Generated {new Date(report.generatedDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant={getReportTypeColor(report.type)}>
                            {report.type}
                          </Badge>
                          <Badge variant={report.status === 'final' ? 'default' : 'outline'}>
                            {report.status}
                          </Badge>
                          <Button size="sm" variant="outline">
                            <Download className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};