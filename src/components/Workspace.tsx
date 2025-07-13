
import React, { useState, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ZoomIn, ZoomOut, Move, RotateCw, Grid3X3, Settings, Cable } from 'lucide-react';
import { SolarComponent, WireConnection, ComponentFormData } from '@/types/solar-components';
import SolarPanelComponent from '@/components/solar/SolarPanelComponent';
import BatteryComponent from '@/components/solar/BatteryComponent';
import InverterComponent from '@/components/solar/InverterComponent';
import ChargeControllerComponent from '@/components/solar/ChargeControllerComponent';
import WireComponent from '@/components/solar/WireComponent';
import LoadComponent from '@/components/solar/LoadComponent';
import CombinerBoxComponent from '@/components/solar/CombinerBoxComponent';
import FuseComponent from '@/components/solar/FuseComponent';
import BreakerComponent from '@/components/solar/BreakerComponent';
import ComponentSpecForm from '@/components/forms/ComponentSpecForm';

interface WorkspaceProps {
  selectedTool: string;
  viewMode: '2d' | '3d';
  isSimulating: boolean;
  onComponentAdd?: (component: SolarComponent) => void;
}

const Workspace: React.FC<WorkspaceProps> = ({ selectedTool, viewMode, isSimulating, onComponentAdd }) => {
  const [zoom, setZoom] = useState(100);
  const [showGrid, setShowGrid] = useState(true);
  const [components, setComponents] = useState<SolarComponent[]>([]);
  const [wires, setWires] = useState<WireConnection[]>([]);
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const [selectedWire, setSelectedWire] = useState<string | null>(null);
  const [draggedComponent, setDraggedComponent] = useState<string | null>(null);
  const [isWiring, setIsWiring] = useState(false);
  const [wiringStart, setWiringStart] = useState<{ componentId: string; connectionId: string } | null>(null);
  const [showSpecForm, setShowSpecForm] = useState(false);
  const [editingComponent, setEditingComponent] = useState<SolarComponent | null>(null);
  const workspaceRef = useRef<HTMLDivElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!selectedTool || selectedTool === 'move') return;

    const rect = workspaceRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = (e.clientX - rect.left) / (zoom / 100);
    const y = (e.clientY - rect.top) / (zoom / 100);

    const componentSpecs = getDefaultSpecs(selectedTool);
    
    const newComponent: SolarComponent = {
      id: `${selectedTool}-${Date.now()}`,
      type: selectedTool as any,
      position: { x: x - 50, y: y - 25 },
      rotation: 0,
      specifications: componentSpecs,
      connections: getDefaultConnections(selectedTool),
      status: 'active',
      visualStyle: {
        width: getComponentWidth(selectedTool),
        height: getComponentHeight(selectedTool),
        color: '#000',
        borderColor: '#333',
        iconType: 'svg',
        icon: '',
        showLabels: true,
        showSpecs: false
      },
      manufacturer: 'Generic',
      model: 'Standard'
    };

    setComponents(prev => [...prev, newComponent]);
    
    // Auto-open spec form for new component
    setEditingComponent(newComponent);
    setShowSpecForm(true);
    
    onComponentAdd?.(newComponent);
  };

  const getComponentWidth = (type: string) => {
    switch (type) {
      case 'solar-panel': return 120;
      case 'battery': return 80;
      case 'inverter': return 140;
      case 'charge-controller': return 100;
      case 'wire': return 4;
      case 'meter': return 60;
      case 'combiner-box': return 80;
      case 'breaker': return 40;
      case 'fuse': return 30;
      case 'surge-protector': return 60;
      case 'mounting': return 160;
      case 'busbar': return 100;
      case 'monitor': return 80;
      default: return 80;
    }
  };

  const getComponentHeight = (type: string) => {
    switch (type) {
      case 'solar-panel': return 60;
      case 'battery': return 70;
      case 'inverter': return 90;
      case 'charge-controller': return 80;
      case 'wire': return 4;
      case 'meter': return 40;
      case 'combiner-box': return 60;
      case 'breaker': return 20;
      case 'fuse': return 15;
      case 'surge-protector': return 40;
      case 'mounting': return 20;
      case 'busbar': return 20;
      case 'monitor': return 50;
      default: return 60;
    }
  };

  const getDefaultSpecs = (type: string) => {
    switch (type) {
      case 'solar-panel':
        return {
          power: 300,
          voltage: 30,
          current: 10,
          efficiency: 21,
          openCircuitVoltage: 38.5,
          shortCircuitCurrent: 9.8,
          dimensions: { width: 1650, height: 990, depth: 35 }
        };
      case 'battery':
        return {
          capacity: 100,
          voltage: 12,
          current: 50,
          cycleLife: 2000,
          depthOfDischarge: 80,
          dimensions: { width: 330, height: 173, depth: 220 }
        };
      case 'inverter':
        return {
          power: 3000,
          kva: 3.5,
          voltage: 12,
          efficiency: 95,
          powerFactor: 0.95,
          dimensions: { width: 400, height: 200, depth: 100 }
        };
      case 'charge-controller':
        return {
          current: 40,
          voltage: 12,
          power: 520,
          efficiency: 98,
          mpptVoltageRange: { min: 12, max: 100 },
          dimensions: { width: 186, height: 130, depth: 70 }
        };
      case 'wire':
        return {
          wireGauge: '12',
          currentRating: 30,
          temperatureRating: 90,
          dimensions: { width: 4, height: 4, depth: 1000 }
        };
      default:
        return {
          power: 0,
          voltage: 12,
          current: 0,
          efficiency: 95,
          dimensions: { width: 100, height: 100, depth: 50 }
        };
    }
  };

  const getDefaultConnections = (type: string) => {
    switch (type) {
      case 'solar-panel':
        return [
          { id: 'pos', type: 'dc-positive' as const, position: { x: 40, y: 60 }, isRequired: true },
          { id: 'neg', type: 'dc-negative' as const, position: { x: 80, y: 60 }, isRequired: true }
        ];
      case 'battery':
        return [
          { id: 'pos', type: 'dc-positive' as const, position: { x: 20, y: 0 }, isRequired: true },
          { id: 'neg', type: 'dc-negative' as const, position: { x: 60, y: 0 }, isRequired: true }
        ];
      case 'inverter':
        return [
          { id: 'dc-pos', type: 'dc-positive' as const, position: { x: 20, y: 90 }, isRequired: true },
          { id: 'dc-neg', type: 'dc-negative' as const, position: { x: 40, y: 90 }, isRequired: true },
          { id: 'ac-out', type: 'ac-line' as const, position: { x: 120, y: 45 }, isRequired: false },
          { id: 'ac-neutral', type: 'ac-neutral' as const, position: { x: 120, y: 65 }, isRequired: false },
          { id: 'ground', type: 'ground' as const, position: { x: 120, y: 85 }, isRequired: false }
        ];
      case 'charge-controller':
        return [
          { id: 'pv-pos', type: 'dc-positive' as const, position: { x: 20, y: 0 }, isRequired: true },
          { id: 'pv-neg', type: 'dc-negative' as const, position: { x: 40, y: 0 }, isRequired: true },
          { id: 'bat-pos', type: 'dc-positive' as const, position: { x: 20, y: 80 }, isRequired: true },
          { id: 'bat-neg', type: 'dc-negative' as const, position: { x: 40, y: 80 }, isRequired: true },
          { id: 'load-pos', type: 'output' as const, position: { x: 80, y: 40 }, isRequired: false },
          { id: 'load-neg', type: 'output' as const, position: { x: 80, y: 50 }, isRequired: false }
        ];
      default:
        return [
          { id: 'input', type: 'input' as const, position: { x: 0, y: 25 }, isRequired: false },
          { id: 'output', type: 'output' as const, position: { x: 80, y: 25 }, isRequired: false }
        ];
    }
  };

  const handleConnectionStart = (componentId: string, connectionId: string) => {
    if (selectedTool === 'wire' || isWiring) {
      setWiringStart({ componentId, connectionId });
      setIsWiring(true);
    }
  };

  const handleConnectionEnd = (componentId: string, connectionId: string) => {
    if (isWiring && wiringStart && wiringStart.componentId !== componentId) {
      const newWire: WireConnection = {
        id: `wire-${Date.now()}`,
        from: { componentId: wiringStart.componentId, connectionPointId: wiringStart.connectionId },
        to: { componentId, connectionPointId: connectionId },
        wireType: 'dc-positive', // Default, should be determined by connection types
        wireGauge: '12',
        length: 5, // Default length
        current: 0,
        powerLoss: 0,
        voltageDrop: 0,
        validation: {
          isValid: true,
          errors: [],
          warnings: []
        },
        visualPath: calculateWirePath(wiringStart.componentId, componentId)
      };
      
      setWires(prev => [...prev, newWire]);
      setWiringStart(null);
      setIsWiring(false);
    }
  };

  const calculateWirePath = (fromId: string, toId: string) => {
    const fromComponent = components.find(c => c.id === fromId);
    const toComponent = components.find(c => c.id === toId);
    
    if (!fromComponent || !toComponent) return [];
    
    return [
      { x: fromComponent.position.x + fromComponent.visualStyle.width / 2, y: fromComponent.position.y + fromComponent.visualStyle.height },
      { x: toComponent.position.x + toComponent.visualStyle.width / 2, y: toComponent.position.y }
    ];
  };

  const handleComponentSpecSave = (data: ComponentFormData) => {
    if (editingComponent) {
      setComponents(prev => prev.map(comp => 
        comp.id === editingComponent.id 
          ? { 
              ...comp, 
              manufacturer: data.manufacturer,
              model: data.model,
              specifications: { ...comp.specifications, ...data.specifications },
              customSpecs: data.customFields
            }
          : comp
      ));
    }
    setEditingComponent(null);
    setShowSpecForm(false);
  };

  const handleComponentDoubleClick = (component: SolarComponent) => {
    setEditingComponent(component);
    setShowSpecForm(true);
  };

  const renderComponent = (comp: SolarComponent) => {
    const isSelected = selectedComponent === comp.id;
    const commonProps = {
      component: comp,
      isSelected,
      onSelect: () => setSelectedComponent(comp.id),
      showDetails: isSelected,
      onDoubleClick: () => handleComponentDoubleClick(comp),
      onConnectionStart: (connectionId: string) => handleConnectionStart(comp.id, connectionId),
      onConnectionEnd: (connectionId: string) => handleConnectionEnd(comp.id, connectionId)
    };

    switch (comp.type) {
      case 'solar-panel':
        return <SolarPanelComponent key={comp.id} {...commonProps} />;
      case 'battery':
        return <BatteryComponent key={comp.id} {...commonProps} chargeLevel={isSimulating ? 75 : 50} />;
      case 'inverter':
        return <InverterComponent key={comp.id} {...commonProps} powerOutput={isSimulating ? 1200 : 0} />;
      case 'charge-controller':
        return <ChargeControllerComponent key={comp.id} {...commonProps} chargingPower={isSimulating ? 400 : 0} />;
      case 'appliance':
        return <LoadComponent key={comp.id} {...commonProps} powerConsumption={isSimulating ? 800 : 0} />;
      case 'combiner-box':
        return <CombinerBoxComponent key={comp.id} {...commonProps} />;
      case 'fuse':
        return <FuseComponent key={comp.id} {...commonProps} />;
      case 'breaker':
        return <BreakerComponent key={comp.id} {...commonProps} />;
      default:
        return (
          <div
            key={comp.id}
            className="absolute border-2 rounded-lg bg-gradient-to-br from-gray-500 to-gray-700 text-white text-xs flex items-center justify-center cursor-move hover:shadow-lg transition-all"
            style={{
              left: comp.position.x,
              top: comp.position.y,
              width: comp.visualStyle.width,
              height: comp.visualStyle.height,
            }}
            onClick={() => setSelectedComponent(comp.id)}
            onDoubleClick={() => handleComponentDoubleClick(comp)}
          >
            <div className="text-center">
              <div className="font-semibold">{comp.type.replace('-', ' ')}</div>
              {comp.manufacturer && (
                <div className="text-[10px] opacity-75">{comp.manufacturer}</div>
              )}
            </div>
          </div>
        );
    }
  };

  const renderEnergyFlow = () => {
    if (!isSimulating) return null;
    
    return (
      <div className="absolute inset-0 pointer-events-none">
        {/* Render wire energy flows */}
        {wires.map(wire => (
          <div key={`flow-${wire.id}`} className="absolute">
            {wire.current > 0 && wire.visualPath && wire.visualPath.length >= 2 && (
              <div 
                className="h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent rounded-full animate-pulse"
                style={{
                  left: wire.visualPath[0].x,
                  top: wire.visualPath[0].y,
                  width: Math.abs(wire.visualPath[1].x - wire.visualPath[0].x),
                  transform: `rotate(${Math.atan2(wire.visualPath[1].y - wire.visualPath[0].y, wire.visualPath[1].x - wire.visualPath[0].x)}rad)`
                }}
              />
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col">
      {/* Workspace Toolbar */}
      <div className="flex items-center justify-between p-2 border-b bg-muted/30">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowGrid(!showGrid)}
            className={showGrid ? 'bg-muted' : ''}
          >
            <Grid3X3 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsWiring(!isWiring)}
            className={isWiring ? 'bg-primary text-primary-foreground' : ''}
            title="Wire Mode"
          >
            <Cable className="h-4 w-4" />
          </Button>
          <Badge variant="outline">{viewMode.toUpperCase()}</Badge>
          {selectedTool && (
            <Badge variant="secondary">Tool: {selectedTool.replace('-', ' ')}</Badge>
          )}
          {isWiring && (
            <Badge variant="destructive" className="animate-pulse">Wiring Mode</Badge>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          <div className="text-xs text-muted-foreground">
            Components: {components.length} | Wires: {wires.length}
          </div>
          <Button variant="ghost" size="sm" onClick={() => setZoom(Math.max(25, zoom - 25))}>
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium w-12 text-center">{zoom}%</span>
          <Button variant="ghost" size="sm" onClick={() => setZoom(Math.min(200, zoom + 25))}>
            <ZoomIn className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 relative overflow-hidden">
        <div
          ref={workspaceRef}
          className={`w-full h-full relative ${showGrid ? 'workspace-grid' : ''} bg-gradient-to-br from-slate-50 to-slate-100`}
          style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top left' }}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
        >
          {/* SVG Layer for wires */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
            {wires.map(wire => (
              <WireComponent
                key={wire.id}
                connection={wire}
                isSelected={selectedWire === wire.id}
                onSelect={() => setSelectedWire(wire.id)}
                showDetails={selectedWire === wire.id}
              />
            ))}
          </svg>
          
          {/* Components */}
          <div style={{ zIndex: 2 }} className="relative">
            {components.map(renderComponent)}
          </div>
          
          {/* Energy Flow Animation */}
          {renderEnergyFlow()}
          
          {/* 3D View Placeholder */}
          {viewMode === '3d' && (
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20 flex items-center justify-center">
              <Card className="p-8 text-center bg-white/90 backdrop-blur-sm">
                <h3 className="text-lg font-semibold mb-2">3D Simulation View</h3>
                <p className="text-muted-foreground">Advanced 3D visualization will be integrated here</p>
                <p className="text-sm text-muted-foreground mt-2">Unity/Three.js integration point</p>
              </Card>
            </div>
          )}
          
          {/* Drop Zone Indicator */}
          {selectedTool && selectedTool !== 'move' && !isWiring && (
            <div className="absolute inset-0 border-2 border-dashed border-primary/30 bg-primary/5 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <p className="text-lg font-medium text-primary">Drop {selectedTool.replace('-', ' ')} here</p>
                <p className="text-sm text-muted-foreground">Drag and drop to place component</p>
              </div>
            </div>
          )}

          {/* Wiring Instructions */}
          {isWiring && (
            <div className="absolute top-4 left-4 bg-primary/90 text-primary-foreground p-3 rounded-lg shadow-lg">
              <p className="text-sm font-medium">Wiring Mode Active</p>
              <p className="text-xs">Click on component connection points to create wires</p>
              {wiringStart && (
                <p className="text-xs text-yellow-200 mt-1">
                  Starting from {wiringStart.componentId} - Click destination
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Component Specification Form */}
      {editingComponent && (
        <ComponentSpecForm
          isOpen={showSpecForm}
          onClose={() => {
            setShowSpecForm(false);
            setEditingComponent(null);
          }}
          onSave={handleComponentSpecSave}
          componentType={editingComponent.type}
          initialData={{
            manufacturer: editingComponent.manufacturer || '',
            model: editingComponent.model || '',
            specifications: editingComponent.specifications,
            customFields: editingComponent.customSpecs
          }}
        />
      )}
    </div>
  );
};

export default Workspace;
