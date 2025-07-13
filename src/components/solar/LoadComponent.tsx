import React from 'react';
import { SolarComponent } from '@/types/solar-components';
import { Card } from '@/components/ui/card';
import { Zap, Power } from 'lucide-react';

interface LoadComponentProps {
  component: SolarComponent;
  isSelected?: boolean;
  onSelect?: () => void;
  showDetails?: boolean;
  onDoubleClick?: () => void;
  powerConsumption?: number;
}

const LoadComponent: React.FC<LoadComponentProps> = ({
  component,
  isSelected = false,
  onSelect,
  showDetails = false,
  onDoubleClick,
  powerConsumption = 0
}) => {
  const { specifications, status, position, visualStyle } = component;
  const isACLoad = component.subType === 'ac-load';

  const getLoadIcon = () => {
    const loadType = component.subType || 'dc-load';
    switch (loadType) {
      case 'ac-load':
        return '🏠'; // House for AC appliances
      case 'dc-load':
        return '💡'; // Light bulb for DC devices
      case 'resistive-load':
        return '🔥'; // Fire for heating elements
      case 'motor-load':
        return '⚡'; // Lightning for motors
      default:
        return '🔌';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'active':
        return 'from-blue-400 via-blue-500 to-blue-600';
      case 'consuming':
        return 'from-green-400 via-green-500 to-green-600';
      case 'overload':
        return 'from-red-500 via-red-600 to-red-700';
      case 'inactive':
        return 'from-gray-400 via-gray-500 to-gray-600';
      default:
        return 'from-gray-500 via-gray-600 to-gray-700';
    }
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
      onDoubleClick={onDoubleClick}
    >
      {/* Realistic 3D Load Device Housing */}
      <div className="relative w-full h-full bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 rounded-xl shadow-2xl border-2 border-gray-600 overflow-hidden">
        
        {/* Metal Case with brushed aluminum finish */}
        <div className="absolute inset-1 bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400 rounded-lg shadow-inner">
          
          {/* Brushed metal texture overlay */}
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 1px, rgba(255,255,255,0.1) 1px, rgba(255,255,255,0.1) 2px)`
          }} />
          
          {/* Front Panel */}
          <div className="absolute inset-2 bg-gradient-to-b from-gray-800 via-gray-900 to-black rounded border border-gray-600 shadow-lg">
            
            {/* LCD Display Screen */}
            <div className="absolute top-2 left-2 right-2 h-8 bg-black rounded border-2 border-gray-500 shadow-inner overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-green-900 to-green-950">
                {powerConsumption > 0 && (
                  <>
                    <div className="absolute inset-0 bg-green-400/10" />
                    <div className="absolute inset-1 flex items-center justify-center">
                      <span className="text-green-400 text-sm font-mono font-bold tracking-wider drop-shadow-glow">
                        {getLoadIcon()} {powerConsumption}W
                      </span>
                    </div>
                    <div className="absolute top-0 left-0 right-0 h-px bg-green-400/30" />
                    <div className="absolute bottom-0 left-0 right-0 h-px bg-green-400/30" />
                  </>
                )}
                {powerConsumption === 0 && (
                  <div className="absolute inset-1 flex items-center justify-center">
                    <span className="text-gray-600 text-sm font-mono font-bold">
                      {getLoadIcon()} STANDBY
                    </span>
                  </div>
                )}
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent" />
            </div>

            {/* Power Button */}
            <div className="absolute top-2 right-2 w-6 h-6 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full border border-gray-500 shadow-inner flex items-center justify-center">
              <div className={`w-3 h-3 rounded-full ${
                powerConsumption > 0 
                  ? 'bg-green-400 shadow-green-300 animate-pulse' 
                  : 'bg-gray-600'
              }`} />
            </div>

            {/* Device Type Label */}
            <div className="absolute bottom-8 left-2 right-2 text-center">
              <div className="bg-black/70 text-white px-2 py-1 rounded text-xs font-bold">
                {component.subType || 'DC Load'}
              </div>
            </div>

            {/* Power Rating */}
            <div className="absolute top-12 left-2 bg-blue-600 text-white px-2 py-1 rounded text-xs font-semibold">
              {specifications.power}W
            </div>

            {/* Voltage Rating */}
            <div className="absolute top-12 right-2 bg-yellow-600 text-white px-1 py-1 rounded text-xs">
              {specifications.voltage}V
            </div>

            {/* Connection Terminals */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-2">
              {isACLoad ? (
                // AC Connections
                <>
                  <div className="w-3 h-3 bg-red-600 rounded border-2 border-red-800 shadow-md" title="AC Line" />
                  <div className="w-3 h-3 bg-blue-600 rounded border-2 border-blue-800 shadow-md" title="AC Neutral" />
                  <div className="w-3 h-3 bg-green-600 rounded border-2 border-green-800 shadow-md" title="Ground" />
                </>
              ) : (
                // DC Connections
                <>
                  <div className="w-3 h-3 bg-red-600 rounded border-2 border-red-800 shadow-md" title="DC Positive" />
                  <div className="w-3 h-3 bg-black rounded border-2 border-gray-700 shadow-md" title="DC Negative" />
                </>
              )}
            </div>

            {/* Ventilation Grilles */}
            <div className="absolute left-2 top-20 bottom-12 w-1 space-y-1">
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} className="w-full h-1 bg-gray-600 rounded-full opacity-60" />
              ))}
            </div>

            {/* Heat Sink Fins */}
            <div className="absolute right-2 top-20 bottom-12 w-2 space-y-0.5">
              {Array.from({ length: 8 }, (_, i) => (
                <div key={i} className="w-full h-1 bg-gradient-to-r from-gray-600 to-gray-400 rounded-sm" />
              ))}
            </div>

            {/* Load Activity Animation */}
            {powerConsumption > 0 && (
              <div className="absolute inset-0 bg-gradient-radial from-blue-200/20 via-transparent to-transparent animate-pulse" />
            )}

            {/* Brand/Model Label */}
            <div className="absolute bottom-2 left-2 bg-gray-800 text-white px-1 py-0.5 rounded text-[10px]">
              {component.manufacturer || 'LOAD'}
            </div>

            {/* Efficiency Indicator */}
            <div className="absolute top-20 right-8 w-1 h-8 bg-gray-700 rounded-full overflow-hidden">
              <div 
                className={`w-full bg-gradient-to-t transition-all duration-500 ${
                  powerConsumption > 0 
                    ? 'from-green-400 to-green-600' 
                    : 'from-gray-500 to-gray-600'
                }`}
                style={{ height: `${Math.min(100, (powerConsumption / (specifications.power || 100)) * 100)}%` }}
              />
            </div>

            {/* Status LED Indicators */}
            <div className="absolute top-16 left-2 flex gap-1">
              <div className={`w-1.5 h-1.5 rounded-full ${
                status === 'active' ? 'bg-blue-400 animate-pulse' : 'bg-gray-600'
              }`} title="Power" />
              <div className={`w-1.5 h-1.5 rounded-full ${
                powerConsumption > 0 ? 'bg-green-400' : 'bg-gray-600'
              }`} title="Load" />
              <div className={`w-1.5 h-1.5 rounded-full ${
                status === 'overload' ? 'bg-red-400 animate-pulse' : 'bg-gray-600'
              }`} title="Fault" />
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Info Panel */}
      {showDetails && (
        <div className="absolute top-full left-0 mt-2 bg-white/95 backdrop-blur-sm border rounded-lg p-3 shadow-lg z-10 min-w-48">
          <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
            <Power className="h-4 w-4" />
            {component.subType || 'Load Device'}
          </h4>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Power Rating:</span>
              <span className="font-medium">{specifications.power}W</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Voltage:</span>
              <span className="font-medium">{specifications.voltage}V</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Current Draw:</span>
              <span className="font-medium">{specifications.current}A</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Current Usage:</span>
              <span className="font-medium">{powerConsumption}W</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <span className={`font-medium capitalize ${
                status === 'consuming' ? 'text-green-600' : 
                status === 'overload' ? 'text-red-600' : 'text-blue-600'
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

export default LoadComponent;