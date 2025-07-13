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
      <div key={rowIndex} className="flex gap-px">
        {Array.from({ length: cellsPerRow }, (_, cellIndex) => (
          <div
            key={cellIndex}
            className={`relative w-3 h-3 ${
              status === 'generating' 
                ? 'bg-gradient-to-br from-blue-600 via-blue-500 to-blue-700' 
                : 'bg-gradient-to-br from-slate-700 via-slate-600 to-slate-800'
            } border border-slate-300/30 shadow-inner`}
            style={{
              background: status === 'generating' 
                ? `linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #1d4ed8 100%)` 
                : `linear-gradient(135deg, #374151 0%, #4b5563 50%, #1f2937 100%)`
            }}
          >
            {/* Cell bus bar */}
            <div className="absolute inset-x-0 top-1/2 h-px bg-silver/40 transform -translate-y-1/2" />
            {/* Cell reflection */}
            <div className="absolute inset-1 bg-gradient-to-br from-white/10 to-transparent rounded-sm" />
          </div>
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
      <div className="relative w-full h-full bg-gradient-to-br from-gray-300 via-gray-200 to-gray-400 rounded-lg shadow-2xl border-2 border-gray-300 overflow-hidden">
        {/* Tempered Glass Surface */}
        <div className="absolute inset-1 bg-gradient-to-br from-slate-100/20 to-slate-200/40 rounded-md backdrop-blur-sm">
          
          {/* Anti-reflective coating effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-100/30 via-transparent to-purple-100/20 rounded-md" />
          
          {/* Solar Cells Grid with realistic spacing */}
          <div className="absolute inset-3 flex flex-col gap-1 p-1">
            {getPanelGrid()}
          </div>

          {/* Aluminum Frame Edges */}
          <div className="absolute inset-0 rounded-md">
            {/* Top edge */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-b from-gray-200 to-gray-300 border-b border-gray-400" />
            {/* Bottom edge */}
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-t from-gray-200 to-gray-300 border-t border-gray-400" />
            {/* Left edge */}
            <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-r from-gray-200 to-gray-300 border-r border-gray-400" />
            {/* Right edge */}
            <div className="absolute right-0 top-0 bottom-0 w-2 bg-gradient-to-l from-gray-200 to-gray-300 border-l border-gray-400" />
          </div>

          {/* Junction Box - More realistic */}
          <div className="absolute bottom-2 right-2 w-6 h-4 bg-gradient-to-b from-gray-700 to-gray-900 rounded border border-gray-500 shadow-md">
            <div className="absolute inset-0.5 bg-gray-800 rounded-sm">
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-2 h-1 bg-gray-600 rounded-t" />
            </div>
          </div>

          {/* Bypass Diodes indicator */}
          <div className="absolute bottom-2 left-2 flex gap-1">
            {Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="w-1 h-1 bg-red-400 rounded-full shadow-sm" />
            ))}
          </div>

          {/* Connection Cables */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2">
            <div className="flex gap-2">
              {/* Positive cable */}
              <div className="relative">
                <div className="w-3 h-3 bg-red-600 rounded-full border-2 border-red-800 shadow-md" title="MC4 Positive" />
                <div className="absolute top-full left-1/2 w-0.5 h-4 bg-red-500 transform -translate-x-1/2" />
              </div>
              {/* Negative cable */}
              <div className="relative">
                <div className="w-3 h-3 bg-black rounded-full border-2 border-gray-700 shadow-md" title="MC4 Negative" />
                <div className="absolute top-full left-1/2 w-0.5 h-4 bg-black transform -translate-x-1/2" />
              </div>
            </div>
          </div>

          {/* Power Generation Light Effect */}
          {status === 'generating' && (
            <>
              <div className="absolute inset-0 bg-gradient-radial from-yellow-200/20 via-transparent to-transparent animate-pulse" />
              <div className="absolute inset-2 bg-gradient-to-br from-yellow-100/10 to-blue-100/10 animate-pulse" />
            </>
          )}

          {/* Brand Label */}
          <div className="absolute top-2 left-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-2 py-1 rounded text-xs font-bold shadow-md">
            {specifications.power}W
          </div>

          {/* Efficiency Rating */}
          <div className="absolute top-2 right-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-1 py-0.5 rounded text-xs font-medium">
            {specifications.efficiency}%
          </div>

          {/* Status LED with realistic housing */}
          <div className="absolute bottom-8 right-2 w-3 h-3 bg-gray-800 rounded-full border border-gray-600 shadow-inner flex items-center justify-center">
            <div className={`w-2 h-2 rounded-full shadow-lg ${
              status === 'generating' ? 'bg-green-400 shadow-green-300 animate-pulse' : 
              status === 'active' ? 'bg-blue-400 shadow-blue-300' : 
              status === 'error' ? 'bg-red-400 shadow-red-300' : 'bg-gray-500'
            }`} />
          </div>

          {/* Panel texture overlay */}
          <div className="absolute inset-0 opacity-30" style={{
            backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(255,255,255,0.05) 2px, rgba(255,255,255,0.05) 4px)`
          }} />
        </div>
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