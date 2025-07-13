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
    if (gauge <= 4) return 12;
    if (gauge <= 8) return 10;
    if (gauge <= 12) return 8;
    return 6;
  };

  const renderWirePath = () => {
    if (!connection.visualPath || connection.visualPath.length < 2) return null;

    const pathData = connection.visualPath
      .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
      .join(' ');

    return (
      <g>
        {/* Wire outer casing shadow */}
        <path
          d={pathData}
          stroke="#00000040"
          strokeWidth={getWireThickness() + 6}
          fill="none"
          strokeLinecap="round"
          transform="translate(3, 3)"
        />
        
        {/* Wire outer insulation */}
        <path
          d={pathData}
          stroke="#2c2c2c"
          strokeWidth={getWireThickness() + 4}
          fill="none"
          strokeLinecap="round"
        />
        
        {/* Wire inner conductor highlight */}
        <path
          d={pathData}
          stroke="url(#wireHighlight)"
          strokeWidth={getWireThickness() + 2}
          fill="none"
          strokeLinecap="round"
        />
        
        {/* Main wire conductor */}
        <path
          d={pathData}
          stroke={getWireColor()}
          strokeWidth={getWireThickness()}
          fill="none"
          strokeLinecap="round"
          className={`transition-all duration-200 ${
            isSelected || isHighlighted ? 'drop-shadow-lg filter brightness-110' : ''
          } ${connection.isHighlighted ? 'animate-pulse' : ''}`}
          onMouseEnter={() => setIsHighlighted(true)}
          onMouseLeave={() => setIsHighlighted(false)}
          onClick={onSelect}
          style={{ cursor: 'pointer' }}
        />

        {/* Wire strands texture */}
        <path
          d={pathData}
          stroke="url(#wireStrands)"
          strokeWidth={Math.max(1, getWireThickness() - 2)}
          fill="none"
          strokeLinecap="round"
          opacity={0.6}
        />

        {/* Current flow animation */}
        {connection.current > 0 && (
          <>
            <path
              d={pathData}
              stroke="url(#currentFlow)"
              strokeWidth={3}
              fill="none"
              strokeLinecap="round"
              className="animate-pulse"
            />
            <path
              d={pathData}
              stroke="url(#currentGlow)"
              strokeWidth={getWireThickness() + 8}
              fill="none"
              strokeLinecap="round"
              className="animate-pulse"
              opacity={0.3}
            />
          </>
        )}

        {/* Realistic connection terminals */}
        {connection.visualPath.map((point, index) => (
          <g key={index}>
            {/* Terminal base shadow */}
            <circle
              cx={point.x + 1}
              cy={point.y + 1}
              r={6}
              fill="#00000030"
            />
            {/* Terminal base */}
            <circle
              cx={point.x}
              cy={point.y}
              r={6}
              fill="url(#terminalGradient)"
              stroke="#666"
              strokeWidth={1}
            />
            {/* Terminal screw */}
            <circle
              cx={point.x}
              cy={point.y}
              r={3}
              fill={getWireColor()}
              stroke="#333"
              strokeWidth={1}
            />
            {/* Screw slot */}
            <line
              x1={point.x - 2}
              y1={point.y}
              x2={point.x + 2}
              y2={point.y}
              stroke="#666"
              strokeWidth={0.5}
            />
          </g>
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
          <stop offset="30%" stopColor="#fbbf24" />
          <stop offset="70%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="transparent" />
          <animateTransform
            attributeName="gradientTransform"
            type="translate"
            values="0 0; 100 0; 0 0"
            dur="1.5s"
            repeatCount="indefinite"
          />
        </linearGradient>
        
        <radialGradient id="currentGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
        
        <linearGradient id="wireHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
          <stop offset="50%" stopColor="transparent" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.2" />
        </linearGradient>
        
        <pattern id="wireStrands" x="0" y="0" width="4" height="2" patternUnits="userSpaceOnUse">
          <line x1="0" y1="1" x2="4" y2="1" stroke="#ffffff" strokeWidth="0.5" opacity="0.3" />
        </pattern>
        
        <radialGradient id="terminalGradient" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#e5e7eb" />
          <stop offset="50%" stopColor="#9ca3af" />
          <stop offset="100%" stopColor="#4b5563" />
        </radialGradient>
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