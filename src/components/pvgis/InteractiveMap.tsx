import React, { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { MapPin, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { Alert, AlertDescription } from '../ui/alert';

interface InteractiveMapProps {
  onLocationSelect: (latitude: number, longitude: number) => void;
  initialLatitude?: number;
  initialLongitude?: number;
}

interface MapLocation {
  latitude: number;
  longitude: number;
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({
  onLocationSelect,
  initialLatitude = 52.5200,
  initialLongitude = 13.4050
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);
  const [isMapLoaded, setIsMapLoaded] = useState(false);

  // Simple map implementation using a clickable world map image
  const handleMapClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!mapRef.current) return;

    const rect = mapRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    // Convert pixel coordinates to lat/lng (simplified calculation)
    // This is a basic implementation - in a real app, you'd use a proper map library
    const mapWidth = rect.width;
    const mapHeight = rect.height;
    
    // Convert to lat/lng (simplified mercator projection)
    const longitude = ((x / mapWidth) * 360) - 180;
    const latitude = 90 - ((y / mapHeight) * 180);
    
    // Clamp values to valid ranges
    const clampedLat = Math.max(-90, Math.min(90, latitude));
    const clampedLng = Math.max(-180, Math.min(180, longitude));
    
    setSelectedLocation({ latitude: clampedLat, longitude: clampedLng });
  };

  const handleConfirmLocation = () => {
    if (selectedLocation) {
      onLocationSelect(selectedLocation.latitude, selectedLocation.longitude);
    }
  };

  const resetMap = () => {
    setSelectedLocation({ latitude: initialLatitude, longitude: initialLongitude });
  };

  useEffect(() => {
    // Set initial location
    setSelectedLocation({ latitude: initialLatitude, longitude: initialLongitude });
    setIsMapLoaded(true);
  }, [initialLatitude, initialLongitude]);

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Interactive Map Selection
              </h3>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={resetMap}>
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            {mapError && (
              <Alert>
                <AlertDescription>{mapError}</AlertDescription>
              </Alert>
            )}
            
            {/* Simple Map Implementation */}
            <div className="relative">
              <div
                ref={mapRef}
                className="w-full h-96 bg-gradient-to-b from-blue-200 to-green-200 border-2 border-gray-300 rounded-lg cursor-crosshair relative overflow-hidden"
                onClick={handleMapClick}
                style={{
                  backgroundImage: `
                    radial-gradient(circle at 20% 30%, rgba(34, 197, 94, 0.3) 0%, transparent 50%),
                    radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
                    radial-gradient(circle at 40% 70%, rgba(168, 85, 247, 0.2) 0%, transparent 50%),
                    linear-gradient(135deg, #e0f2fe 0%, #81c784 50%, #4fc3f7 100%)
                  `
                }}
              >
                {/* Grid overlay for better visual reference */}
                <div className="absolute inset-0 opacity-20">
                  <svg width="100%" height="100%" className="pointer-events-none">
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#374151" strokeWidth="1"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                </div>
                
                {/* Continents representation */}
                <div className="absolute inset-0 pointer-events-none">
                  {/* Europe */}
                  <div className="absolute top-1/4 left-1/2 w-16 h-12 bg-green-600 opacity-60 rounded-lg transform -translate-x-1/2"></div>
                  {/* North America */}
                  <div className="absolute top-1/3 left-1/4 w-20 h-16 bg-green-700 opacity-60 rounded-xl"></div>
                  {/* Asia */}
                  <div className="absolute top-1/4 right-1/4 w-24 h-20 bg-green-600 opacity-60 rounded-2xl"></div>
                  {/* Africa */}
                  <div className="absolute top-1/2 left-1/2 w-14 h-18 bg-yellow-600 opacity-60 rounded-lg transform -translate-x-1/2"></div>
                  {/* South America */}
                  <div className="absolute bottom-1/4 left-1/3 w-12 h-20 bg-green-700 opacity-60 rounded-lg"></div>
                  {/* Australia */}
                  <div className="absolute bottom-1/3 right-1/4 w-16 h-8 bg-orange-600 opacity-60 rounded-lg"></div>
                </div>
                
                {/* Selected location marker */}
                {selectedLocation && (
                  <div
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                    style={{
                      left: `${((selectedLocation.longitude + 180) / 360) * 100}%`,
                      top: `${((90 - selectedLocation.latitude) / 180) * 100}%`
                    }}
                  >
                    <div className="relative">
                      <MapPin className="h-8 w-8 text-red-600 drop-shadow-lg" fill="currentColor" />
                      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                        {selectedLocation.latitude.toFixed(4)}, {selectedLocation.longitude.toFixed(4)}
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Instructions overlay */}
                <div className="absolute top-4 left-4 bg-white bg-opacity-90 px-3 py-2 rounded-lg text-sm">
                  <p className="font-medium">Click anywhere on the map to select a location</p>
                </div>
              </div>
            </div>
            
            {/* Location details and confirm button */}
            {selectedLocation && (
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Selected Location:
                  </p>
                  <p className="text-sm text-gray-600">
                    Latitude: {selectedLocation.latitude.toFixed(6)}
                  </p>
                  <p className="text-sm text-gray-600">
                    Longitude: {selectedLocation.longitude.toFixed(6)}
                  </p>
                </div>
                <Button onClick={handleConfirmLocation} className="bg-blue-600 hover:bg-blue-700">
                  Use This Location
                </Button>
              </div>
            )}
            
            <div className="text-xs text-gray-500 text-center">
              <p>This is a simplified map for demonstration. Click anywhere to select coordinates.</p>
              <p>For production use, integrate with Google Maps, OpenStreetMap, or similar mapping service.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InteractiveMap;