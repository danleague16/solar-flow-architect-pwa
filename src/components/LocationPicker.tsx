import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MapPin, Search, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface LocationData {
  lat: number;
  lon: number;
  address?: string;
  elevation?: number;
  timezone?: number;
}

interface LocationPickerProps {
  onLocationSelect: (location: LocationData) => void;
  selectedLocation?: LocationData | null;
}

export const LocationPicker: React.FC<LocationPickerProps> = ({
  onLocationSelect,
  selectedLocation
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [address, setAddress] = useState('');
  const [coordinates, setCoordinates] = useState({ lat: '', lon: '' });
  const { toast } = useToast();

  const handleAddressSearch = useCallback(async () => {
    if (!address.trim()) {
      toast({
        title: "Address Required",
        description: "Please enter an address to search for",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    try {
      // Use a free geocoding service (Nominatim - OpenStreetMap)
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1`
      );
      
      if (!response.ok) {
        throw new Error('Failed to search for location');
      }
      
      const data = await response.json();
      
      if (data.length === 0) {
        toast({
          title: "Location Not Found",
          description: "Could not find the specified address. Please try a different search.",
          variant: "destructive"
        });
        return;
      }
      
      const location = {
        lat: parseFloat(data[0].lat),
        lon: parseFloat(data[0].lon),
        address: data[0].display_name
      };
      
      onLocationSelect(location);
      setCoordinates({ lat: location.lat.toString(), lon: location.lon.toString() });
      
      toast({
        title: "Location Found",
        description: `Selected: ${location.address}`,
      });
    } catch (error) {
      console.error('Error searching for location:', error);
      toast({
        title: "Search Error",
        description: "Failed to search for location. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  }, [address, onLocationSelect, toast]);

  const handleCoordinateSelect = useCallback(() => {
    const lat = parseFloat(coordinates.lat);
    const lon = parseFloat(coordinates.lon);
    
    if (isNaN(lat) || isNaN(lon)) {
      toast({
        title: "Invalid Coordinates",
        description: "Please enter valid latitude and longitude values",
        variant: "destructive"
      });
      return;
    }
    
    if (lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      toast({
        title: "Invalid Range",
        description: "Latitude must be between -90 and 90, longitude between -180 and 180",
        variant: "destructive"
      });
      return;
    }
    
    const location = {
      lat,
      lon,
      address: `${lat.toFixed(4)}, ${lon.toFixed(4)}`
    };
    
    onLocationSelect(location);
    
    toast({
      title: "Location Set",
      description: `Coordinates: ${lat.toFixed(4)}, ${lon.toFixed(4)}`,
    });
  }, [coordinates, onLocationSelect, toast]);

  const handleCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) {
      toast({
        title: "Geolocation Not Supported",
        description: "Your browser doesn't support location services",
        variant: "destructive"
      });
      return;
    }

    // Check if we're in a secure context (HTTPS or localhost)
    if (!window.isSecureContext && window.location.protocol !== 'http:') {
      toast({
        title: "Secure Context Required",
        description: "Location services require HTTPS. Please use coordinates instead.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const location = {
          lat: position.coords.latitude,
          lon: position.coords.longitude,
          address: `Current Location (${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)})`
        };
        
        onLocationSelect(location);
        setCoordinates({ 
          lat: location.lat.toString(), 
          lon: location.lon.toString() 
        });
        setIsLoading(false);
        
        toast({
          title: "Location Found",
          description: "Using your current location",
        });
      },
      (error) => {
        console.error('Geolocation error:', error);
        setIsLoading(false);
        
        let errorMessage = "Failed to get your current location.";
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Location access denied. Please enable location permissions and try again.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information unavailable. Please try using coordinates instead.";
            break;
          case error.TIMEOUT:
            errorMessage = "Location request timed out. Please try again or use coordinates.";
            break;
        }
        
        toast({
          title: "Location Error",
          description: errorMessage,
          variant: "destructive"
        });
      },
      {
        enableHighAccuracy: false, // Reduce accuracy for better compatibility
        timeout: 15000, // Increase timeout
        maximumAge: 300000 // Allow cached position up to 5 minutes
      }
    );
  }, [onLocationSelect, toast]);

  return (
    <Card className="border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-primary" />
          Project Location
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current Selection Display */}
        {selectedLocation && (
          <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
            <h4 className="font-medium text-accent-foreground mb-2">Selected Location</h4>
            <p className="text-sm text-muted-foreground">{selectedLocation.address}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {selectedLocation.lat.toFixed(4)}, {selectedLocation.lon.toFixed(4)}
              {selectedLocation.elevation && ` • ${selectedLocation.elevation}m elevation`}
            </p>
          </div>
        )}

        {/* Address Search */}
        <div className="space-y-2">
          <Label htmlFor="address-search">Search by Address</Label>
          <div className="flex gap-2">
            <Input
              id="address-search"
              placeholder="Enter city, state, or full address..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddressSearch()}
              className="flex-1"
            />
            <Button 
              onClick={handleAddressSearch}
              disabled={isLoading}
              size="icon"
              variant="outline"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Coordinate Input */}
        <div className="space-y-3">
          <Label>Or Enter Coordinates</Label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label htmlFor="latitude" className="text-xs">Latitude</Label>
              <Input
                id="latitude"
                placeholder="40.7128"
                value={coordinates.lat}
                onChange={(e) => setCoordinates(prev => ({ ...prev, lat: e.target.value }))}
                type="number"
                step="any"
              />
            </div>
            <div>
              <Label htmlFor="longitude" className="text-xs">Longitude</Label>
              <Input
                id="longitude"
                placeholder="-74.0060"
                value={coordinates.lon}
                onChange={(e) => setCoordinates(prev => ({ ...prev, lon: e.target.value }))}
                type="number"
                step="any"
              />
            </div>
          </div>
          <Button 
            onClick={handleCoordinateSelect}
            variant="outline"
            className="w-full"
          >
            Use Coordinates
          </Button>
        </div>

        {/* Current Location */}
        <Button 
          onClick={handleCurrentLocation}
          disabled={isLoading}
          variant="secondary"
          className="w-full"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Getting Location...
            </>
          ) : (
            <>
              <MapPin className="mr-2 h-4 w-4" />
              Use Current Location
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
};