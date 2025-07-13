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
      <div className="relative w-full h-full bg-gradient-to-br from-gray-700 via-gray-600 to-gray-800 rounded-xl shadow-2xl border-2 border-gray-500 overflow-hidden">
        
        {/* Battery Case with realistic texture */}
        <div className="absolute inset-1 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 rounded-lg border border-gray-400 shadow-inner">
          
          {/* Battery Housing Texture */}
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 3px, rgba(0,0,0,0.1) 3px, rgba(0,0,0,0.1) 6px)`
          }} />

          {/* Main Label Panel */}
          <div className="absolute inset-2 bg-gradient-to-b from-white via-gray-50 to-gray-100 rounded border shadow-inner">
            
            {/* Charge Level Visual Indicator */}
            <div className="absolute top-6 left-2 right-2 h-8 bg-black rounded border-2 border-gray-400 shadow-inner overflow-hidden">
              <div 
                className={`absolute bottom-0 left-0 right-0 ${getChargeColor()} transition-all duration-1000 rounded-b`}
                style={{ height: `${chargeLevel}%` }}
              >
                {/* Charge level animation */}
                <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/20" />
                {status === 'charging' && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
                )}
              </div>
              
              {/* Digital Display Effect */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-mono text-sm font-bold drop-shadow-lg">
                  {chargeLevel}%
                </span>
              </div>
              
              {/* Screen reflection */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent" />
            </div>

            {/* Capacity Rating */}
            <div className="absolute top-1 left-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-2 py-1 rounded text-xs font-bold shadow-md">
              {specifications.capacity}Ah
            </div>

            {/* Voltage Badge */}
            <div className="absolute top-1 right-2 bg-gradient-to-r from-red-600 to-red-700 text-white px-2 py-1 rounded text-xs font-bold shadow-md">
              {specifications.voltage}V
            </div>

            {/* Battery Chemistry Type */}
            <div className="absolute bottom-6 left-2 right-2 text-center">
              <div className="bg-gradient-to-r from-gray-700 to-gray-800 text-white px-2 py-1 rounded text-xs font-semibold shadow-md">
                {getBatteryType()}
              </div>
            </div>

            {/* Warning Labels */}
            <div className="absolute bottom-1 left-2 bg-yellow-400 text-black px-1 py-0.5 rounded text-xs font-bold">
              ⚠
            </div>

            {/* Recycling Symbol */}
            <div className="absolute bottom-1 right-2 bg-green-600 text-white px-1 py-0.5 rounded text-xs font-bold">
              ♻
            </div>
          </div>

          {/* Realistic Battery Terminals */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2">
            <div className="flex gap-3">
              {/* Positive Terminal */}
              <div className="relative">
                <div className="w-4 h-4 bg-gradient-to-br from-red-400 to-red-600 rounded-full border-2 border-red-800 shadow-lg" title="Positive Terminal">
                  <div className="absolute inset-1 bg-gradient-to-br from-red-300 to-red-500 rounded-full" />
                  <div className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold">+</div>
                </div>
                <div className="absolute top-full left-1/2 w-1 h-3 bg-red-600 transform -translate-x-1/2 rounded-b" />
              </div>
              
              {/* Negative Terminal */}
              <div className="relative">
                <div className="w-4 h-4 bg-gradient-to-br from-gray-600 to-black rounded-full border-2 border-gray-800 shadow-lg" title="Negative Terminal">
                  <div className="absolute inset-1 bg-gradient-to-br from-gray-500 to-gray-800 rounded-full" />
                  <div className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold">-</div>
                </div>
                <div className="absolute top-full left-1/2 w-1 h-3 bg-gray-700 transform -translate-x-1/2 rounded-b" />
              </div>
            </div>
          </div>

          {/* Charging Animation */}
          {status === 'charging' && (
            <>
              <div className="absolute inset-0 bg-gradient-radial from-green-200/30 via-transparent to-transparent animate-pulse" />
              {/* Lightning bolt effect */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-yellow-400 text-lg animate-pulse">⚡</div>
            </>
          )}

          {/* Discharging Animation */}
          {status === 'discharging' && (
            <div className="absolute inset-0 bg-gradient-radial from-orange-200/30 via-transparent to-transparent animate-pulse" />
          )}

          {/* Status LED */}
          <div className="absolute bottom-16 right-2 w-3 h-3 bg-black rounded-full border border-gray-500 shadow-inner flex items-center justify-center">
            <div className={`w-2 h-2 rounded-full shadow-lg ${
              status === 'charging' ? 'bg-green-400 shadow-green-300 animate-pulse' : 
              status === 'discharging' ? 'bg-orange-400 shadow-orange-300 animate-pulse' : 
              status === 'error' ? 'bg-red-400 shadow-red-300' : 'bg-blue-400 shadow-blue-300'
            }`} />
          </div>

          {/* Ventilation Caps (for flooded batteries) */}
          {getBatteryType() === 'Lead Acid' && (
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 flex gap-1">
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} className="w-1.5 h-1.5 bg-gray-700 rounded-full border border-gray-500" />
              ))}
            </div>
          )}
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