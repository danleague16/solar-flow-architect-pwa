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
      {/* Solar Panel Frame - More Realistic */}
      <div className="relative w-full h-full bg-gradient-to-br from-aluminum via-silver to-aluminum rounded-lg shadow-2xl border-4 border-aluminum overflow-hidden transform perspective-1000">
        
        {/* 3D Frame Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-aluminum/40 to-gray-600/60 rounded-lg" 
             style={{
               background: `
                 linear-gradient(135deg, #e5e5e5 0%, #d1d5db 15%, #9ca3af 85%, #6b7280 100%),
                 linear-gradient(45deg, rgba(255,255,255,0.3) 0%, transparent 50%, rgba(0,0,0,0.1) 100%)
               `
             }}>
          
          {/* Realistic Tempered Glass Surface with Anti-Reflective Coating */}
          <div className="absolute inset-2 bg-gradient-to-br from-slate-800/90 via-slate-700/95 to-slate-900/90 rounded-md shadow-inner"
               style={{
                 background: `
                   linear-gradient(135deg, #1e293b 0%, #334155 20%, #475569 50%, #1e293b 100%),
                   linear-gradient(45deg, rgba(59, 130, 246, 0.1) 0%, transparent 30%, rgba(147, 51, 234, 0.05) 70%, transparent 100%)
                 `
               }}>
            
            {/* High-Detail Solar Cells Grid */}
            <div className="absolute inset-3 grid grid-cols-6 gap-0.5 p-1">
              {getPanelGrid()}
            </div>

            {/* Realistic Junction Box */}
            <div className="absolute bottom-3 right-3 w-8 h-6 bg-gradient-to-b from-gray-800 via-gray-900 to-black rounded-sm border border-gray-600 shadow-lg transform rotate-1">
              <div className="absolute inset-0.5 bg-gradient-to-b from-gray-700 to-gray-900 rounded-sm">
                {/* Junction Box Details */}
                <div className="absolute top-0.5 left-1/2 transform -translate-x-1/2 w-3 h-1 bg-gray-600 rounded-full" />
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4 h-1.5 bg-gray-600 rounded-t-sm" />
                {/* Drainage Holes */}
                <div className="absolute bottom-0.5 left-1 w-0.5 h-0.5 bg-gray-400 rounded-full" />
                <div className="absolute bottom-0.5 right-1 w-0.5 h-0.5 bg-gray-400 rounded-full" />
              </div>
            </div>

            {/* Realistic MC4 Connectors with Cables */}
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-3 flex gap-3">
              {/* Positive MC4 Connector */}
              <div className="relative">
                <div className="w-4 h-4 bg-gradient-to-br from-red-600 via-red-700 to-red-800 rounded-full border-2 border-red-900 shadow-lg" title="MC4 Positive">
                  <div className="absolute inset-1 bg-gradient-to-br from-red-500 to-red-700 rounded-full" />
                  <div className="absolute top-1 left-1 w-1 h-1 bg-red-300 rounded-full" />
                </div>
                <div className="absolute top-full left-1/2 w-1 h-6 bg-gradient-to-b from-red-600 to-red-800 transform -translate-x-1/2 rounded-b-full" />
              </div>
              
              {/* Negative MC4 Connector */}
              <div className="relative">
                <div className="w-4 h-4 bg-gradient-to-br from-gray-800 via-black to-gray-900 rounded-full border-2 border-gray-700 shadow-lg" title="MC4 Negative">
                  <div className="absolute inset-1 bg-gradient-to-br from-gray-700 to-black rounded-full" />
                  <div className="absolute top-1 left-1 w-1 h-1 bg-gray-500 rounded-full" />
                </div>
                <div className="absolute top-full left-1/2 w-1 h-6 bg-gradient-to-b from-gray-800 to-black transform -translate-x-1/2 rounded-b-full" />
              </div>
            </div>

            {/* Aluminum Frame Rails - More Detailed */}
            <div className="absolute inset-0 rounded-md pointer-events-none">
              {/* Top Rail */}
              <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-b from-aluminum via-silver to-aluminum border-b border-gray-400 shadow-inner"
                   style={{ background: 'linear-gradient(180deg, #f3f4f6 0%, #e5e7eb 50%, #d1d5db 100%)' }}>
                <div className="absolute inset-x-2 top-1 h-0.5 bg-gray-400 rounded-full" />
              </div>
              
              {/* Bottom Rail */}
              <div className="absolute bottom-0 left-0 right-0 h-3 bg-gradient-to-t from-aluminum via-silver to-aluminum border-t border-gray-400 shadow-inner"
                   style={{ background: 'linear-gradient(0deg, #f3f4f6 0%, #e5e7eb 50%, #d1d5db 100%)' }}>
                <div className="absolute inset-x-2 bottom-1 h-0.5 bg-gray-400 rounded-full" />
              </div>
              
              {/* Left Rail */}
              <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-aluminum via-silver to-aluminum border-r border-gray-400 shadow-inner"
                   style={{ background: 'linear-gradient(90deg, #f3f4f6 0%, #e5e7eb 50%, #d1d5db 100%)' }}>
                <div className="absolute inset-y-2 left-1 w-0.5 bg-gray-400 rounded-full" />
              </div>
              
              {/* Right Rail */}
              <div className="absolute right-0 top-0 bottom-0 w-3 bg-gradient-to-l from-aluminum via-silver to-aluminum border-l border-gray-400 shadow-inner"
                   style={{ background: 'linear-gradient(270deg, #f3f4f6 0%, #e5e7eb 50%, #d1d5db 100%)' }}>
                <div className="absolute inset-y-2 right-1 w-0.5 bg-gray-400 rounded-full" />
              </div>
            </div>

            {/* Power Generation Animation */}
            {status === 'generating' && (
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-radial from-yellow-300/30 via-yellow-400/20 to-transparent animate-pulse" />
                <div className="absolute inset-2 bg-gradient-to-br from-yellow-200/20 via-blue-200/10 to-transparent animate-pulse duration-1000" />
                {/* Energy Sparkles */}
                <div className="absolute top-4 left-4 w-1 h-1 bg-yellow-400 rounded-full animate-ping" />
                <div className="absolute top-8 right-6 w-1 h-1 bg-blue-400 rounded-full animate-ping delay-300" />
                <div className="absolute bottom-6 left-8 w-1 h-1 bg-green-400 rounded-full animate-ping delay-700" />
              </div>
            )}

            {/* Brand/Model Label - More Realistic */}
            <div className="absolute top-3 left-3 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white px-3 py-1 rounded-md text-xs font-bold shadow-lg border border-blue-900">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-white rounded-full opacity-80" />
                {specifications.power}W
              </div>
            </div>

            {/* Efficiency Badge */}
            <div className="absolute top-3 right-3 bg-gradient-to-r from-green-500 via-green-600 to-green-700 text-white px-2 py-1 rounded-md text-xs font-semibold shadow-lg border border-green-800">
              {specifications.efficiency}%
            </div>

            {/* Status LED Housing */}
            <div className="absolute bottom-8 right-3 w-4 h-4 bg-gradient-to-br from-gray-800 via-gray-900 to-black rounded-full border-2 border-gray-600 shadow-inner flex items-center justify-center">
              <div className={`w-2.5 h-2.5 rounded-full shadow-lg ${
                status === 'generating' ? 'bg-green-400 shadow-green-300 animate-pulse' : 
                status === 'active' ? 'bg-blue-400 shadow-blue-300' : 
                status === 'error' ? 'bg-red-400 shadow-red-300 animate-pulse' : 'bg-gray-500'
              }`} />
            </div>

            {/* Bypass Diodes Indicators */}
            <div className="absolute bottom-3 left-3 flex gap-1">
              {Array.from({ length: 3 }, (_, i) => (
                <div key={i} className="w-1.5 h-1.5 bg-red-500 rounded-full shadow-sm border border-red-700" />
              ))}
            </div>

            {/* Realistic Glass Reflection */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent rounded-md pointer-events-none" />
            <div className="absolute top-2 left-2 w-8 h-8 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-sm" />
            
          </div>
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