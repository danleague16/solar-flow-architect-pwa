import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Sun, 
  Battery, 
  Zap, 
  Settings, 
  Lightbulb, 
  Cable,
  Gauge,
  Box,
  Shield,
  AlertTriangle,
  Activity,
  Wrench,
  Monitor,
  Search,
  Filter
} from 'lucide-react';

interface ComponentPaletteProps {
  onComponentSelect: (component: string) => void;
  selectedTool: string;
}

const componentCategories = {
  generation: [
    {
      id: 'monocrystalline',
      name: 'Monocrystalline Panel',
      icon: Sun,
      description: '300W High Efficiency',
      color: 'bg-gradient-to-br from-yellow-400 to-orange-500',
      category: 'Generation',
      type: 'solar-panel',
      subType: 'monocrystalline'
    },
    {
      id: 'polycrystalline',
      name: 'Polycrystalline Panel',
      icon: Sun,
      description: '280W Cost Effective',
      color: 'bg-gradient-to-br from-blue-400 to-blue-600',
      category: 'Generation',
      type: 'solar-panel',
      subType: 'polycrystalline'
    },
    {
      id: 'thin-film',
      name: 'Thin Film Panel',
      icon: Sun,
      description: '150W Flexible',
      color: 'bg-gradient-to-br from-purple-400 to-purple-600',
      category: 'Generation',
      type: 'solar-panel',
      subType: 'thin-film'
    },
    {
      id: 'bifacial',
      name: 'Bifacial Panel',
      icon: Sun,
      description: '350W Dual-Sided',
      color: 'bg-gradient-to-br from-cyan-400 to-cyan-600',
      category: 'Generation',
      type: 'solar-panel',
      subType: 'bifacial'
    }
  ],
  storage: [
    {
      id: 'lithium-ion',
      name: 'Lithium-Ion Battery',
      icon: Battery,
      description: '100Ah LiFePO4',
      color: 'bg-gradient-to-br from-green-400 to-green-600',
      category: 'Storage',
      type: 'battery',
      subType: 'lithium-ion'
    },
    {
      id: 'lead-acid',
      name: 'Lead-Acid Battery',
      icon: Battery,
      description: '150Ah Deep Cycle',
      color: 'bg-gradient-to-br from-gray-400 to-gray-600',
      category: 'Storage',
      type: 'battery',
      subType: 'lead-acid-flooded'
    },
    {
      id: 'agm-battery',
      name: 'AGM Battery',
      icon: Battery,
      description: '120Ah Sealed',
      color: 'bg-gradient-to-br from-indigo-400 to-indigo-600',
      category: 'Storage',
      type: 'battery',
      subType: 'agm-battery'
    },
    {
      id: 'gel-battery',
      name: 'Gel Battery',
      icon: Battery,
      description: '100Ah Maintenance Free',
      color: 'bg-gradient-to-br from-teal-400 to-teal-600',
      category: 'Storage',
      type: 'battery',
      subType: 'gel-battery'
    }
  ],
  conversion: [
    {
      id: 'pure-sine-wave',
      name: 'Pure Sine Wave Inverter',
      icon: Zap,
      description: '3000W High Efficiency',
      color: 'bg-gradient-to-br from-blue-500 to-blue-700',
      category: 'Conversion',
      type: 'inverter',
      subType: 'pure-sine-wave-inverter'
    },
    {
      id: 'grid-tied',
      name: 'Grid-Tied Inverter',
      icon: Zap,
      description: '5000W Grid Interactive',
      color: 'bg-gradient-to-br from-purple-500 to-purple-700',
      category: 'Conversion',
      type: 'inverter',
      subType: 'grid-tied-inverter'
    },
    {
      id: 'hybrid-inverter',
      name: 'Hybrid Inverter',
      icon: Zap,
      description: '6000W Battery + Grid',
      color: 'bg-gradient-to-br from-emerald-500 to-emerald-700',
      category: 'Conversion',
      type: 'inverter',
      subType: 'hybrid-inverter'
    },
    {
      id: 'microinverter',
      name: 'Microinverter',
      icon: Zap,
      description: '300W Panel Level',
      color: 'bg-gradient-to-br from-orange-500 to-orange-700',
      category: 'Conversion',
      type: 'inverter',
      subType: 'microinverter'
    }
  ],
  control: [
    {
      id: 'mppt-controller',
      name: 'MPPT Controller',
      icon: Settings,
      description: '60A Maximum Power',
      color: 'bg-gradient-to-br from-purple-500 to-purple-700',
      category: 'Control',
      type: 'charge-controller',
      subType: 'mppt-controller'
    },
    {
      id: 'pwm-controller',
      name: 'PWM Controller',
      icon: Settings,
      description: '30A Basic Control',
      color: 'bg-gradient-to-br from-pink-500 to-pink-700',
      category: 'Control',
      type: 'charge-controller',
      subType: 'pwm-controller'
    }
  ],
  protection: [
    {
      id: 'combiner-box',
      name: 'Combiner Box',
      icon: Box,
      description: 'String Combiner',
      color: 'bg-gradient-to-br from-slate-500 to-slate-700',
      category: 'Protection',
      type: 'combiner-box'
    },
    {
      id: 'dc-breaker',
      name: 'DC Breaker',
      icon: Shield,
      description: '63A Protection',
      color: 'bg-gradient-to-br from-red-500 to-red-700',
      category: 'Protection',
      type: 'breaker'
    },
    {
      id: 'surge-protector',
      name: 'Surge Protector',
      icon: AlertTriangle,
      description: 'Lightning Protection',
      color: 'bg-gradient-to-br from-yellow-500 to-yellow-700',
      category: 'Protection',
      type: 'surge-protector'
    },
    {
      id: 'fuse',
      name: 'Fuse',
      icon: AlertTriangle,
      description: 'Overcurrent Protection',
      color: 'bg-gradient-to-br from-amber-500 to-amber-700',
      category: 'Protection',
      type: 'fuse'
    }
  ],
  wiring: [
    {
      id: 'pv-wire',
      name: 'PV Wire',
      icon: Cable,
      description: '12 AWG DC Wire',
      color: 'bg-gradient-to-br from-red-400 to-red-600',
      category: 'Wiring',
      type: 'wire',
      subType: 'pv-wire'
    },
    {
      id: 'battery-cable',
      name: 'Battery Cable',
      icon: Cable,
      description: '4/0 AWG Heavy Duty',
      color: 'bg-gradient-to-br from-black to-gray-600',
      category: 'Wiring',
      type: 'wire',
      subType: 'battery-cable'
    },
    {
      id: 'ac-cable',
      name: 'AC Cable',
      icon: Cable,
      description: '10 AWG AC Wire',
      color: 'bg-gradient-to-br from-green-400 to-green-600',
      category: 'Wiring',
      type: 'wire',
      subType: 'ac-cable'
    },
    {
      id: 'ground-wire',
      name: 'Ground Wire',
      icon: Cable,
      description: '6 AWG Equipment Ground',
      color: 'bg-gradient-to-br from-yellow-400 to-green-500',
      category: 'Wiring',
      type: 'wire',
      subType: 'ground-wire'
    }
  ],
  monitoring: [
    {
      id: 'energy-meter',
      name: 'Energy Meter',
      icon: Gauge,
      description: 'Smart Monitoring',
      color: 'bg-gradient-to-br from-cyan-500 to-cyan-700',
      category: 'Monitoring',
      type: 'meter'
    },
    {
      id: 'remote-monitor',
      name: 'Remote Monitor',
      icon: Monitor,
      description: 'WiFi/Cellular Data',
      color: 'bg-gradient-to-br from-indigo-500 to-indigo-700',
      category: 'Monitoring',
      type: 'monitor'
    }
  ],
  loads: [
    {
      id: 'ac-load',
      name: 'AC Load',
      icon: Lightbulb,
      description: 'Household Appliances',
      color: 'bg-gradient-to-br from-orange-500 to-orange-700',
      category: 'Consumption',
      type: 'appliance'
    },
    {
      id: 'dc-load',
      name: 'DC Load',
      icon: Lightbulb,
      description: '12V DC Devices',
      color: 'bg-gradient-to-br from-blue-500 to-blue-700',
      category: 'Consumption',
      type: 'appliance'
    }
  ],
  mounting: [
    {
      id: 'roof-mount',
      name: 'Roof Mounting',
      icon: Wrench,
      description: 'Roof Installation Rails',
      color: 'bg-gradient-to-br from-brown-500 to-brown-700',
      category: 'Mounting',
      type: 'mounting'
    },
    {
      id: 'ground-mount',
      name: 'Ground Mount',
      icon: Wrench,
      description: 'Ground Installation System',
      color: 'bg-gradient-to-br from-green-700 to-green-900',
      category: 'Mounting',
      type: 'mounting'
    }
  ]
};

