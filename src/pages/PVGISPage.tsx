import React, { useState } from 'react';
import { ArrowLeft, Globe, Zap, BarChart3 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import PVGISAnalysis from '../components/pvgis/PVGISAnalysis';
import AnalysisTypeSelector from '../components/pvgis/AnalysisTypeSelector';
import EnhancedLocationPicker from '../components/pvgis/EnhancedLocationPicker';
import { useNavigate } from 'react-router-dom';
import { AnalysisType } from '../types/pvgis';

interface LocationData {
  latitude: number;
  longitude: number;
  address?: string;
  method: 'search' | 'gps' | 'map' | 'manual';
}

const PVGISPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedAnalysisType, setSelectedAnalysisType] = useState<AnalysisType>('grid-connected');
  const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null);
  const [showAnalysis, setShowAnalysis] = useState(false);

  const handleLocationSelect = (location: LocationData) => {
    setSelectedLocation(location);
  };

  const handleStartAnalysis = () => {
    if (selectedLocation) {
      setShowAnalysis(true);
    }
  };

  const handleBackToSetup = () => {
    setShowAnalysis(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => navigate('/')}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">PVGIS Solar Analysis</h1>
              <p className="text-gray-600 mt-1">
                Comprehensive solar energy analysis powered by the European Commission's PVGIS database
              </p>
            </div>
          </div>
          {showAnalysis && (
            <Button 
              variant="outline" 
              onClick={handleBackToSetup}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Setup
            </Button>
          )}
        </div>

        {/* Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-blue-200 bg-blue-50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-blue-900">
                <Globe className="h-5 w-5" />
                Global Coverage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-blue-700">
                Access solar radiation data for any location worldwide using satellite-derived measurements and ground station data.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-green-50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-green-900">
                <Zap className="h-5 w-5" />
                Accurate Calculations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-green-700">
                Get precise PV system performance estimates including energy production, irradiation levels, and system losses.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-purple-200 bg-purple-50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-purple-900">
                <BarChart3 className="h-5 w-5" />
                Detailed Analytics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-purple-700">
                Analyze monthly variations, performance ratios, and system optimization recommendations.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* About PVGIS */}
        <Card>
          <CardHeader>
            <CardTitle>About PVGIS</CardTitle>
            <CardDescription>
              Understanding the European Commission's Photovoltaic Geographical Information System
            </CardDescription>
          </CardHeader>
          <CardContent className="prose max-w-none">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">What is PVGIS?</h4>
                <p className="text-gray-700 text-sm leading-relaxed">
                  PVGIS (Photovoltaic Geographical Information System) is a research tool developed by the European Commission's Joint Research Centre. It provides free access to solar radiation data and photovoltaic system performance assessment for any location in the world.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Data Sources</h4>
                <p className="text-gray-700 text-sm leading-relaxed">
                  The system combines satellite-derived solar radiation data with ground-based meteorological measurements to provide highly accurate estimates of solar energy potential and PV system performance.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Applications</h4>
                <ul className="text-gray-700 text-sm space-y-1">
                  <li>• Solar resource assessment</li>
                  <li>• PV system design and optimization</li>
                  <li>• Energy yield predictions</li>
                  <li>• Financial feasibility studies</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Key Features</h4>
                <ul className="text-gray-700 text-sm space-y-1">
                  <li>• Multi-year historical data</li>
                  <li>• Various PV technologies supported</li>
                  <li>• Optimal tilt and orientation analysis</li>
                  <li>• Uncertainty and variability estimates</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        {!showAnalysis ? (
          <>
            {/* Analysis Type Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Step 1: Select Analysis Type</CardTitle>
                <CardDescription>
                  Choose the type of solar analysis you want to perform
                </CardDescription>
              </CardHeader>
              <CardContent>
                <AnalysisTypeSelector 
                  selectedType={selectedAnalysisType}
                  onTypeSelect={setSelectedAnalysisType}
                />
              </CardContent>
            </Card>

            {/* Location Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Step 2: Select Location</CardTitle>
                <CardDescription>
                  Choose your location using search, GPS, map, or manual coordinates
                </CardDescription>
              </CardHeader>
              <CardContent>
                <EnhancedLocationPicker onLocationSelect={handleLocationSelect} />
              </CardContent>
            </Card>

            {/* Start Analysis Button */}
            {selectedLocation && (
              <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
                <CardContent className="pt-6">
                  <div className="text-center space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Ready to Analyze</h3>
                      <p className="text-gray-600">
                        Analysis Type: <span className="font-medium">{selectedAnalysisType.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
                      </p>
                      <p className="text-gray-600">
                        Location: <span className="font-medium">
                          {selectedLocation.address || `${selectedLocation.latitude.toFixed(4)}, ${selectedLocation.longitude.toFixed(4)}`}
                        </span>
                      </p>
                    </div>
                    <Button 
                      onClick={handleStartAnalysis}
                      size="lg"
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      Start Solar Analysis
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </>
        ) : (
          <PVGISAnalysis 
            analysisType={selectedAnalysisType}
            location={selectedLocation!}
          />
        )}

        {/* Footer Information */}
        <Card className="bg-gray-50 border-gray-200">
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <p className="text-sm text-gray-600">
                Data provided by the European Commission's Joint Research Centre (JRC)
              </p>
              <p className="text-xs text-gray-500">
                PVGIS © European Union, 2001-2024 | 
                <a 
                  href="https://re.jrc.ec.europa.eu/pvg_tools/en/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 ml-1"
                >
                  Learn more about PVGIS
                </a>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PVGISPage;