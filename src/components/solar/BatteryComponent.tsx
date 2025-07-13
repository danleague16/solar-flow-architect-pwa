import React from 'react';
import { SolarComponent } from '@/types/solar-components';

interface BatteryProps {
  component: SolarComponent;
  isSelected?: boolean;
  onSelect?: () => void;
  showDetails?: boolean;
  chargeLevel?: number; // 0-100
}

const BatteryComponent: React.FC<BatteryProps> = ({ 
  component, 
  isSelected = false, 
  onSelect,
  showDetails = false,
  chargeLevel = 75
}) => {
  const { specifications, status, position, visualStyle } = component;

  const getStatusColor = () => {
    switch (status) {
      case 'charging': return 'from-green-500 to-green-700';
      case 'discharging': return 'from-orange-500 to-orange-700';
      case 'active': return 'from-blue-600 to-blue-800';
      case 'inactive': return 'from-gray-400 to-gray-600';
      case 'error': return 'from-red-500 to-red-700';
      default: return 'from-blue-600 to-blue-800';
    }
  };

  const getChargeColor = () => {
    if (chargeLevel > 60) return 'bg-green-500';
    if (chargeLevel > 30) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getBatteryType = () => {
    if (specifications.voltage === 12) return 'Lead Acid';
    if (specifications.voltage === 24) return 'AGM';
    if (specifications.voltage === 48) return 'Lithium';
    return 'Battery';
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
      {/* Battery Housing */}
      <div className={`
        relative w-full h-full
        bg-gradient-to-br ${getStatusColor()}
        border-2 border-slate-400
        rounded-lg shadow-lg
        overflow-hidden
      `}>
        {/* Battery Case */}
        <div className="absolute inset-1 bg-gradient-to-br from-slate-200 to-slate-300 rounded-md">
          
          {/* Charge Level Indicator */}
          <div className="absolute inset-2 bg-slate-100 rounded border">
            <div 
              className={`absolute bottom-0 left-0 right-0 ${getChargeColor()} rounded-b transition-all duration-500`}
              style={{ height: `${chargeLevel}%` }}
            />
            
            {/* Charge Level Text */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-bold text-slate-800">{chargeLevel}%</span>
            </div>
          </div>

          {/* Battery Terminals */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1">
            <div className="flex gap-2">
              <div className="w-2 h-2 bg-red-600 rounded border border-red-800" title="Positive Terminal" />
              <div className="w-2 h-2 bg-black rounded border border-gray-700" title="Negative Terminal" />
            </div>
          </div>

          {/* Battery Label */}
          <div className="absolute top-1 left-1 right-1 text-center">
            <div className="bg-white/90 px-1 py-0.5 rounded text-xs font-medium text-slate-900">
              {specifications.capacity}Ah
            </div>
          </div>

          {/* Voltage Rating */}
          <div className="absolute bottom-1 left-1 bg-blue-600 text-white px-1 py-0.5 rounded text-xs font-bold">
            {specifications.voltage}V
          </div>

          {/* Status Animations */}
          {status === 'charging' && (
            <div className="absolute inset-0 bg-green-300/20 animate-pulse" />
          )}
          {status === 'discharging' && (
            <div className="absolute inset-0 bg-orange-300/20 animate-pulse" />
          )}

          {/* Status Indicator */}
          <div className={`
            absolute bottom-1 right-1 w-2 h-2 rounded-full
            ${status === 'charging' ? 'bg-green-400 animate-pulse' : 
              status === 'discharging' ? 'bg-orange-400 animate-pulse' : 
              status === 'error' ? 'bg-red-400' : 'bg-blue-400'}
          `} />

          {/* Battery Type Badge */}
          <div className="absolute right-1 top-1 bg-slate-700 text-white px-1 py-0.5 rounded text-xs">
            {getBatteryType()}
          </div>
        </div>
      </div>

      {/* Detailed Info Panel */}
      {showDetails && (
        <div className="absolute top-full left-0 mt-2 bg-white/95 backdrop-blur-sm border rounded-lg p-3 shadow-lg z-10 min-w-48">
          <h4 className="font-semibold text-sm mb-2">Battery Bank</h4>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Capacity:</span>
              <span className="font-medium">{specifications.capacity}Ah</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Voltage:</span>
              <span className="font-medium">{specifications.voltage}V</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Charge:</span>
              <span className="font-medium">{chargeLevel}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Type:</span>
              <span className="font-medium">{getBatteryType()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <span className={`font-medium capitalize ${
                status === 'charging' ? 'text-green-600' : 
                status === 'discharging' ? 'text-orange-600' :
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

export default BatteryComponent;