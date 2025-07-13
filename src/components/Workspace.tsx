
import React, { useState, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ZoomIn, ZoomOut, Move, RotateCw, Grid3X3 } from 'lucide-react';

interface WorkspaceProps {
  selectedTool: string;
  viewMode: '2d' | '3d';
  isSimulating: boolean;
}

const Workspace: React.FC<WorkspaceProps> = ({ selectedTool, viewMode, isSimulating }) => {
  const [zoom, setZoom] = useState(100);
  const [showGrid, setShowGrid] = useState(true);
  const [components, setComponents] = useState<Array<{
    id: string;
    type: string;
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: number;
  }>>([]);
  const [draggedComponent, setDraggedComponent] = useState<string | null>(null);
  const workspaceRef = useRef<HTMLDivElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!selectedTool || selectedTool === 'move') return;

    const rect = workspaceRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newComponent = {
      id: `${selectedTool}-${Date.now()}`,
      type: selectedTool,
      x: x - 50,
      y: y - 25,
      width: selectedTool === 'solar-panel' ? 100 : selectedTool === 'battery' ? 80 : 120,
      height: selectedTool === 'solar-panel' ? 50 : selectedTool === 'battery' ? 60 : 80,
      rotation: 0,
    };

    setComponents(prev => [...prev, newComponent]);
  };

  const renderComponent = (comp: any) => {
    const baseClasses = "absolute border-2 rounded-lg flex items-center justify-center text-white text-xs font-medium cursor-move transition-all hover:scale-105";
    
    let specificClasses = "";
    let icon = "";
    
    switch (comp.type) {
      case 'solar-panel':
        specificClasses = "solar-panel";
        icon = "☀️";
        break;
      case 'battery':
        specificClasses = "battery";
        icon = "🔋";
        break;
      case 'inverter':
        specificClasses = "inverter";
        icon = "⚡";
        break;
      default:
        specificClasses = "appliance";
        icon = "🏠";
    }

    if (isSimulating && comp.type !== 'cable') {
      specificClasses += " pulse-energy";
    }

    return (
      <div
        key={comp.id}
        className={`${baseClasses} ${specificClasses}`}
        style={{
          left: comp.x,
          top: comp.y,
          width: comp.width,
          height: comp.height,
          transform: `rotate(${comp.rotation}deg)`,
        }}
      >
        <span className="text-lg mr-1">{icon}</span>
        <span>{comp.type.replace('-', ' ').toUpperCase()}</span>
      </div>
    );
  };

  const renderEnergyFlow = () => {
    if (!isSimulating) return null;
    
    return (
      <div className="absolute inset-0 pointer-events-none">
        {/* Energy flow animations between components */}
        <div className="absolute top-1/2 left-1/4 w-32 h-1 bg-gradient-to-r from-yellow-400 to-green-400 energy-flow rounded-full"></div>
        <div className="absolute top-1/3 left-1/2 w-24 h-1 bg-gradient-to-r from-green-400 to-blue-400 energy-flow rounded-full" style={{ animationDelay: '0.5s' }}></div>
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
          <Badge variant="outline">{viewMode.toUpperCase()}</Badge>
          {selectedTool && (
            <Badge variant="secondary">Tool: {selectedTool.replace('-', ' ')}</Badge>
          )}
        </div>
        
        <div className="flex items-center gap-2">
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
          {/* Components */}
          {components.map(renderComponent)}
          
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
          {selectedTool && selectedTool !== 'move' && (
            <div className="absolute inset-0 border-2 border-dashed border-primary/30 bg-primary/5 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <p className="text-lg font-medium text-primary">Drop {selectedTool.replace('-', ' ')} here</p>
                <p className="text-sm text-muted-foreground">Drag and drop to place component</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Workspace;
