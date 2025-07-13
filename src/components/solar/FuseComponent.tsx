import React from 'react';
import { SolarComponent } from '@/types/solar-components';
import { Zap } from 'lucide-react';

interface FuseComponentProps {
  component: SolarComponent;
  isSelected?: boolean;
  onSelect?: () => void;
  showDetails?: boolean;
  onDoubleClick?: () => void;
}

const FuseComponent: React.FC<FuseComponentProps> = ({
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
        return 'from-green-400 via-green-500 to-green-600';
      case 'error':
        return 'from-red-500 via-red-600 to-red-700';
      case 'inactive':
        return 'from-gray-400 via-gray-500 to-gray-600';
      default:
        return 'from-blue-400 via-blue-500 to-blue-600';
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
      {/* Fuse Body */}
      <div className={`relative w-full h-full bg-gradient-to-br ${getStatusColor()} rounded-full shadow-xl border-2 border-gray-300 overflow-hidden`}>
        
        {/* Fuse Glass/Ceramic Body */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-gray-200/50 rounded-full">
          
          {/* Metal End Caps */}
          <div className="absolute left-0 top-1/4 bottom-1/4 w-2 bg-gradient-to-r from-gray-300 to-gray-500 border-r border-gray-600" />
          <div className="absolute right-0 top-1/4 bottom-1/4 w-2 bg-gradient-to-l from-gray-300 to-gray-500 border-l border-gray-600" />
          
          {/* Fuse Wire/Element Visible Through Glass */}
          <div className="absolute inset-x-2 top-1/2 h-0.5 bg-gradient-to-r from-gray-400 via-silver to-gray-400 transform -translate-y-1/2" />
          
          {/* Current Rating Label */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/80 px-2 py-1 rounded text-xs font-bold text-black">
              {specifications.current || 15}A
            </div>
          </div>
          
          {/* Voltage Rating */}
          <div className="absolute top-1 left-1/2 transform -translate-x-1/2">
            <div className="bg-black/70 text-white px-1 py-0.5 rounded text-[8px]">
              {specifications.voltage || 600}V
            </div>
          </div>
          
          {/* Status Indicator */}
          <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full">
            <div className={`w-full h-full rounded-full ${
              status === 'active' ? 'bg-green-400 animate-pulse' : 
              status === 'error' ? 'bg-red-400 animate-pulse' : 'bg-gray-500'
            }`} />
          </div>
          
          {/* Connection Points */}
          <div className="absolute -left-1 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-gradient-to-r from-copper to-yellow-600 rounded-full border border-yellow-800 shadow-md" title="Input" />
          <div className="absolute -right-1 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-gradient-to-r from-copper to-yellow-600 rounded-full border border-yellow-800 shadow-md" title="Output" />
          
          {/* Manufacturer Marking */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2">
            <div className="text-[6px] text-gray-700 font-mono">
              {component.manufacturer || 'FUSE'}
            </div>
          </div>
          
          {/* Type Indicator */}
          <div className="absolute top-2 right-2 w-1 h-1 bg-blue-500 rounded-full" title="Fast-Blow" />
        </div>
      </div>

      {/* Detailed Info Panel */}
      {showDetails && (
        <div className="absolute top-full left-0 mt-2 bg-white/95 backdrop-blur-sm border rounded-lg p-3 shadow-lg z-10 min-w-48">
          <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
            <Zap className="h-4 w-4" />
            DC Fuse
          </h4>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Current Rating:</span>
              <span className="font-medium">{specifications.current || 15}A</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Voltage Rating:</span>
              <span className="font-medium">{specifications.voltage || 600}V</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Type:</span>
              <span className="font-medium">Fast-Blow</span>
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

export default FuseComponent;