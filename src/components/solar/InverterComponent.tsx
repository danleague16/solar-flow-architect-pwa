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
      <div className="relative w-full h-full bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 rounded-xl shadow-2xl border-2 border-gray-600 overflow-hidden">
        
        {/* Metal Case with realistic finish */}
        <div className="absolute inset-1 bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400 rounded-lg shadow-inner">
          
          {/* Brushed metal texture */}
          <div className="absolute inset-0 opacity-30" style={{
            backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 1px, rgba(255,255,255,0.1) 1px, rgba(255,255,255,0.1) 2px)`
          }} />

          {/* Front Panel */}
          <div className="absolute inset-2 bg-gradient-to-b from-gray-800 via-gray-900 to-black rounded border border-gray-600 shadow-lg">
            
            {/* LCD Display */}
            <div className="absolute top-3 left-3 right-3 h-8 bg-black rounded border-2 border-gray-500 shadow-inner overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-green-900 to-green-950">
                {status === 'active' && (
                  <>
                    {/* Display background glow */}
                    <div className="absolute inset-0 bg-green-400/10" />
                    
                    {/* Power output display */}
                    <div className="absolute inset-1 flex items-center justify-center">
                      <span className="text-green-400 text-sm font-mono font-bold tracking-wider drop-shadow-glow">
                        {powerOutput}W
                      </span>
                    </div>
                    
                    {/* Display segments effect */}
                    <div className="absolute top-0 left-0 right-0 h-px bg-green-400/30" />
                    <div className="absolute bottom-0 left-0 right-0 h-px bg-green-400/30" />
                  </>
                )}
                
                {status === 'error' && (
                  <div className="absolute inset-1 flex items-center justify-center">
                    <span className="text-red-400 text-sm font-mono font-bold animate-pulse">
                      ERROR
                    </span>
                  </div>
                )}
              </div>
              
              {/* Screen reflection */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent" />
            </div>

            {/* Brand Logo Area */}
            <div className="absolute top-12 left-3 right-3 h-4 flex items-center justify-center">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 py-1 rounded text-xs font-bold shadow-md">
                PURE SINE WAVE
              </div>
            </div>

            {/* Cooling Vents with realistic 3D effect */}
            <div className="absolute top-18 left-4 right-4 space-y-1">
              {Array.from({ length: 5 }, (_, i) => (
                <div key={i} className="flex gap-1 justify-center">
                  {Array.from({ length: 15 }, (_, j) => (
                    <div 
                      key={j} 
                      className="w-1 h-1 bg-gradient-to-b from-gray-600 to-gray-800 rounded-full shadow-inner"
                      style={{ transform: `translateY(${i % 2 ? '1px' : '0'})` }}
                    />
                  ))}
                </div>
              ))}
            </div>

            {/* Power Rating Badge */}
            <div className="absolute top-3 right-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-2 py-1 rounded text-xs font-bold shadow-md">
              {specifications.power}W
            </div>

            {/* Status LED Panel */}
            <div className="absolute bottom-12 left-3 flex gap-2">
              {[
                { label: 'PWR', active: status === 'active', color: 'green' },
                { label: 'OUT', active: powerOutput > 0, color: 'blue' },
                { label: 'FLT', active: status === 'error', color: 'red' }
              ].map((led) => (
                <div key={led.label} className="flex flex-col items-center gap-1">
                  <div className={`w-2 h-2 rounded-full border border-gray-600 shadow-inner flex items-center justify-center ${
                    led.active 
                      ? `bg-${led.color}-400 shadow-${led.color}-300 shadow-lg animate-pulse` 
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

            {/* Load Bar with 3D effect */}
            <div className="absolute bottom-6 left-3 right-3 h-3 bg-gray-800 rounded-full border border-gray-600 shadow-inner overflow-hidden">
              <div className="absolute inset-0.5 bg-gray-700 rounded-full">
                <div 
                  className="h-full bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 rounded-full shadow-lg transition-all duration-500"
                  style={{ width: `${Math.min(getLoadPercentage(), 100)}%` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/30 rounded-full" />
                </div>
              </div>
              
              {/* Load percentage text */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white text-xs font-bold drop-shadow-sm">
                  {getLoadPercentage()}%
                </span>
              </div>
            </div>

            {/* Efficiency Rating */}
            <div className="absolute bottom-2 right-3 bg-gradient-to-r from-green-600 to-green-700 text-white px-2 py-1 rounded text-xs font-bold shadow-md">
              η {specifications.efficiency}%
            </div>
          </div>

          {/* Terminal Block Housing */}
          <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-gray-600 to-gray-500 border-t border-gray-400">
            
            {/* DC Input Terminals */}
            <div className="absolute bottom-0 left-4 transform translate-y-1">
              <div className="flex gap-2">
                <div className="relative">
                  <div className="w-3 h-3 bg-gradient-to-br from-red-400 to-red-600 rounded border border-red-700 shadow-md" title="DC Positive" />
                  <div className="absolute inset-0.5 bg-red-300 rounded" />
                  <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-xs text-gray-700 font-bold">+</span>
                </div>
                <div className="relative">
                  <div className="w-3 h-3 bg-gradient-to-br from-gray-700 to-black rounded border border-gray-800 shadow-md" title="DC Negative" />
                  <div className="absolute inset-0.5 bg-gray-600 rounded" />
                  <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-xs text-gray-700 font-bold">-</span>
                </div>
              </div>
            </div>
            
            {/* AC Output Terminals */}
            <div className="absolute bottom-0 right-4 transform translate-y-1">
              <div className="flex gap-1">
                <div className="relative">
                  <div className="w-2.5 h-2.5 bg-gradient-to-br from-orange-400 to-orange-600 rounded border border-orange-700 shadow-md" title="AC Live" />
                  <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-xs text-gray-700 font-bold">L</span>
                </div>
                <div className="relative">
                  <div className="w-2.5 h-2.5 bg-gradient-to-br from-blue-400 to-blue-600 rounded border border-blue-700 shadow-md" title="AC Neutral" />
                  <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-xs text-gray-700 font-bold">N</span>
                </div>
                <div className="relative">
                  <div className="w-2.5 h-2.5 bg-gradient-to-br from-green-400 to-green-600 rounded border border-green-700 shadow-md" title="Ground" />
                  <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-xs text-gray-700 font-bold">⏚</span>
                </div>
              </div>
            </div>
          </div>

          {/* Operation Glow Effect */}
          {status === 'active' && powerOutput > 0 && (
            <>
              <div className="absolute inset-0 bg-gradient-radial from-blue-200/20 via-transparent to-transparent animate-pulse" />
              <div className="absolute inset-4 bg-gradient-to-t from-blue-100/10 to-transparent animate-pulse" />
            </>
          )}

          {/* Cooling Fan (when active) */}
          {status === 'active' && powerOutput > (specifications.power * 0.7) && (
            <div className="absolute top-20 right-3 w-6 h-6 border-2 border-gray-600 rounded-full bg-gray-800 flex items-center justify-center">
              <div className="w-4 h-4 border border-gray-500 rounded-full animate-spin">
                <div className="absolute inset-1 border-t border-gray-400 rounded-full" />
                <div className="absolute inset-1 border-r border-gray-400 rounded-full" />
              </div>
            </div>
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