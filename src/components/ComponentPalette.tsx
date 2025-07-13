import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Sun, 
  Battery, 
  Zap, 
  Settings, 
  Lightbulb, 
  Cable,
  Gauge
} from 'lucide-react';

interface ComponentPaletteProps {
  onComponentSelect: (component: string) => void;
  selectedTool: string;
}

const componentTypes = [
  {
    id: 'solar-panel',
    name: 'Solar Panel',
    icon: Sun,
    description: '300W Monocrystalline',
    color: 'bg-yellow-500',
    category: 'Generation'
  },
  {
    id: 'battery',
    name: 'Battery',
    icon: Battery,
    description: '100Ah Deep Cycle',
    color: 'bg-green-500',
    category: 'Storage'
  },
  {
    id: 'inverter',
    name: 'Inverter',
    icon: Zap,
    description: '3000W Pure Sine',
    color: 'bg-blue-500',
    category: 'Conversion'
  },
  {
    id: 'charge-controller',
    name: 'Charge Controller',
    icon: Settings,
    description: 'MPPT 40A',
    color: 'bg-purple-500',
    category: 'Control'
  },
  {
    id: 'appliance',
    name: 'Load/Appliance',
    icon: Lightbulb,
    description: 'AC/DC Load',
    color: 'bg-orange-500',
    category: 'Consumption'
  },
  {
    id: 'wire',
    name: 'Wire',
    icon: Cable,
    description: 'Connection Wire',
    color: 'bg-gray-500',
    category: 'Connection'
  },
  {
    id: 'meter',
    name: 'Meter',
    icon: Gauge,
    description: 'Energy Meter',
    color: 'bg-red-500',
    category: 'Monitoring'
  }
];

const ComponentPalette: React.FC<ComponentPaletteProps> = ({ onComponentSelect, selectedTool }) => {
  const handleDragStart = (e: React.DragEvent, componentId: string) => {
    e.dataTransfer.setData('component-type', componentId);
    onComponentSelect(componentId);
  };

  return (
    <div className="w-64 bg-card border-r">
      <div className="p-4 border-b">
        <h3 className="font-semibold text-sm text-foreground">Component Library</h3>
        <p className="text-xs text-muted-foreground">Drag components to workspace</p>
      </div>
      
      <div className="p-2 space-y-2 max-h-[calc(100vh-200px)] overflow-y-auto">
        {componentTypes.map((component) => {
          const Icon = component.icon;
          const isSelected = selectedTool === component.id;
          
          return (
            <Card
              key={component.id}
              className={`p-3 cursor-grab active:cursor-grabbing transition-all hover:shadow-md border-2 ${
                isSelected 
                  ? 'border-primary bg-primary/5' 
                  : 'border-transparent hover:border-muted-foreground/20'
              }`}
              draggable
              onDragStart={(e) => handleDragStart(e, component.id)}
              onClick={() => onComponentSelect(component.id)}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${component.color} text-white flex-shrink-0`}>
                  <Icon className="h-4 w-4" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-sm text-foreground truncate">
                      {component.name}
                    </h4>
                    <Badge variant="outline" className="text-xs">
                      {component.category}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {component.description}
                  </p>
                </div>
              </div>
              
              {isSelected && (
                <div className="mt-2 text-xs text-primary font-medium">
                  ✓ Selected - Drop in workspace
                </div>
              )}
            </Card>
          );
        })}
      </div>
      
      <div className="p-4 border-t bg-muted/30">
        <div className="text-xs text-muted-foreground">
          <p className="font-medium mb-1">How to use:</p>
          <ul className="space-y-1">
            <li>• Click to select component</li>
            <li>• Drag and drop to workspace</li>
            <li>• Connect components with wires</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ComponentPalette;