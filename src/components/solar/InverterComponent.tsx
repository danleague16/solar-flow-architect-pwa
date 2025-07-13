import React from 'react';
import { SolarComponent } from '@/types/solar-components';

interface InverterProps {
  component: SolarComponent;
  isSelected?: boolean;
  onSelect?: () => void;
  showDetails?: boolean;
  powerOutput?: number; // Current power output in watts
}

const InverterComponent: React.FC<InverterProps> = ({ 
  component, 
  isSelected = false, 
  onSelect,
  showDetails = false,
  powerOutput = 0
}) => {
  const { specifications, status, position, visualStyle } = component;

  const getStatusColor = () => {
    switch (status) {
      case 'active': return 'from-blue-600 to-blue-800';
      case 'inactive': return 'from-gray-400 to-gray-600';
      case 'error': return 'from-red-500 to-red-700';
      default: return 'from-blue-600 to-blue-800';
    }
  };

  const getEfficiencyColor = () => {
    const efficiency = specifications.efficiency || 0;
    if (efficiency > 95) return 'text-green-600';
    if (efficiency > 90) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getLoadPercentage = () => {
    return Math.round((powerOutput / (specifications.power || 1)) * 100);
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
      {/* Inverter Housing */}
      <div className={`
        relative w-full h-full
        bg-gradient-to-br ${getStatusColor()}
        border-2 border-slate-400
        rounded-lg shadow-lg
        overflow-hidden
      `}>
        {/* Main Case */}
        <div className="absolute inset-1 bg-gradient-to-br from-slate-100 to-slate-200 rounded">
          
          {/* Display Screen */}
          <div className="absolute top-2 left-2 right-2 h-6 bg-black rounded border border-slate-300">
            {status === 'active' && (
              <div className="absolute inset-0.5 bg-green-900 rounded flex items-center justify-center">
                <span className="text-green-400 text-xs font-mono">
                  {powerOutput}W
                </span>
              </div>
            )}
          </div>

          {/* Cooling Vents */}
          <div className="absolute top-10 left-2 right-2 space-y-0.5">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="flex gap-0.5">
                {Array.from({ length: 12 }, (_, j) => (
                  <div key={j} className="w-1 h-0.5 bg-slate-400 rounded-full" />
                ))}
              </div>
            ))}
          </div>

          {/* Power Rating Label */}
          <div className="absolute top-2 right-2 bg-blue-600 text-white px-1 py-0.5 rounded text-xs font-bold">
            {specifications.power}W
          </div>

          {/* Status LEDs */}
          <div className="absolute bottom-8 left-2 flex gap-1">
            <div className={`w-1.5 h-1.5 rounded-full ${
              status === 'active' ? 'bg-green-400' : 'bg-gray-400'
            }`} title="Power" />
            <div className={`w-1.5 h-1.5 rounded-full ${
              powerOutput > 0 ? 'bg-blue-400' : 'bg-gray-400'
            }`} title="Output" />
            <div className={`w-1.5 h-1.5 rounded-full ${
              status === 'error' ? 'bg-red-400' : 'bg-gray-400'
            }`} title="Fault" />
          </div>

          {/* Load Percentage Bar */}
          <div className="absolute bottom-4 left-2 right-2 h-1.5 bg-slate-300 rounded">
            <div 
              className="h-full bg-blue-500 rounded transition-all duration-300"
              style={{ width: `${Math.min(getLoadPercentage(), 100)}%` }}
            />
          </div>

          {/* Input/Output Terminals */}
          <div className="absolute bottom-0 left-1 transform translate-y-1">
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 bg-red-500 rounded" title="DC+" />
              <div className="w-1.5 h-1.5 bg-black rounded" title="DC-" />
            </div>
          </div>
          
          <div className="absolute bottom-0 right-1 transform translate-y-1">
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 bg-orange-500 rounded" title="AC L" />
              <div className="w-1.5 h-1.5 bg-blue-500 rounded" title="AC N" />
              <div className="w-1.5 h-1.5 bg-green-500 rounded" title="GND" />
            </div>
          </div>

          {/* Efficiency Badge */}
          <div className="absolute top-10 right-2 bg-white/90 px-1 py-0.5 rounded text-xs">
            <span className={getEfficiencyColor()}>
              {specifications.efficiency}%
            </span>
          </div>

          {/* Operation Animation */}
          {status === 'active' && powerOutput > 0 && (
            <div className="absolute inset-0 bg-blue-300/10 animate-pulse" />
          )}
        </div>
      </div>

      {/* Detailed Info Panel */}
      {showDetails && (
        <div className="absolute top-full left-0 mt-2 bg-white/95 backdrop-blur-sm border rounded-lg p-3 shadow-lg z-10 min-w-52">
          <h4 className="font-semibold text-sm mb-2">Pure Sine Wave Inverter</h4>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Rated Power:</span>
              <span className="font-medium">{specifications.power}W</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Current Output:</span>
              <span className="font-medium">{powerOutput}W</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Load:</span>
              <span className="font-medium">{getLoadPercentage()}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Efficiency:</span>
              <span className={`font-medium ${getEfficiencyColor()}`}>
                {specifications.efficiency}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Input:</span>
              <span className="font-medium">{specifications.voltage}V DC</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Output:</span>
              <span className="font-medium">230V AC</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <span className={`font-medium capitalize ${
                status === 'active' ? 'text-green-600' : 
                status === 'error' ? 'text-red-600' : 'text-gray-600'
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

export default InverterComponent;