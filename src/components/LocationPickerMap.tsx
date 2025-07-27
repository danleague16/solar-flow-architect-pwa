import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { MapPin, AlertCircle } from 'lucide-react';

interface LocationPickerMapProps {
  onLocationSelect: (location: { lat: number; lon: number }) => void;
  selectedLocation?: { lat: number; lon: number } | null;
}

const LocationPickerMap: React.FC<LocationPickerMapProps> = ({ 
  onLocationSelect, 
  selectedLocation 
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const marker = useRef<mapboxgl.Marker | null>(null);
  const [mapboxToken, setMapboxToken] = useState('pk.eyJ1IjoiZGFubGVhZ3VlMTYiLCJhIjoiY21iamF0ZGc1MGF0bjJtcXdrMmRkeHgyeiJ9.tfpNrXZyuj83PwTeNaqgOw');
  const [isTokenValid, setIsTokenValid] = useState(true);

  // Initialize map when token is provided
  useEffect(() => {
    if (!mapContainer.current || !mapboxToken) return;

    try {
      mapboxgl.accessToken = mapboxToken;
      
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/light-v11',
        center: [8.6753, 9.0765], // Center on Nigeria
        zoom: 5.5,
      });

      // Add navigation controls
      map.current.addControl(
        new mapboxgl.NavigationControl(),
        'top-right'
      );

      // Add click handler to select location
      map.current.on('click', (e) => {
        const { lng, lat } = e.lngLat;
        onLocationSelect({ lat, lon: lng });
        
        // Remove existing marker and add new one
        if (marker.current) {
          marker.current.remove();
        }
        
        marker.current = new mapboxgl.Marker({
          color: '#3b82f6',
          draggable: true
        })
          .setLngLat([lng, lat])
          .addTo(map.current!);

        // Handle marker drag
        marker.current.on('dragend', () => {
          const lngLat = marker.current!.getLngLat();
          onLocationSelect({ lat: lngLat.lat, lon: lngLat.lng });
        });
      });

      setIsTokenValid(true);

      // Add existing marker if location is provided
      if (selectedLocation) {
        marker.current = new mapboxgl.Marker({
          color: '#3b82f6',
          draggable: true
        })
          .setLngLat([selectedLocation.lon, selectedLocation.lat])
          .addTo(map.current);
      }

    } catch (error) {
      console.error('Error initializing map:', error);
      setIsTokenValid(false);
    }

    // Cleanup
    return () => {
      if (map.current) {
        map.current.remove();
      }
    };
  }, [mapboxToken, onLocationSelect]);

  // Update marker position when selectedLocation changes
  useEffect(() => {
    if (map.current && marker.current && selectedLocation) {
      marker.current.setLngLat([selectedLocation.lon, selectedLocation.lat]);
      map.current.flyTo({ 
        center: [selectedLocation.lon, selectedLocation.lat],
        zoom: 10
      });
    }
  }, [selectedLocation]);

  const handleTokenSubmit = () => {
    if (mapboxToken.trim()) {
      // Token will be validated when map initializes
      setIsTokenValid(false);
    }
  };

  if (!isTokenValid) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <MapPin className="h-5 w-5 mr-2" />
            Location Picker - Setup Required
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start">
              <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 mr-2" />
              <div className="text-sm">
                <p className="text-blue-800 font-medium mb-1">Mapbox Token Required</p>
                <p className="text-blue-700">
                  To display the map, please enter your Mapbox public token. You can get one free at{' '}
                  <a 
                    href="https://mapbox.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="underline font-medium"
                  >
                    mapbox.com
                  </a>
                </p>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="mapbox-token">Mapbox Public Token</Label>
            <div className="flex space-x-2">
              <Input
                id="mapbox-token"
                type="password"
                placeholder="pk.eyJ1..."
                value={mapboxToken}
                onChange={(e) => setMapboxToken(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleTokenSubmit()}
              />
              <Button onClick={handleTokenSubmit} disabled={!mapboxToken.trim()}>
                Load Map
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground">
        Click on the map to select a location for energy analysis
        {selectedLocation && (
          <span className="block mt-1 font-medium">
            Selected: {selectedLocation.lat.toFixed(4)}, {selectedLocation.lon.toFixed(4)}
          </span>
        )}
      </div>
      <div 
        ref={mapContainer} 
        className="w-full h-96 rounded-lg border border-border"
        style={{ minHeight: '384px' }}
      />
    </div>
  );
};

export default LocationPickerMap;