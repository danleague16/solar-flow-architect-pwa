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
      {/* MPPT Charge Controller Housing */}
      <div className="relative w-full h-full bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 rounded-xl shadow-2xl border-2 border-gray-600 overflow-hidden">
        
        {/* Aluminum Case */}
        <div className="absolute inset-1 bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400 rounded-lg shadow-inner">
          
          {/* Brushed aluminum texture */}
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)`
          }} />

          {/* Front Panel */}
          <div className="absolute inset-2 bg-gradient-to-b from-gray-800 via-gray-900 to-black rounded border border-gray-600 shadow-lg">
            
            {/* LCD Display with realistic design */}
            <div className="absolute top-3 left-3 right-3 h-10 bg-black rounded border-2 border-gray-500 shadow-inner overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-blue-900 to-blue-950">
                {(status === 'active' || status === 'charging') && (
                  <>
                    {/* Display backlight */}
                    <div className="absolute inset-0 bg-blue-400/10" />
                    
                    {/* Multi-line display */}
                    <div className="absolute inset-1 flex flex-col justify-center gap-px">
                      <div className="flex justify-between items-center">
                        <span className="text-blue-400 text-xs font-mono font-bold">
                          {getControllerType()}
                        </span>
                        <span className="text-green-400 text-xs font-mono">
                          {chargingPower}W
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-yellow-400 text-xs font-mono">
                          {specifications.voltage}V
                        </span>
                        <span className="text-cyan-400 text-xs font-mono">
                          {(chargingPower / (specifications.voltage || 12)).toFixed(1)}A
                        </span>
                      </div>
                    </div>
                    
                    {/* Display segments */}
                    <div className="absolute top-0 left-0 right-0 h-px bg-blue-400/30" />
                    <div className="absolute bottom-0 left-0 right-0 h-px bg-blue-400/30" />
                  </>
                )}
                
                {status === 'inactive' && (
                  <div className="absolute inset-1 flex items-center justify-center">
                    <span className="text-gray-600 text-xs font-mono">
                      STANDBY
                    </span>
                  </div>
                )}
                
                {status === 'error' && (
                  <div className="absolute inset-1 flex items-center justify-center">
                    <span className="text-red-400 text-xs font-mono font-bold animate-pulse">
                      FAULT
                    </span>
                  </div>
                )}
              </div>
              
              {/* Screen reflection */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent" />
            </div>

            {/* Brand Badge */}
            <div className="absolute top-14 left-3 right-3 h-4 flex items-center justify-center">
              <div className="bg-gradient-to-r from-green-600 to-green-700 text-white px-3 py-1 rounded text-xs font-bold shadow-md">
                MAXIMUM POWER POINT TRACKING
              </div>
            </div>

            {/* Solar Input Status Panel */}
            <div className="absolute top-20 left-3 flex flex-col items-center gap-1">
              <div className={`w-3 h-3 rounded-full border-2 border-gray-600 shadow-inner flex items-center justify-center ${
                chargingPower > 0 ? 'bg-yellow-400 shadow-yellow-300 shadow-lg animate-pulse' : 'bg-gray-700'
              }`}>
                {chargingPower > 0 && (
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-200" />
                )}
              </div>
              <span className="text-xs text-gray-300 font-mono">PV</span>
              <span className="text-xs text-blue-400 font-mono">{chargingPower.toFixed(0)}W</span>
            </div>

            {/* Battery Output Status Panel */}
            <div className="absolute top-20 right-3 flex flex-col items-center gap-1">
              <div className={`w-3 h-3 rounded-full border-2 border-gray-600 shadow-inner flex items-center justify-center ${
                status === 'charging' ? 'bg-green-400 shadow-green-300 shadow-lg animate-pulse' : 'bg-gray-700'
              }`}>
                {status === 'charging' && (
                  <div className="w-1.5 h-1.5 rounded-full bg-green-200" />
                )}
              </div>
              <span className="text-xs text-gray-300 font-mono">BAT</span>
              <span className="text-xs text-green-400 font-mono">{(chargingPower / (specifications.voltage || 12)).toFixed(1)}A</span>
            </div>

            {/* Charging Mode Display */}
            <div className="absolute bottom-8 left-3 right-3 text-center">
              <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-3 py-1 rounded text-xs font-bold shadow-md">
                {status === 'charging' ? 'BULK' : status === 'active' ? 'FLOAT' : 'STANDBY'}
              </div>
            </div>

            {/* Power Rating Badge */}
            <div className="absolute top-3 right-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-2 py-1 rounded text-xs font-bold shadow-md">
              {specifications.current}A
            </div>

            {/* Efficiency Rating */}
            <div className="absolute bottom-2 right-3 bg-gradient-to-r from-green-600 to-green-700 text-white px-2 py-1 rounded text-xs font-bold shadow-md">
              η{specifications.efficiency}%
            </div>

            {/* Heat Sink Fins */}
            <div className="absolute bottom-12 left-4 right-4 flex justify-center gap-px">
              {Array.from({ length: 8 }, (_, i) => (
                <div key={i} className="w-1 h-4 bg-gradient-to-t from-gray-600 to-gray-500 shadow-inner" />
              ))}
            </div>

            {/* Status LED Panel */}
            <div className="absolute bottom-16 left-3 flex gap-2">
              {[
                { label: 'PWR', active: status === 'active' || status === 'charging', color: 'green' },
                { label: 'CHG', active: status === 'charging', color: 'blue' },
                { label: 'LOAD', active: chargingPower > (specifications.power || 0) * 0.8, color: 'yellow' },
                { label: 'FLT', active: status === 'error', color: 'red' }
              ].map((led) => (
                <div key={led.label} className="flex flex-col items-center gap-1">
                  <div className={`w-2 h-2 rounded-full border border-gray-600 shadow-inner flex items-center justify-center ${
                    led.active 
                      ? `bg-${led.color}-400 shadow-${led.color}-300 shadow-lg ${led.active && led.label === 'CHG' ? 'animate-pulse' : ''}` 
                      : 'bg-gray-700'
                  }`}>
                    {led.active && (
                      <div className={`w-1 h-1 rounded-full bg-${led.color}-200`} />
                    )}
                  </div>
                  <span className="text-xs text-gray-300 font-mono">{led.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Terminal Block */}
          <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-gray-600 to-gray-500 border-t border-gray-400">
            
            {/* PV Input Terminals */}
            <div className="absolute bottom-0 left-4 transform translate-y-1">
              <div className="flex gap-2">
                <div className="relative">
                  <div className="w-3 h-3 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded border border-yellow-700 shadow-md" title="PV Positive" />
                  <div className="absolute inset-0.5 bg-yellow-300 rounded" />
                  <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-xs text-gray-700 font-bold">☀+</span>
                </div>
                <div className="relative">
                  <div className="w-3 h-3 bg-gradient-to-br from-gray-700 to-black rounded border border-gray-800 shadow-md" title="PV Negative" />
                  <div className="absolute inset-0.5 bg-gray-600 rounded" />
                  <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-xs text-gray-700 font-bold">☀-</span>
                </div>
              </div>
            </div>
            
            {/* Battery Output Terminals */}
            <div className="absolute bottom-0 right-4 transform translate-y-1">
              <div className="flex gap-2">
                <div className="relative">
                  <div className="w-3 h-3 bg-gradient-to-br from-red-400 to-red-600 rounded border border-red-700 shadow-md" title="Battery Positive" />
                  <div className="absolute inset-0.5 bg-red-300 rounded" />
                  <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-xs text-gray-700 font-bold">🔋+</span>
                </div>
                <div className="relative">
                  <div className="w-3 h-3 bg-gradient-to-br from-gray-700 to-black rounded border border-gray-800 shadow-md" title="Battery Negative" />
                  <div className="absolute inset-0.5 bg-gray-600 rounded" />
                  <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-xs text-gray-700 font-bold">🔋-</span>
                </div>
              </div>
            </div>
          </div>

          {/* Charging Animation Effect */}
          {status === 'charging' && (
            <>
              <div className="absolute inset-0 bg-gradient-radial from-green-200/20 via-transparent to-transparent animate-pulse" />
              {/* Power flow indication */}
              <div className="absolute top-1/2 left-1/4 right-1/4 h-px bg-gradient-to-r from-yellow-400 via-green-400 to-red-400 animate-pulse" />
            </>
          )}

          {/* Temperature indicator (if hot) */}
          {status === 'active' && chargingPower > (specifications.current * 15) && (
            <div className="absolute top-18 right-3 w-2 h-2 bg-orange-400 rounded-full animate-pulse" title="High temperature" />
          )}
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