const ComponentPalette: React.FC<ComponentPaletteProps> = ({ onComponentSelect, selectedTool }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('generation');

  const handleDragStart = (e: React.DragEvent, componentId: string) => {
    e.dataTransfer.setData('component-type', componentId);
    onComponentSelect(componentId);
  };

  const filteredComponents = componentCategories[activeCategory as keyof typeof componentCategories]?.filter(
    component => 
      component.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      component.description.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const renderComponent = (component: any) => {
    const Icon = component.icon;
    const isSelected = selectedTool === component.id;
    
    return (
      <Card
        key={component.id}
        className={`p-3 cursor-grab active:cursor-grabbing transition-all hover:shadow-lg border-2 group ${
          isSelected 
            ? 'border-primary bg-primary/5 shadow-md' 
            : 'border-transparent hover:border-primary/30'
        }`}
        draggable
        onDragStart={(e) => handleDragStart(e, component.id)}
        onClick={() => onComponentSelect(component.id)}
      >
        <div className="flex items-start gap-3">
          <div className={`p-2.5 rounded-xl ${component.color} text-white flex-shrink-0 shadow-sm group-hover:shadow-md transition-all`}>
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
          <div className="mt-2 text-xs text-primary font-medium flex items-center gap-1">
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            Selected - Drop in workspace
          </div>
        )}
      </Card>
    );
  };

  return (
    <div className="w-80 bg-card border-r flex flex-col h-full">
      <div className="p-4 border-b">
        <h3 className="font-semibold text-sm text-foreground mb-2">Component Library</h3>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search components..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 h-8 text-xs"
          />
        </div>
      </div>
      
      <Tabs value={activeCategory} onValueChange={setActiveCategory} className="flex-1 flex flex-col">
        <div className="border-b">
          <TabsList className="grid w-full grid-cols-4 h-auto p-1">
            <TabsTrigger value="generation" className="text-xs p-2">
              <Sun className="h-3 w-3 mr-1" />
              Gen
            </TabsTrigger>
            <TabsTrigger value="storage" className="text-xs p-2">
              <Battery className="h-3 w-3 mr-1" />
              Store
            </TabsTrigger>
            <TabsTrigger value="conversion" className="text-xs p-2">
              <Zap className="h-3 w-3 mr-1" />
              Conv
            </TabsTrigger>
            <TabsTrigger value="control" className="text-xs p-2">
              <Settings className="h-3 w-3 mr-1" />
              Ctrl
            </TabsTrigger>
          </TabsList>
          <TabsList className="grid w-full grid-cols-4 h-auto p-1">
            <TabsTrigger value="protection" className="text-xs p-2">
              <Shield className="h-3 w-3 mr-1" />
              Protect
            </TabsTrigger>
            <TabsTrigger value="wiring" className="text-xs p-2">
              <Cable className="h-3 w-3 mr-1" />
              Wire
            </TabsTrigger>
            <TabsTrigger value="monitoring" className="text-xs p-2">
              <Monitor className="h-3 w-3 mr-1" />
              Monitor
            </TabsTrigger>
            <TabsTrigger value="loads" className="text-xs p-2">
              <Lightbulb className="h-3 w-3 mr-1" />
              Loads
            </TabsTrigger>
          </TabsList>
        </div>
        
        <div className="flex-1 overflow-hidden">
          {Object.entries(componentCategories).map(([category, components]) => (
            <TabsContent 
              key={category} 
              value={category} 
              className="p-2 space-y-2 h-full overflow-y-auto"
            >
              {filteredComponents.length > 0 ? (
                filteredComponents.map(renderComponent)
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Filter className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p className="text-xs">No components found</p>
                </div>
              )}
            </TabsContent>
          ))}
        </div>
      </Tabs>
      
      <div className="p-3 border-t bg-muted/30">
        <div className="text-xs text-muted-foreground">
          <p className="font-medium mb-1">Instructions:</p>
          <ul className="space-y-1">
            <li>• Browse categories above</li>
            <li>• Drag components to workspace</li>
            <li>• Click to configure specifications</li>
            <li>• Wire components for energy flow</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ComponentPalette;