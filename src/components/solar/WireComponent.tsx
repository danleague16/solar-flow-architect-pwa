import React, { useState } from 'react';
import { WireConnection } from '@/types/solar-components';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, CheckCircle, Zap } from 'lucide-react';

interface WireComponentProps {
  connection: WireConnection;
  isSelected?: boolean;
  onSelect?: () => void;
  showDetails?: boolean;
}

const WireComponent: React.FC<WireComponentProps> = ({
  connection,
  isSelected = false,
  onSelect,
  showDetails = false
}) => {
  const [isHighlighted, setIsHighlighted] = useState(false);

  const getWireColor = () => {
    switch (connection.wireType) {
      case 'dc-positive': return '#dc2626'; // red
      case 'dc-negative': return '#000000'; // black
      case 'ac-line': return '#ea580c'; // orange
      case 'ac-neutral': return '#2563eb'; // blue
      case 'ground': return '#16a34a'; // green
      case 'data': return '#7c3aed'; // purple
      default: return '#6b7280'; // gray
    }
  };

  const getWireThickness = () => {
    const gauge = parseInt(connection.wireGauge) || 12;
    if (gauge <= 4) return 8;
    if (gauge <= 8) return 6;
    if (gauge <= 12) return 4;
    return 2;
  };

  const renderWirePath = () => {
    if (!connection.visualPath || connection.visualPath.length < 2) return null;

    const pathData = connection.visualPath
      .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
      .join(' ');

    return (
      <g>
        {/* Wire shadow */}
        <path
          d={pathData}
          stroke="#00000020"
          strokeWidth={getWireThickness() + 2}
          fill="none"
          strokeLinecap="round"
          transform="translate(2, 2)"
        />
        
        {/* Main wire */}
        <path
          d={pathData}
          stroke={getWireColor()}
          strokeWidth={getWireThickness()}
          fill="none"
          strokeLinecap="round"
          className={`transition-all duration-200 ${
            isSelected || isHighlighted ? 'drop-shadow-lg' : ''
          } ${connection.isHighlighted ? 'animate-pulse' : ''}`}
          onMouseEnter={() => setIsHighlighted(true)}
          onMouseLeave={() => setIsHighlighted(false)}
          onClick={onSelect}
          style={{ cursor: 'pointer' }}
        />

        {/* Current flow animation */}
        {connection.current > 0 && (
          <path
            d={pathData}
            stroke="url(#currentFlow)"
            strokeWidth={2}
            fill="none"
            strokeLinecap="round"
            className="animate-pulse"
          />
        )}

        {/* Connection points */}
        {connection.visualPath.map((point, index) => (
          <circle
            key={index}
            cx={point.x}
            cy={point.y}
            r={4}
            fill={getWireColor()}
            stroke="#ffffff"
            strokeWidth={2}
            className="drop-shadow-sm"
          />
        ))}
      </g>
    );
  };

  const renderValidationIndicator = () => {
    const { validation } = connection;
    
    if (!validation) return null;

    const midPoint = connection.visualPath && connection.visualPath.length >= 2 
      ? {
          x: (connection.visualPath[0].x + connection.visualPath[connection.visualPath.length - 1].x) / 2,
          y: (connection.visualPath[0].y + connection.visualPath[connection.visualPath.length - 1].y) / 2
        }
      : { x: 0, y: 0 };

    if (!validation.isValid) {
      return (
        <g transform={`translate(${midPoint.x - 8}, ${midPoint.y - 8})`}>
          <circle cx={8} cy={8} r={8} fill="#dc2626" />
          <AlertTriangle className="w-4 h-4 text-white" x={4} y={4} />
        </g>
      );
    }

    if (validation.warnings.length > 0) {
      return (
        <g transform={`translate(${midPoint.x - 6}, ${midPoint.y - 6})`}>
          <circle cx={6} cy={6} r={6} fill="#f59e0b" />
          <AlertTriangle className="w-3 h-3 text-white" x={3} y={3} />
        </g>
      );
    }

    return (
      <g transform={`translate(${midPoint.x - 6}, ${midPoint.y - 6})`}>
        <circle cx={6} cy={6} r={6} fill="#16a34a" />
        <CheckCircle className="w-3 h-3 text-white" x={3} y={3} />
      </g>
    );
  };

  return (
    <>
      {/* SVG Definitions */}
      <defs>
        <linearGradient id="currentFlow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="50%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="transparent" />
          <animateTransform
            attributeName="gradientTransform"
            type="translate"
            values="0 0; 100 0; 0 0"
            dur="2s"
            repeatCount="indefinite"
          />
        </linearGradient>
      </defs>

      {/* Wire rendering */}
      {renderWirePath()}
      
      {/* Validation indicator */}
      {renderValidationIndicator()}

      {/* Wire label */}
      {(isSelected || isHighlighted) && connection.visualPath && connection.visualPath.length >= 2 && (
        <g>
          <rect
            x={connection.visualPath[0].x + 10}
            y={connection.visualPath[0].y - 15}
            width={80}
            height={20}
            fill="rgba(0, 0, 0, 0.8)"
            rx={4}
          />
          <text
            x={connection.visualPath[0].x + 15}
            y={connection.visualPath[0].y - 5}
            fill="white"
            fontSize="10"
            fontWeight="500"
          >
            {connection.wireGauge} AWG • {connection.current.toFixed(1)}A
          </text>
        </g>
      )}

      {/* Detailed Info Panel */}
      {showDetails && connection.visualPath && (
        <foreignObject
          x={connection.visualPath[0].x + 20}
          y={connection.visualPath[0].y + 20}
          width={280}
          height={200}
        >
          <div className="bg-white/95 backdrop-blur-sm border rounded-lg p-3 shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="h-4 w-4 text-primary" />
              <h4 className="font-semibold text-sm">Wire Connection</h4>
              <Badge variant="outline" className="text-xs">
                {connection.wireType.replace('-', ' ')}
              </Badge>
            </div>
            
            <div className="space-y-2 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-muted-foreground">Gauge:</span>
                  <span className="font-medium ml-1">{connection.wireGauge} AWG</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Current:</span>
                  <span className="font-medium ml-1">{connection.current.toFixed(1)}A</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Length:</span>
                  <span className="font-medium ml-1">{connection.length.toFixed(1)}m</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Power Loss:</span>
                  <span className="font-medium ml-1">{connection.powerLoss.toFixed(1)}W</span>
                </div>
              </div>

              {connection.validation && (
                <div className="space-y-1">
                  {!connection.validation.isValid && (
                    <Alert className="p-2">
                      <AlertTriangle className="h-3 w-3" />
                      <AlertDescription className="text-xs">
                        {connection.validation.errors.join(', ')}
                      </AlertDescription>
                    </Alert>
                  )}
                  
                  {connection.validation.warnings.length > 0 && (
                    <Alert className="p-2 bg-yellow-50 border-yellow-200">
                      <AlertTriangle className="h-3 w-3" />
                      <AlertDescription className="text-xs">
                        {connection.validation.warnings.join(', ')}
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
              )}
            </div>
          </div>
        </foreignObject>
      )}
    </>
  );
};

export default WireComponent;