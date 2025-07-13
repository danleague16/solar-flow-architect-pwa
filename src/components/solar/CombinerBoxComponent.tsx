import React from 'react';
import { SolarComponent } from '@/types/solar-components';
import { Card } from '@/components/ui/card';
import { Zap, Settings } from 'lucide-react';

interface CombinerBoxProps {
  component: SolarComponent;
  isSelected?: boolean;
  onSelect?: () => void;
  showDetails?: boolean;
  onDoubleClick?: () => void;
}

const CombinerBoxComponent: React.FC<CombinerBoxProps> = ({
  component,
  isSelected = false,
  onSelect,
  showDetails = false,
  onDoubleClick
}) => {
  const { specifications, status, position, visualStyle } = component;

  const getStatusColor = () => {
    switch (status) {
      case 'active':
        return 'from-blue-500 via-blue-600 to-blue-700';
      case 'error':
        return 'from-red-500 via-red-600 to-red-700';
      case 'inactive':
        return 'from-gray-400 via-gray-500 to-gray-600';
      default:
        return 'from-gray-600 via-gray-700 to-gray-800';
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
      {/* Professional Combiner Box Housing */}
      <div className="relative w-full h-full bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 rounded-xl shadow-2xl border-2 border-gray-600 overflow-hidden">
        
        {/* Stainless Steel Enclosure */}
        <div className="absolute inset-1 bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400 rounded-lg shadow-inner">
          
          {/* Brushed stainless steel texture */}
          <div className="absolute inset-0 opacity-30" style={{
            backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 1px, rgba(255,255,255,0.1) 1px, rgba(255,255,255,0.1) 2px)`
          }} />
          
          {/* Front Access Panel */}
          <div className="absolute inset-2 bg-gradient-to-b from-gray-800 via-gray-900 to-black rounded border border-gray-600 shadow-lg">
            
            {/* Label Plate */}
            <div className="absolute top-2 left-2 right-2 h-6 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded border border-yellow-600 flex items-center justify-center">
              <div className="text-black text-xs font-bold">COMBINER BOX</div>
            </div>

            {/* Breaker Switches */}
            <div className="absolute top-10 left-2 right-2 bottom-12 grid grid-cols-2 gap-1 p-1">
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} className="relative">
                  {/* Breaker Housing */}
                  <div className="w-full h-6 bg-gradient-to-b from-gray-700 to-gray-900 rounded border border-gray-600 shadow-inner">
                    {/* Breaker Switch */}
                    <div className={`absolute top-1 left-1/2 transform -translate-x-1/2 w-3 h-4 rounded-sm border ${
                      status === 'active' 
                        ? 'bg-green-500 border-green-700' 
                        : 'bg-red-500 border-red-700'
                    }`} />
                    {/* Breaker Label */}
                    <div className="absolute bottom-0 left-0 right-0 text-center">
                      <div className="text-white text-[8px]">{specifications.current || 20}A</div>
                    </div>
                  </div>
                  {/* Terminal Blocks */}
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
                    <div className="w-2 h-2 bg-red-600 rounded border border-red-800" title="Positive" />
                    <div className="w-2 h-2 bg-black rounded border border-gray-700" title="Negative" />
                  </div>
                </div>
              ))}
            </div>

            {/* Main Output Terminals */}
            <div className="absolute bottom-2 left-2 right-2 h-8 bg-gradient-to-b from-gray-800 to-black rounded border border-gray-600 flex items-center justify-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-600 rounded border-2 border-red-800 shadow-md" title="DC+ Output" />
                <div className="text-white text-xs font-mono">+</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-black rounded border-2 border-gray-700 shadow-md" title="DC- Output" />
                <div className="text-white text-xs font-mono">-</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-600 rounded border-2 border-green-800 shadow-md" title="Ground" />
                <div className="text-white text-xs font-mono">⏚</div>
              </div>
            </div>

            {/* Status LED */}
            <div className="absolute top-2 right-2 w-3 h-3 bg-gray-800 rounded-full border border-gray-600 shadow-inner flex items-center justify-center">
              <div className={`w-2 h-2 rounded-full ${
                status === 'active' ? 'bg-green-400 animate-pulse' : 
                status === 'error' ? 'bg-red-400 animate-pulse' : 'bg-gray-500'
              }`} />
            </div>

            {/* Fuse Indicators */}
            <div className="absolute left-1 top-10 bottom-12 w-1 flex flex-col justify-around">
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} className={`w-full h-2 rounded-full ${
                  status === 'active' ? 'bg-green-400' : 'bg-gray-500'
                }`} />
              ))}
            </div>

            {/* Surge Protection Indicator */}
            <div className="absolute right-1 top-10 bottom-12 w-1 flex flex-col justify-center">
              <div className={`w-full h-6 rounded-full ${
                status === 'active' ? 'bg-blue-400' : 'bg-gray-500'
              }`} title="Surge Protection" />
            </div>

            {/* Ventilation Slots */}
            <div className="absolute bottom-10 left-1 right-1 h-1 flex gap-1">
              {Array.from({ length: 8 }, (_, i) => (
                <div key={i} className="flex-1 h-full bg-gray-600 rounded-full opacity-60" />
              ))}
            </div>

          </div>

          {/* Box Shadow/Depth Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/20 rounded-lg pointer-events-none" />
          
          {/* Side Mounting Tabs */}
          <div className="absolute -left-1 top-1/4 w-2 h-8 bg-gray-400 rounded-r border border-gray-500" />
          <div className="absolute -right-1 top-1/4 w-2 h-8 bg-gray-400 rounded-l border border-gray-500" />
          <div className="absolute -left-1 bottom-1/4 w-2 h-8 bg-gray-400 rounded-r border border-gray-500" />
          <div className="absolute -right-1 bottom-1/4 w-2 h-8 bg-gray-400 rounded-l border border-gray-500" />

        </div>
      </div>

      {/* Detailed Info Panel */}
      {showDetails && (
        <div className="absolute top-full left-0 mt-2 bg-white/95 backdrop-blur-sm border rounded-lg p-3 shadow-lg z-10 min-w-48">
          <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
            <Settings className="h-4 w-4" />
            DC Combiner Box
          </h4>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Input Strings:</span>
              <span className="font-medium">6</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Max Current:</span>
              <span className="font-medium">{specifications.current || 20}A</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Max Voltage:</span>
              <span className="font-medium">{specifications.maxVoltage || 1000}V</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">IP Rating:</span>
              <span className="font-medium">{specifications.ipRating || 'IP65'}</span>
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

export default CombinerBoxComponent;