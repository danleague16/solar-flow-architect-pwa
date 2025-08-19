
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
    <div className="h-full flex flex-col bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20">
      {/* Enhanced Workspace Toolbar */}
      <div className="flex items-center justify-between p-4 border-b border-slate-200/60 bg-white/80 backdrop-blur-sm shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 p-1 bg-slate-100/50 rounded-lg border border-slate-200/50">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowGrid(!showGrid)}
              className={`transition-all duration-200 hover:scale-105 ${
                showGrid 
                  ? 'bg-blue-500 text-white shadow-md hover:bg-blue-600' 
                  : 'hover:bg-slate-200'
              }`}
              title="Toggle Grid"
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsWiring(!isWiring)}
              className={`transition-all duration-200 hover:scale-105 ${
                isWiring 
                  ? 'bg-orange-500 text-white shadow-md hover:bg-orange-600' 
                  : 'hover:bg-slate-200'
              }`}
              title="Wire Mode"
            >
              <Cable className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="flex items-center gap-2">
            <Badge 
              variant="outline" 
              className="bg-white/70 border-blue-200 text-blue-700 font-medium px-3 py-1"
            >
              {viewMode.toUpperCase()}
            </Badge>
            {selectedTool && (
              <Badge 
                variant="secondary" 
                className="bg-indigo-100 text-indigo-700 border border-indigo-200 font-medium px-3 py-1 capitalize"
              >
                {selectedTool.replace('-', ' ')}
              </Badge>
            )}
            {isWiring && (
              <Badge 
                variant="destructive" 
                className="animate-pulse bg-orange-500 text-white border-orange-600 font-medium px-3 py-1"
              >
                Wiring Mode
              </Badge>
            )}
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-4 text-sm text-slate-600 bg-white/60 px-3 py-2 rounded-lg border border-slate-200/50">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="font-medium">{components.length}</span>
              <span className="text-slate-500">Components</span>
            </div>
            <div className="w-px h-4 bg-slate-300"></div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="font-medium">{wires.length}</span>
              <span className="text-slate-500">Wires</span>
            </div>
          </div>
          
          <div className="flex items-center gap-1 p-1 bg-slate-100/50 rounded-lg border border-slate-200/50">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setZoom(Math.max(25, zoom - 25))}
              className="hover:bg-slate-200 transition-all duration-200 hover:scale-105"
              title="Zoom Out"
            >
              <ZoomOut className="h-4 w-4" />
            </Button>
            <div className="px-3 py-1 bg-white rounded border border-slate-200 min-w-[60px] text-center">
              <span className="text-sm font-semibold text-slate-700">{zoom}%</span>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setZoom(Math.min(200, zoom + 25))}
              className="hover:bg-slate-200 transition-all duration-200 hover:scale-105"
              title="Zoom In"
            >
              <ZoomIn className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Enhanced Main Workspace */}
      <div className="flex-1 relative overflow-hidden">
        <div
          ref={workspaceRef}
          className={`w-full h-full relative transition-all duration-300 ${
            showGrid ? 'workspace-grid' : ''
          } bg-gradient-to-br from-white via-slate-50/50 to-blue-50/30`}
          style={{ 
            transform: `scale(${zoom / 100})`, 
            transformOrigin: 'top left',
            backgroundImage: showGrid 
              ? `radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.15) 1px, transparent 0),
                 linear-gradient(90deg, rgba(148, 163, 184, 0.1) 1px, transparent 1px),
                 linear-gradient(rgba(148, 163, 184, 0.1) 1px, transparent 1px)`
              : 'none',
            backgroundSize: showGrid ? '20px 20px, 20px 20px, 20px 20px' : 'auto'
          }}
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
          
          {/* Enhanced 3D View Placeholder */}
          {viewMode === '3d' && (
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-indigo-900/15 to-purple-900/10 flex items-center justify-center backdrop-blur-sm">
              <Card className="p-12 text-center bg-white/95 backdrop-blur-md shadow-2xl border-0 rounded-2xl max-w-md mx-4">
                <div className="mb-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <div className="w-8 h-8 border-2 border-white rounded-lg transform rotate-12 opacity-80"></div>
                    <div className="w-6 h-6 border-2 border-white/70 rounded-lg transform -rotate-12 -ml-4 mt-2"></div>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-3">3D Simulation View</h3>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    Experience your solar system design in immersive 3D visualization
                  </p>
                  <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span>Unity/Three.js integration ready</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Real-time shadows</span>
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Physics simulation</span>
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Performance analysis</span>
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  </div>
                </div>
              </Card>
            </div>
          )}
          
          {/* Enhanced Drop Zone Indicator */}
          {selectedTool && selectedTool !== 'move' && !isWiring && (
            <div className="absolute inset-0 border-2 border-dashed border-blue-400/40 bg-gradient-to-br from-blue-50/30 to-indigo-50/20 flex items-center justify-center pointer-events-none animate-pulse">
              <div className="text-center p-8 bg-white/80 backdrop-blur-sm rounded-2xl border border-blue-200/50 shadow-lg">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-md">
                  <div className="w-8 h-8 border-2 border-white rounded-lg opacity-80"></div>
                </div>
                <p className="text-xl font-semibold text-slate-800 mb-2 capitalize">
                  Drop {selectedTool.replace('-', ' ')} Here
                </p>
                <p className="text-sm text-slate-600">Drag and drop to place component in workspace</p>
                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                  <span>Position will be auto-adjusted to grid</span>
                </div>
              </div>
            </div>
          )}

          {/* Enhanced Wiring Instructions */}
          {isWiring && (
            <div className="absolute top-6 left-6 bg-gradient-to-r from-orange-500 to-amber-500 text-white p-4 rounded-xl shadow-xl border border-orange-400/50 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                <p className="text-sm font-semibold">Wiring Mode Active</p>
              </div>
              <p className="text-xs opacity-90 mb-2">Click on component connection points to create wires</p>
              {wiringStart && (
                <div className="bg-white/20 rounded-lg p-2 mt-3 border border-white/30">
                  <p className="text-xs font-medium text-yellow-100">
                    🔗 Starting from: {wiringStart.componentId}
                  </p>
                  <p className="text-xs opacity-80">Click destination connection point</p>
                </div>
              )}
              <div className="mt-3 pt-2 border-t border-white/20">
                <p className="text-xs opacity-75">Press ESC to exit wiring mode</p>
              </div>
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
