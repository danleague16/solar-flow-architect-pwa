import React from 'react';
import { SolarComponent } from '@/types/solar-components';
import { Power } from 'lucide-react';

interface BreakerComponentProps {
  component: SolarComponent;
  isSelected?: boolean;
  onSelect?: () => void;
  showDetails?: boolean;
  onDoubleClick?: () => void;
}

const BreakerComponent: React.FC<BreakerComponentProps> = ({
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
      {/* Professional Circuit Breaker Housing */}
      <div className="relative w-full h-full bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 rounded-xl shadow-2xl border-2 border-gray-600 overflow-hidden">
        
        {/* Molded Case Body */}
        <div className="absolute inset-1 bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400 rounded-lg shadow-inner">
          
          {/* Front Panel */}
          <div className="absolute inset-2 bg-gradient-to-b from-gray-800 via-gray-900 to-black rounded border border-gray-600 shadow-lg">
            
            {/* Switch Handle */}
            <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-8 h-12 bg-gradient-to-b from-gray-600 to-gray-800 rounded border border-gray-700 shadow-inner">
              {/* Handle Switch */}
              <div className={`absolute top-1 left-1/2 transform -translate-x-1/2 w-6 h-4 rounded border-2 transition-all ${
                status === 'active' 
                  ? 'bg-green-500 border-green-700 translate-y-0' 
                  : 'bg-red-500 border-red-700 translate-y-4'
              }`}>
                <div className="absolute inset-0.5 bg-gradient-to-b from-white/30 to-transparent rounded" />
              </div>
              
              {/* Handle Grip */}
              <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-4 h-2 bg-gray-900 rounded-sm">
                <div className="absolute inset-x-1 top-0.5 h-px bg-gray-600" />
              </div>
            </div>
            
            {/* Rating Label */}
            <div className="absolute top-2 left-2 bg-white border border-gray-400 px-1 py-0.5 rounded text-xs font-bold">
              {specifications.current || 20}A
            </div>
            
            {/* Voltage Rating */}
            <div className="absolute top-2 right-2 bg-yellow-400 border border-yellow-600 px-1 py-0.5 rounded text-xs font-bold text-black">
              {specifications.voltage || 240}V
            </div>
            
            {/* Trip Indicator */}
            <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-4 h-2 bg-gray-800 rounded border border-gray-600">
              <div className={`w-full h-full rounded ${
                status === 'error' ? 'bg-red-500 animate-pulse' : 'bg-gray-700'
              }`} />
            </div>
            
            {/* Terminal Screws */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-2">
              <div className="w-3 h-3 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full border border-yellow-700 shadow-inner">
                <div className="absolute inset-1 bg-gray-800 rounded-full">
                  <div className="absolute inset-0.5 bg-gray-700 rounded-full" />
                </div>
              </div>
              <div className="w-3 h-3 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full border border-yellow-700 shadow-inner">
                <div className="absolute inset-1 bg-gray-800 rounded-full">
                  <div className="absolute inset-0.5 bg-gray-700 rounded-full" />
                </div>
              </div>
            </div>
            
            {/* Wire Markers */}
            <div className="absolute bottom-6 left-2 text-[8px] text-gray-700 font-mono">LINE</div>
            <div className="absolute bottom-6 right-2 text-[8px] text-gray-700 font-mono">LOAD</div>
            
            {/* Status LED */}
            <div className="absolute top-16 right-2 w-2 h-2 bg-gray-800 rounded-full border border-gray-600 shadow-inner flex items-center justify-center">
              <div className={`w-1.5 h-1.5 rounded-full ${
                status === 'active' ? 'bg-green-400' : 
                status === 'error' ? 'bg-red-400 animate-pulse' : 'bg-gray-500'
              }`} />
            </div>
            
            {/* Mounting Holes */}
            <div className="absolute top-1 left-1 w-1 h-1 bg-gray-600 rounded-full" />
            <div className="absolute top-1 right-1 w-1 h-1 bg-gray-600 rounded-full" />
            <div className="absolute bottom-1 left-1 w-1 h-1 bg-gray-600 rounded-full" />
            <div className="absolute bottom-1 right-1 w-1 h-1 bg-gray-600 rounded-full" />
            
            {/* Model Number */}
            <div className="absolute bottom-2 left-1/4 text-[6px] text-gray-600 font-mono transform -rotate-90">
              {component.model || 'QO120'}
            </div>
            
          </div>
          
          {/* 3D Shadow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/20 rounded-lg pointer-events-none" />
          
        </div>
      </div>

      {/* Detailed Info Panel */}
      {showDetails && (
        <div className="absolute top-full left-0 mt-2 bg-white/95 backdrop-blur-sm border rounded-lg p-3 shadow-lg z-10 min-w-48">
          <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
            <Power className="h-4 w-4" />
            Circuit Breaker
          </h4>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Current Rating:</span>
              <span className="font-medium">{specifications.current || 20}A</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Voltage Rating:</span>
              <span className="font-medium">{specifications.voltage || 240}V</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Type:</span>
              <span className="font-medium">Thermal-Magnetic</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Poles:</span>
              <span className="font-medium">1P</span>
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

export default BreakerComponent;