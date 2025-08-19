import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Sun, 
  RotateCcw, 
  Battery, 
  Calendar, 
  Clock, 
  BarChart3, 
  Thermometer 
} from 'lucide-react';

export interface AnalysisType {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  isPopular?: boolean;
}

interface AnalysisTypeSelectorProps {
  selectedType: string | null;
  onTypeSelect: (typeId: string) => void;
}

const analysisTypes: AnalysisType[] = [
  {
    id: 'grid-connected',
    title: 'Grid-Connected PV',
    description: 'Performance analysis for grid-tied solar systems',
    icon: <Sun className="h-6 w-6" />,
    features: ['Energy production', 'Performance ratio', 'System losses', 'Economic analysis'],
    isPopular: true
  },
  {
    id: 'tracking-pv',
    title: 'Tracking PV',
    description: 'Analysis for solar tracking systems with optimized positioning',
    icon: <RotateCcw className="h-6 w-6" />,
    features: ['Single-axis tracking', 'Dual-axis tracking', 'Optimized angles', 'Enhanced yield']
  },
  {
    id: 'off-grid',
    title: 'Off-Grid Systems',
    description: 'Standalone solar systems with battery storage',
    icon: <Battery className="h-6 w-6" />,
    features: ['Battery sizing', 'Autonomy analysis', 'Load matching', 'System reliability']
  },
  {
    id: 'monthly-data',
    title: 'Monthly Data',
    description: 'Detailed monthly energy production and irradiation data',
    icon: <Calendar className="h-6 w-6" />,
    features: ['Monthly totals', 'Seasonal variations', 'Year-round analysis', 'Climate patterns']
  },
  {
    id: 'daily-data',
    title: 'Daily Data',
    description: 'Day-by-day solar energy analysis and weather patterns',
    icon: <BarChart3 className="h-6 w-6" />,
    features: ['Daily profiles', 'Weather impact', 'Performance trends', 'Detailed analytics']
  },
  {
    id: 'hourly-data',
    title: 'Hourly Data',
    description: 'Hour-by-hour solar irradiation and energy production',
    icon: <Clock className="h-6 w-6" />,
    features: ['Hourly profiles', 'Peak analysis', 'Load matching', 'Grid interaction']
  },
  {
    id: 'tmy',
    title: 'TMY Analysis',
    description: 'Typical Meteorological Year data for long-term planning',
    icon: <Thermometer className="h-6 w-6" />,
    features: ['Long-term averages', 'Climate data', 'Weather patterns', 'Historical analysis']
  }
];

export const AnalysisTypeSelector: React.FC<AnalysisTypeSelectorProps> = ({
  selectedType,
  onTypeSelect
}) => {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Choose Your Analysis Type
        </h2>
        <p className="text-gray-600">
          Select the type of solar analysis you want to perform
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {analysisTypes.map((type) => (
          <Card 
            key={type.id}
            className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
              selectedType === type.id 
                ? 'ring-2 ring-blue-500 bg-blue-50' 
                : 'hover:bg-gray-50'
            }`}
            onClick={() => onTypeSelect(type.id)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${
                    selectedType === type.id 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {type.icon}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{type.title}</CardTitle>
                    {type.isPopular && (
                      <Badge variant="secondary" className="mt-1">
                        Popular
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
              <CardDescription className="text-sm">
                {type.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <h4 className="font-medium text-sm text-gray-700">Key Features:</h4>
                <ul className="space-y-1">
                  {type.features.map((feature, index) => (
                    <li key={index} className="text-xs text-gray-600 flex items-center">
                      <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              {selectedType === type.id && (
                <Button className="w-full mt-4" size="sm">
                  Selected
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedType && (
        <div className="text-center">
          <p className="text-sm text-gray-600">
            Selected: <span className="font-medium">
              {analysisTypes.find(t => t.id === selectedType)?.title}
            </span>
          </p>
        </div>
      )}
    </div>
  );
};

export default AnalysisTypeSelector;