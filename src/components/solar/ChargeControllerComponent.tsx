import React from 'react';
import { SolarComponent } from '@/types/solar-components';
import { Badge } from '@/components/ui/badge';

interface ChargeControllerProps {
  component: SolarComponent;
  isSelected?: boolean;
  onSelect?: () => void;
  showDetails?: boolean;
  chargingPower?: number;
}

const ChargeControllerComponent: React.FC<ChargeControllerProps> = ({
  component,
  isSelected = false,
  onSelect,
  showDetails = false,
  chargingPower = 0
}) => {
  const { specifications, status, position, visualStyle, subType } = component;

  const getStatusColor = () => {
    switch (status) {
      case 'charging': return 'from-green-500 to-green-700';
      case 'active': return 'from-blue-600 to-blue-800';
      case 'inactive': return 'from-gray-400 to-gray-600';
      case 'error': return 'from-red-500 to-red-700';
      default: return 'from-purple-600 to-purple-800';
    }
  };

  const getControllerType = () => {
    return subType === 'mppt-controller' ? 'MPPT' : 'PWM';
  };

  const getEfficiencyColor = () => {
    const efficiency = specifications.efficiency || 0;
    if (efficiency > 95) return 'text-green-600';
    if (efficiency > 90) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getChargingPercentage = () => {
    return Math.round((chargingPower / (specifications.power || 1)) * 100);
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
      {/* Controller Housing */}
      <div className={`
        relative w-full h-full
        bg-gradient-to-br ${getStatusColor()}
        border-2 border-slate-400
        rounded-lg shadow-lg
        overflow-hidden
      `}>
        {/* Main Case */}
        <div className="absolute inset-1 bg-gradient-to-br from-slate-100 to-slate-200 rounded">
          
          {/* Digital Display */}
          <div className="absolute top-2 left-2 right-2 h-8 bg-black rounded border border-slate-300">
            {status === 'active' || status === 'charging' ? (
              <div className="absolute inset-0.5 bg-blue-900 rounded flex items-center justify-between px-2">
                <span className="text-green-400 text-xs font-mono">
                  {chargingPower}W
                </span>
                <span className="text-yellow-400 text-xs font-mono">
                  {specifications.voltage}V
                </span>
                <span className="text-cyan-400 text-xs font-mono">
                  {(chargingPower / (specifications.voltage || 12)).toFixed(1)}A
                </span>
              </div>
            ) : (
              <div className="absolute inset-0.5 bg-gray-800 rounded flex items-center justify-center">
                <span className="text-gray-500 text-xs">OFF</span>
              </div>
            )}
          </div>

          {/* Controller Type Badge */}
          <div className="absolute top-2 right-2 bg-purple-600 text-white px-1.5 py-0.5 rounded text-xs font-bold">
            {getControllerType()}
          </div>

          {/* Heat Sink Fins */}
          <div className="absolute top-12 left-1 right-1 space-y-0.5">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="h-1 bg-gradient-to-r from-slate-300 to-slate-400 rounded-full" />
            ))}
          </div>

          {/* Status LEDs */}
          <div className="absolute bottom-8 left-2 flex gap-1">
            <div className={`w-1.5 h-1.5 rounded-full ${
              status === 'active' || status === 'charging' ? 'bg-green-400' : 'bg-gray-400'
            }`} title="Power" />
            <div className={`w-1.5 h-1.5 rounded-full ${
              status === 'charging' ? 'bg-blue-400 animate-pulse' : 'bg-gray-400'
            }`} title="Charging" />
            <div className={`w-1.5 h-1.5 rounded-full ${
              chargingPower > (specifications.power || 0) * 0.8 ? 'bg-yellow-400' : 'bg-gray-400'
            }`} title="Load" />
            <div className={`w-1.5 h-1.5 rounded-full ${
              status === 'error' ? 'bg-red-400' : 'bg-gray-400'
            }`} title="Fault" />
          </div>

          {/* Power Rating */}
          <div className="absolute top-12 right-2 bg-white/90 px-1 py-0.5 rounded text-xs font-medium">
            {specifications.current}A
          </div>

          {/* Charging Progress Bar */}
          <div className="absolute bottom-4 left-2 right-2 h-1.5 bg-slate-300 rounded">
            <div 
              className="h-full bg-green-500 rounded transition-all duration-300"
              style={{ width: `${Math.min(getChargingPercentage(), 100)}%` }}
            />
          </div>

          {/* Terminal Connections */}
          <div className="absolute bottom-0 left-1 transform translate-y-1">
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 bg-red-500 rounded" title="PV+" />
              <div className="w-1.5 h-1.5 bg-black rounded" title="PV-" />
            </div>
          </div>
          
          <div className="absolute bottom-0 right-1 transform translate-y-1">
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 bg-red-600 rounded" title="BAT+" />
              <div className="w-1.5 h-1.5 bg-black rounded" title="BAT-" />
            </div>
          </div>

          {/* MPPT Tracking Animation */}
          {subType === 'mppt-controller' && status === 'charging' && (
            <div className="absolute inset-0 bg-blue-300/10 animate-pulse" />
          )}

          {/* Efficiency Rating */}
          <div className="absolute bottom-8 right-2 bg-white/90 px-1 py-0.5 rounded text-xs">
            <span className={getEfficiencyColor()}>
              η {specifications.efficiency}%
            </span>
          </div>
        </div>
      </div>

      {/* Detailed Info Panel */}
      {showDetails && (
        <div className="absolute top-full left-0 mt-2 bg-white/95 backdrop-blur-sm border rounded-lg p-3 shadow-lg z-10 min-w-56">
          <div className="flex items-center gap-2 mb-2">
            <h4 className="font-semibold text-sm">{getControllerType()} Charge Controller</h4>
            <Badge variant="outline" className="text-xs">
              {subType?.replace('-', ' ')}
            </Badge>
          </div>
          
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Type:</span>
              <span className="font-medium">{getControllerType()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Max Current:</span>
              <span className="font-medium">{specifications.current}A</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">System Voltage:</span>
              <span className="font-medium">{specifications.voltage}V</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Charging Power:</span>
              <span className="font-medium">{chargingPower}W</span>
            </div>
            {specifications.mpptVoltageRange && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">MPPT Range:</span>
                <span className="font-medium">
                  {specifications.mpptVoltageRange.min}-{specifications.mpptVoltageRange.max}V
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Efficiency:</span>
              <span className={`font-medium ${getEfficiencyColor()}`}>
                {specifications.efficiency}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Load:</span>
              <span className="font-medium">{getChargingPercentage()}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <span className={`font-medium capitalize ${
                status === 'charging' ? 'text-green-600' : 
                status === 'active' ? 'text-blue-600' :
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

export default ChargeControllerComponent;