import React from 'react';
import { SolarComponent } from '@/types/solar-components';

interface SolarPanelProps {
  component: SolarComponent;
  isSelected?: boolean;
  onSelect?: () => void;
  showDetails?: boolean;
}

const SolarPanelComponent: React.FC<SolarPanelProps> = ({ 
  component, 
  isSelected = false, 
  onSelect,
  showDetails = false 
}) => {
  const { specifications, status, position, visualStyle } = component;

  const getStatusColor = () => {
    switch (status) {
      case 'generating': return 'from-yellow-400 to-orange-500';
      case 'active': return 'from-slate-700 to-slate-900';
      case 'inactive': return 'from-gray-400 to-gray-600';
      case 'error': return 'from-red-500 to-red-700';
      default: return 'from-slate-700 to-slate-900';
    }
  };

  const getPanelGrid = () => {
    const cells = 72; // Standard solar panel cell count
    const cellsPerRow = 8;
    const rows = Math.ceil(cells / cellsPerRow);
    
    return Array.from({ length: rows }, (_, rowIndex) => (
      <div key={rowIndex} className="flex gap-0.5">
        {Array.from({ length: cellsPerRow }, (_, cellIndex) => (
          <div
            key={cellIndex}
            className={`w-2 h-2 border border-slate-300/20 ${
              status === 'generating' 
                ? 'bg-blue-400/80 shadow-sm shadow-blue-300' 
                : 'bg-slate-800/60'
            }`}
          />
        ))}
      </div>
    ));
  };

  return (
    <div
      className={`absolute cursor-move transition-all duration-200 ${
        isSelected ? 'ring-2 ring-primary scale-105' : ''
      }`}
      style={{
        left: position.x,
        top: position.y,
        width: visualStyle.width,
        height: visualStyle.height,
        transform: `rotate(${component.rotation}deg)`,
      }}
      onClick={onSelect}
    >
      {/* Solar Panel Frame */}
      <div className={`
        relative w-full h-full
        bg-gradient-to-br ${getStatusColor()}
        border-2 border-slate-400
        rounded-md shadow-lg
        overflow-hidden
      `}>
        {/* Aluminum Frame */}
        <div className="absolute inset-0 border-4 border-slate-300 rounded-md" />
        
        {/* Solar Cells Grid */}
        <div className="absolute inset-2 flex flex-col gap-0.5 p-1">
          {getPanelGrid()}
        </div>

        {/* Junction Box */}
        <div className="absolute bottom-1 right-1 w-3 h-2 bg-slate-600 rounded-sm border border-slate-400" />

        {/* Connection Points */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1">
          <div className="flex gap-1">
            <div className="w-1.5 h-1.5 bg-red-500 rounded-full border border-red-700" title="Positive" />
            <div className="w-1.5 h-1.5 bg-black rounded-full border border-gray-700" title="Negative" />
          </div>
        </div>

        {/* Power Generation Indicator */}
        {status === 'generating' && (
          <div className="absolute inset-0 bg-yellow-300/10 animate-pulse" />
        )}

        {/* Label */}
        <div className="absolute top-1 left-1 bg-white/90 px-1 py-0.5 rounded text-xs font-medium text-slate-900">
          {specifications.power}W
        </div>

        {/* Status Indicator */}
        <div className={`
          absolute top-1 right-1 w-2 h-2 rounded-full
          ${status === 'generating' ? 'bg-green-400 animate-pulse' : 
            status === 'active' ? 'bg-blue-400' : 
            status === 'error' ? 'bg-red-400' : 'bg-gray-400'}
        `} />
      </div>

      {/* Detailed Info Panel */}
      {showDetails && (
        <div className="absolute top-full left-0 mt-2 bg-white/95 backdrop-blur-sm border rounded-lg p-3 shadow-lg z-10 min-w-48">
          <h4 className="font-semibold text-sm mb-2">Solar Panel</h4>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Power:</span>
              <span className="font-medium">{specifications.power}W</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Voltage:</span>
              <span className="font-medium">{specifications.voltage}V</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Current:</span>
              <span className="font-medium">{specifications.current}A</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Efficiency:</span>
              <span className="font-medium">{specifications.efficiency}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <span className={`font-medium capitalize ${
                status === 'generating' ? 'text-green-600' : 
                status === 'error' ? 'text-red-600' : 'text-blue-600'
              }`}>
                {status}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SolarPanelComponent;