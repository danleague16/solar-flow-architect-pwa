import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  MapPin, 
  Search, 
  Navigation, 
  Map, 
  Loader2, 
  CheckCircle, 
  AlertCircle,
  Globe
} from 'lucide-react';
import InteractiveMap from './InteractiveMap';

export interface LocationData {
  latitude: number;
  longitude: number;
  address?: string;
  method: 'search' | 'gps' | 'map' | 'manual';
}

interface EnhancedLocationPickerProps {
  onLocationSelect: (location: LocationData) => void;
  initialLocation?: LocationData;
}

interface GeolocationError {
  code: number;
  message: string;
}

export const EnhancedLocationPicker: React.FC<EnhancedLocationPickerProps> = ({
  onLocationSelect,
  initialLocation
}) => {
  const [selectedMethod, setSelectedMethod] = useState<string>('search');
  const [searchQuery, setSearchQuery] = useState('');
  const [latitude, setLatitude] = useState(initialLocation?.latitude?.toString() || '');
  const [longitude, setLongitude] = useState(initialLocation?.longitude?.toString() || '');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentLocation, setCurrentLocation] = useState<LocationData | null>(initialLocation || null);
  const [gpsStatus, setGpsStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleMapLocationSelect = (lat: number, lng: number) => {
    const location: LocationData = {
      latitude: lat,
      longitude: lng,
      address: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
      method: 'map'
    };
    setCurrentLocation(location);
    setLatitude(lat.toString());
    setLongitude(lng.toString());
    onLocationSelect(location);
  };
  const mapRef = useRef<HTMLDivElement>(null);

  const locationMethods = [
    {
      id: 'search',
      title: 'Search Location',
      description: 'Search for a specific address or place name',
      icon: <Search className="h-5 w-5" />,
      color: 'bg-blue-500'
    },
    {
      id: 'gps',
      title: 'Current Location',
      description: 'Use your device\'s GPS to get current location',
      icon: <Navigation className="h-5 w-5" />,
      color: 'bg-green-500'
    },
    {
      id: 'map',
      title: 'Interactive Map',
      description: 'Click on a map to select location',
      icon: <Map className="h-5 w-5" />,
      color: 'bg-purple-500'
    },
    {
      id: 'manual',
      title: 'Manual Entry',
      description: 'Enter latitude and longitude coordinates',
      icon: <Globe className="h-5 w-5" />,
      color: 'bg-orange-500'
    }
  ];

  const handleSearchLocation = async () => {
    if (!searchQuery.trim()) {
      setError('Please enter a location to search');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Using a simple geocoding approach with OpenStreetMap Nominatim
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&limit=1`
      );
      
      if (!response.ok) {
        throw new Error('Failed to search location');
      }

      const data = await response.json();
      
      if (data.length === 0) {
        throw new Error('Location not found. Please try a different search term.');
      }

      const result = data[0];
      const location: LocationData = {
        latitude: parseFloat(result.lat),
        longitude: parseFloat(result.lon),
        address: result.display_name,
        method: 'search'
      };

      setCurrentLocation(location);
      onLocationSelect(location);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search location');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser');
      return;
    }

    setGpsStatus('loading');
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const location: LocationData = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          address: 'Current GPS Location',
          method: 'gps'
        };

        setCurrentLocation(location);
        setLatitude(location.latitude.toString());
        setLongitude(location.longitude.toString());
        onLocationSelect(location);
        setGpsStatus('success');
      },
      (error: GeolocationError) => {
        let errorMessage = 'Failed to get current location';
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied. Please enable location permissions.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information is unavailable.';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location request timed out.';
            break;
        }
        
        setError(errorMessage);
        setGpsStatus('error');
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    );
  };

  const handleManualEntry = () => {
    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);

    if (isNaN(lat) || isNaN(lng)) {
      setError('Please enter valid latitude and longitude values');
      return;
    }

    if (lat < -90 || lat > 90) {
      setError('Latitude must be between -90 and 90 degrees');
      return;
    }

    if (lng < -180 || lng > 180) {
      setError('Longitude must be between -180 and 180 degrees');
      return;
    }

    const location: LocationData = {
      latitude: lat,
      longitude: lng,
      address: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
      method: 'manual'
    };

    setCurrentLocation(location);
    onLocationSelect(location);
    setError(null);
  };

  const handleMapClick = (event: React.MouseEvent<HTMLDivElement>) => {
    // This is a simplified map click handler
    // In a real implementation, you would integrate with a mapping library like Leaflet or Google Maps
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    // Convert pixel coordinates to lat/lng (simplified calculation)
    const lat = 90 - (y / rect.height) * 180;
    const lng = (x / rect.width) * 360 - 180;

    const location: LocationData = {
      latitude: lat,
      longitude: lng,
      address: `Map Selection: ${lat.toFixed(4)}, ${lng.toFixed(4)}`,
      method: 'map'
    };

    setCurrentLocation(location);
    setLatitude(lat.toString());
    setLongitude(lng.toString());
    onLocationSelect(location);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Select Your Location
        </h2>
        <p className="text-gray-600">
          Choose how you want to specify the location for analysis
        </p>
      </div>

      {/* Method Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {locationMethods.map((method) => (
          <Card 
            key={method.id}
            className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
              selectedMethod === method.id 
                ? 'ring-2 ring-blue-500 bg-blue-50' 
                : 'hover:bg-gray-50'
            }`}
            onClick={() => setSelectedMethod(method.id)}
          >
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg text-white ${method.color}`}>
                  {method.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-sm">{method.title}</h3>
                  <p className="text-xs text-gray-600 mt-1">{method.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Method-specific Content */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            {locationMethods.find(m => m.id === selectedMethod)?.icon}
            <span>{locationMethods.find(m => m.id === selectedMethod)?.title}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {selectedMethod === 'search' && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="search-input">Search for a location</Label>
                <div className="flex space-x-2 mt-1">
                  <Input
                    id="search-input"
                    placeholder="Enter city, address, or landmark..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearchLocation()}
                  />
                  <Button 
                    onClick={handleSearchLocation} 
                    disabled={isLoading}
                    className="px-6"
                  >
                    {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </div>
          )}

          {selectedMethod === 'gps' && (
            <div className="space-y-4">
              <div className="text-center">
                <Button 
                  onClick={handleGetCurrentLocation} 
                  disabled={gpsStatus === 'loading'}
                  className="w-full"
                >
                  {gpsStatus === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Getting Location...
                    </>
                  ) : (
                    <>
                      <Navigation className="h-4 w-4 mr-2" />
                      Get Current Location
                    </>
                  )}
                </Button>
                
                {gpsStatus === 'success' && (
                  <div className="flex items-center justify-center mt-2 text-green-600">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    <span className="text-sm">Location obtained successfully</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {selectedMethod === 'map' && (
            <div className="space-y-4">
              <div>
                <Label>Click on the map to select location</Label>
                <InteractiveMap
                  onLocationSelect={handleMapLocationSelect}
                  initialLatitude={currentLocation?.latitude}
                  initialLongitude={currentLocation?.longitude}
                />
              </div>
            </div>
          )}

          {selectedMethod === 'manual' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="latitude">Latitude</Label>
                  <Input
                    id="latitude"
                    type="number"
                    step="any"
                    placeholder="e.g., 40.7128"
                    value={latitude}
                    onChange={(e) => setLatitude(e.target.value)}
                  />
                  <p className="text-xs text-gray-500 mt-1">Range: -90 to 90</p>
                </div>
                <div>
                  <Label htmlFor="longitude">Longitude</Label>
                  <Input
                    id="longitude"
                    type="number"
                    step="any"
                    placeholder="e.g., -74.0060"
                    value={longitude}
                    onChange={(e) => setLongitude(e.target.value)}
                  />
                  <p className="text-xs text-gray-500 mt-1">Range: -180 to 180</p>
                </div>
              </div>
              <Button onClick={handleManualEntry} className="w-full">
                <MapPin className="h-4 w-4 mr-2" />
                Set Location
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Error Display */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Current Location Display */}
      {currentLocation && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-500 text-white rounded-lg">
                <CheckCircle className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-green-800">Location Selected</h3>
                <p className="text-sm text-green-700">
                  {currentLocation.address || `${currentLocation.latitude.toFixed(4)}, ${currentLocation.longitude.toFixed(4)}`}
                </p>
                <div className="flex space-x-4 mt-2">
                  <Badge variant="outline" className="text-xs">
                    Lat: {currentLocation.latitude.toFixed(4)}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    Lng: {currentLocation.longitude.toFixed(4)}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    Method: {currentLocation.method}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default EnhancedLocationPicker;