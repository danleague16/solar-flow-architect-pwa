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
      {/* Realistic 3D Glass Fuse Body */}
      <div className="relative w-full h-full bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 rounded-xl shadow-2xl border-2 border-gray-600 overflow-hidden">
        
        {/* Fuse Housing */}
        <div className="absolute inset-1 bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400 rounded-lg shadow-inner">
          
          {/* Glass Tube Body */}
          <div className="absolute inset-3 bg-gradient-to-r from-amber-50 via-amber-100 to-amber-50 rounded-full border-2 border-amber-200 shadow-inner overflow-hidden">
            
            {/* Glass tube reflection */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-white/20 rounded-full" />
            
            {/* Metal End Caps */}
            <div className="absolute left-0 top-1/4 bottom-1/4 w-4 bg-gradient-to-r from-gray-300 via-gray-400 to-gray-500 rounded-l-full border-r border-gray-600 shadow-md">
              <div className="absolute inset-1 bg-gradient-to-r from-gray-200 to-gray-300 rounded-l-full" />
              {/* Terminal screw */}
              <div className="absolute right-1 top-1/2 transform -translate-y-1/2 w-1 h-1 bg-gray-600 rounded-full" />
            </div>
            
            <div className="absolute right-0 top-1/4 bottom-1/4 w-4 bg-gradient-to-l from-gray-300 via-gray-400 to-gray-500 rounded-r-full border-l border-gray-600 shadow-md">
              <div className="absolute inset-1 bg-gradient-to-l from-gray-200 to-gray-300 rounded-r-full" />
              {/* Terminal screw */}
              <div className="absolute left-1 top-1/2 transform -translate-y-1/2 w-1 h-1 bg-gray-600 rounded-full" />
            </div>
            
            {/* Fuse Element Wire */}
            {status !== 'error' ? (
              <div className="absolute top-1/2 left-4 right-4 transform -translate-y-1/2 h-0.5 bg-gradient-to-r from-gray-600 via-gray-700 to-gray-600 rounded-full shadow-sm" />
            ) : (
              <>
                {/* Blown fuse fragments */}
                <div className="absolute top-1/2 left-4 w-2 transform -translate-y-1/2 h-0.5 bg-gray-800 rounded-full" />
                <div className="absolute top-1/2 right-4 w-2 transform -translate-y-1/2 h-0.5 bg-gray-800 rounded-full" />
                {/* Carbon deposit */}
                <div className="absolute inset-0 bg-black/20 rounded-full" />
              </>
            )}
            
            {/* Rating Labels */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1">
              <div className="bg-blue-600 text-white px-1 py-0.5 rounded text-[10px] font-bold shadow-md">
                {specifications.current || 15}A
              </div>
            </div>
            
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1">
              <div className="bg-red-600 text-white px-1 py-0.5 rounded text-[10px] font-bold shadow-md">
                {specifications.voltage || 600}V
              </div>
            </div>
            
            {/* Status LED */}
            <div className="absolute top-1 right-1 w-2 h-2 bg-gray-800 rounded-full border border-gray-600 shadow-inner flex items-center justify-center">
              <div className={`w-1.5 h-1.5 rounded-full ${
                status === 'generating' ? 'bg-green-400 animate-pulse' : 
                status === 'error' ? 'bg-red-400' : 'bg-gray-500'
              }`} />
            </div>
          </div>
          
          {/* Fuse Holder Clips */}
          <div className="absolute -left-1 top-1/3 bottom-1/3 w-2 bg-gradient-to-r from-gray-600 to-gray-400 rounded-r border border-gray-700 shadow-md" />
          <div className="absolute -right-1 top-1/3 bottom-1/3 w-2 bg-gradient-to-l from-gray-600 to-gray-400 rounded-l border border-gray-700 shadow-md" />
          
          {/* Manufacturer Label */}
          <div className="absolute bottom-1 left-2 bg-gray-800 text-white px-1 py-0.5 rounded text-[8px] font-mono">
            {component.manufacturer || 'FUSE'}
          </div>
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