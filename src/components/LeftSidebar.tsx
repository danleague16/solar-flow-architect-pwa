
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { 
  Sun, Battery, Cpu, Zap, Home, Lightbulb, 
  AirVent, Tv, Refrigerator, Search, Plus 
} from 'lucide-react';

interface LeftSidebarProps {
  onComponentSelect: (component: string) => void;
}

const LeftSidebar: React.FC<LeftSidebarProps> = ({ onComponentSelect }) => {
  const systemComponents = [
    { id: 'solar-panel', name: 'Solar Panel', icon: Sun, specs: '300W, Mono' },
    { id: 'battery', name: 'Battery', icon: Battery, specs: '100Ah, 12V' },
    { id: 'inverter', name: 'Inverter', icon: Cpu, specs: '3000W, Pure Sine' },
    { id: 'charge-controller', name: 'MPPT Controller', icon: Zap, specs: '60A, 12/24V' },
  ];

  const appliances = [
    { id: 'led-bulb', name: 'LED Bulb', icon: Lightbulb, power: '9W', hours: '6h' },
    { id: 'fan', name: 'Ceiling Fan', icon: AirVent, power: '75W', hours: '8h' },
    { id: 'tv', name: 'LED TV', icon: Tv, power: '120W', hours: '5h' },
    { id: 'refrigerator', name: 'Refrigerator', icon: Refrigerator, power: '150W', hours: '24h' },
  ];

  return (
    <div className="w-80 h-full border-r bg-background flex flex-col">
      {/* Header */}
      <div className="p-4 border-b">
        <h2 className="text-lg font-semibold mb-2">Component Library</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search components..." className="pl-10" />
        </div>
      </div>

      {/* System Components */}
      <div className="p-4 flex-1 overflow-y-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              System Components
            </h3>
            <Button variant="ghost" size="sm">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="space-y-2">
            {systemComponents.map((component) => (
              <Card 
                key={component.id}
                className="p-3 cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => onComponentSelect(component.id)}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <component.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-medium">{component.name}</h4>
                    <p className="text-xs text-muted-foreground">{component.specs}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <Separator className="my-4" />

        {/* Appliances */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              Appliances
            </h3>
            <Button variant="ghost" size="sm">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="space-y-2">
            {appliances.map((appliance) => (
              <Card 
                key={appliance.id}
                className="p-3 cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => onComponentSelect(appliance.id)}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-500/10 rounded-lg">
                    <appliance.icon className="h-5 w-5 text-orange-500" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-medium">{appliance.name}</h4>
                    <div className="flex gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">
                        {appliance.power}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {appliance.hours}
                      </Badge>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <Card className="mt-6 p-4 bg-gradient-to-br from-primary/5 to-orange-500/5">
          <h4 className="text-sm font-semibold mb-3">Project Summary</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Load:</span>
              <span className="font-medium">354W</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Daily Energy:</span>
              <span className="font-medium">2.83 kWh</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Components:</span>
              <span className="font-medium">12 items</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default LeftSidebar;
