
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Settings, BarChart3, Info, Sun, Battery, 
  Zap, TrendingUp, AlertTriangle, CheckCircle 
} from 'lucide-react';

interface RightSidebarProps {
  selectedComponent?: string;
  simulationData: {
    solarGeneration: number;
    batteryLevel: number;
    loadConsumption: number;
    efficiency: number;
  };
}

const RightSidebar: React.FC<RightSidebarProps> = ({ selectedComponent, simulationData }) => {
  const [componentSettings, setComponentSettings] = useState({
    power: '300',
    voltage: '12',
    efficiency: '95',
  });

  return (
    <div className="w-80 h-full border-l bg-background flex flex-col">
      <Tabs defaultValue="properties" className="h-full flex flex-col">
        <div className="p-4 border-b">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="properties" className="text-xs">
              <Settings className="h-4 w-4 mr-1" />
              Properties
            </TabsTrigger>
            <TabsTrigger value="analysis" className="text-xs">
              <BarChart3 className="h-4 w-4 mr-1" />
              Analysis
            </TabsTrigger>
            <TabsTrigger value="info" className="text-xs">
              <Info className="h-4 w-4 mr-1" />
              Info
            </TabsTrigger>
          </TabsList>
        </div>

        <div className="flex-1 overflow-y-auto">
          <TabsContent value="properties" className="p-4 space-y-4">
            {selectedComponent ? (
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Sun className="h-5 w-5 text-primary" />
                  {selectedComponent.replace('-', ' ').toUpperCase()} Properties
                </h3>
                
                <Card className="p-4 space-y-4">
                  <div>
                    <Label htmlFor="power">Power Rating (W)</Label>
                    <Input
                      id="power"
                      value={componentSettings.power}
                      onChange={(e) => setComponentSettings(prev => ({ ...prev, power: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="voltage">Voltage (V)</Label>
                    <Input
                      id="voltage"
                      value={componentSettings.voltage}
                      onChange={(e) => setComponentSettings(prev => ({ ...prev, voltage: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="efficiency">Efficiency (%)</Label>
                    <Input
                      id="efficiency"
                      value={componentSettings.efficiency}
                      onChange={(e) => setComponentSettings(prev => ({ ...prev, efficiency: e.target.value }))}
                    />
                  </div>
                  
                  <Button className="w-full">Apply Changes</Button>
                </Card>

                <Card className="p-4 mt-4">
                  <h4 className="font-semibold mb-3">Component Status</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">Connection: OK</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">Performance: Normal</span>
                    </div>
                  </div>
                </Card>
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                <Settings className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Select a component to view properties</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="analysis" className="p-4 space-y-4">
            <h3 className="text-lg font-semibold mb-4">Real-time Analysis</h3>
            
            {/* Solar Generation */}
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Sun className="h-4 w-4 text-yellow-500" />
                <span className="font-medium">Solar Generation</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-bold">{simulationData.solarGeneration}W</span>
                <Badge variant="outline" className="text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +15%
                </Badge>
              </div>
              <Progress value={simulationData.solarGeneration / 10} className="h-2" />
            </Card>

            {/* Battery Level */}
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Battery className="h-4 w-4 text-green-500" />
                <span className="font-medium">Battery Level</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-bold">{simulationData.batteryLevel}%</span>
                <Badge variant="outline">12.8V</Badge>
              </div>
              <Progress value={simulationData.batteryLevel} className="h-2" />
            </Card>

            {/* Load Consumption */}
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="h-4 w-4 text-blue-500" />
                <span className="font-medium">Load Consumption</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-bold">{simulationData.loadConsumption}W</span>
                <Badge variant="outline">Active</Badge>
              </div>
              <Progress value={simulationData.loadConsumption / 5} className="h-2" />
            </Card>

            {/* System Efficiency */}
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                <span className="font-medium">System Efficiency</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-bold">{simulationData.efficiency}%</span>
                <Badge variant="outline" className="text-green-600">Excellent</Badge>
              </div>
              <Progress value={simulationData.efficiency} className="h-2" />
            </Card>

            {/* Alerts */}
            <Card className="p-4 border-yellow-200 bg-yellow-50">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
                <span className="font-medium text-yellow-800">System Alerts</span>
              </div>
              <p className="text-sm text-yellow-700">
                Battery discharge rate is higher than expected. Consider reducing load or adding more panels.
              </p>
            </Card>
          </TabsContent>

          <TabsContent value="info" className="p-4 space-y-4">
            <h3 className="text-lg font-semibold mb-4">Project Information</h3>
            
            <Card className="p-4">
              <h4 className="font-semibold mb-3">System Overview</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Project Name:</span>
                  <span>Home Solar System</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Location:</span>
                  <span>Lagos, Nigeria</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Created:</span>
                  <span>Dec 13, 2024</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Modified:</span>
                  <span>2 hours ago</span>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <h4 className="font-semibold mb-3">System Specifications</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Solar Capacity:</span>
                  <span>1200W</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Battery Bank:</span>
                  <span>400Ah @ 12V</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Inverter Size:</span>
                  <span>3000W Pure Sine</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Daily Energy Need:</span>
                  <span>8.5 kWh</span>
                </div>
              </div>
            </Card>

            <Card className="p-4 bg-gradient-to-br from-primary/5 to-orange-500/5">
              <h4 className="font-semibold mb-2">Designed by</h4>
              <p className="text-sm font-medium">AB Tech Multisystem LTD</p>
              <p className="text-xs text-muted-foreground">Professional Solar Solutions</p>
            </Card>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
};

export default RightSidebar;
