import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { MapPin, Building, Zap, AlertCircle } from 'lucide-react';
import { Facility } from '@/types/portfolio';
import { toast } from 'sonner';

interface PortfolioGeographicMapProps {
  facilities: Facility[];
  onFacilitySelect: (facility: Facility) => void;
  selectedFacility?: Facility | null;
}

export const PortfolioGeographicMap: React.FC<PortfolioGeographicMapProps> = ({
  facilities,
  onFacilitySelect,
  selectedFacility
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const markers = useRef<mapboxgl.Marker[]>([]);
  const [mapboxToken, setMapboxToken] = useState<string>('');
  const [isTokenValid, setIsTokenValid] = useState(false);

  // Filter facilities that have location data
  const facilitiesWithLocation = facilities.filter(
    facility => facility.location_lat && facility.location_lon
  );

  useEffect(() => {
    // Check if we have a Mapbox token (would come from Supabase secrets in production)
    const token = 'pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw'; // Demo token
    if (token && token.startsWith('pk.')) {
      setMapboxToken(token);
      setIsTokenValid(true);
    }
  }, []);

  useEffect(() => {
    if (!mapContainer.current || !isTokenValid || !mapboxToken) return;

    // Initialize map
    mapboxgl.accessToken = mapboxToken;
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/light-v11',
      zoom: 2,
      center: [-95, 40], // Center of US
      pitch: 0,
    });

    // Add navigation controls
    map.current.addControl(
      new mapboxgl.NavigationControl({
        visualizePitch: true,
      }),
      'top-right'
    );

    // Cleanup function
    return () => {
      map.current?.remove();
    };
  }, [isTokenValid, mapboxToken]);

  useEffect(() => {
    if (!map.current || !isTokenValid) return;

    // Clear existing markers
    markers.current.forEach(marker => marker.remove());
    markers.current = [];

    if (facilitiesWithLocation.length === 0) return;

    // Add markers for each facility
    facilitiesWithLocation.forEach(facility => {
      if (!facility.location_lat || !facility.location_lon) return;

      // Create marker element
      const markerEl = document.createElement('div');
      markerEl.className = 'facility-marker';
      markerEl.style.cssText = `
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        cursor: pointer;
        transition: transform 0.2s;
        background-color: ${getMarkerColor(facility)};
      `;

      // Add hover effect
      markerEl.addEventListener('mouseenter', () => {
        markerEl.style.transform = 'scale(1.2)';
      });
      markerEl.addEventListener('mouseleave', () => {
        markerEl.style.transform = 'scale(1)';
      });

      // Create marker
      const marker = new mapboxgl.Marker(markerEl)
        .setLngLat([facility.location_lon, facility.location_lat])
        .addTo(map.current!);

      // Create popup
      const popup = new mapboxgl.Popup({
        offset: 25,
        closeButton: false,
        closeOnClick: false
      }).setHTML(`
        <div class="p-3 min-w-[200px]">
          <h3 class="font-semibold text-sm mb-1">${facility.name}</h3>
          <p class="text-xs text-gray-600 mb-2">${facility.facility_type}</p>
          ${facility.capacity_kw ? `<p class="text-xs"><strong>Capacity:</strong> ${facility.capacity_kw} kW</p>` : ''}
          ${facility.address ? `<p class="text-xs text-gray-500 mt-1">${facility.address}</p>` : ''}
          <div class="mt-2">
            <span class="inline-block px-2 py-1 text-xs rounded ${getStatusBadgeClass(facility.status)}">${facility.status}</span>
          </div>
        </div>
      `);

      // Add click event
      markerEl.addEventListener('click', () => {
        onFacilitySelect(facility);
      });

      // Show popup on hover
      markerEl.addEventListener('mouseenter', () => {
        popup.addTo(map.current!);
        marker.setPopup(popup);
      });

      markers.current.push(marker);
    });

    // Fit map to show all facilities
    if (facilitiesWithLocation.length > 1) {
      const bounds = new mapboxgl.LngLatBounds();
      facilitiesWithLocation.forEach(facility => {
        if (facility.location_lat && facility.location_lon) {
          bounds.extend([facility.location_lon, facility.location_lat]);
        }
      });
      map.current.fitBounds(bounds, { padding: 50 });
    } else if (facilitiesWithLocation.length === 1) {
      const facility = facilitiesWithLocation[0];
      map.current.setCenter([facility.location_lon!, facility.location_lat!]);
      map.current.setZoom(10);
    }
  }, [facilitiesWithLocation, onFacilitySelect, isTokenValid]);

  const getMarkerColor = (facility: Facility) => {
    switch (facility.status) {
      case 'operational': return '#10b981'; // green
      case 'construction': return '#3b82f6'; // blue
      case 'design': return '#f59e0b'; // orange
      case 'planning': return '#6b7280'; // gray
      case 'maintenance': return '#ef4444'; // red
      default: return '#6b7280';
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'operational': return 'bg-green-100 text-green-800';
      case 'construction': return 'bg-blue-100 text-blue-800';
      case 'design': return 'bg-orange-100 text-orange-800';
      case 'planning': return 'bg-gray-100 text-gray-800';
      case 'maintenance': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleTokenSubmit = () => {
    if (mapboxToken && mapboxToken.startsWith('pk.')) {
      setIsTokenValid(true);
      toast.success('Mapbox token validated successfully');
    } else {
      toast.error('Please enter a valid Mapbox public token (starts with pk.)');
    }
  };

  if (!isTokenValid) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center">
            <MapPin className="h-5 w-5 mr-2" />
            Portfolio Geographic Map
          </CardTitle>
          <CardDescription>
            Enter your Mapbox public token to visualize facility locations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <AlertCircle className="h-4 w-4 text-yellow-500" />
            <span className="text-sm text-muted-foreground">
              Get your token from <a href="https://mapbox.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">mapbox.com</a>
            </span>
          </div>
          <div className="flex space-x-2">
            <Input
              placeholder="pk.eyJ1IjoieW91cl91c2VybmFtZSIsImEiOiI..."
              value={mapboxToken}
              onChange={(e) => setMapboxToken(e.target.value)}
              className="flex-1"
            />
            <Button onClick={handleTokenSubmit}>
              Connect
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Map Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Building className="h-4 w-4 mr-2" />
              Mapped Facilities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{facilitiesWithLocation.length}</div>
            <p className="text-xs text-muted-foreground">
              of {facilities.length} total facilities
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Zap className="h-4 w-4 mr-2" />
              Total Capacity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {facilitiesWithLocation.reduce((sum, f) => sum + (f.capacity_kw || 0), 0).toFixed(1)}
              <span className="text-sm font-normal text-muted-foreground ml-1">kW</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-1">
              {['operational', 'construction', 'design', 'planning'].map(status => {
                const count = facilitiesWithLocation.filter(f => f.status === status).length;
                if (count === 0) return null;
                return (
                  <Badge key={status} className={getStatusBadgeClass(status) + ' text-xs'}>
                    {count} {status}
                  </Badge>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Geographic Spread</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm">
              <div>Active in multiple locations</div>
              <div className="text-xs text-muted-foreground mt-1">
                Click markers to view details
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Map */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <MapPin className="h-5 w-5 mr-2" />
            Portfolio Geographic Distribution
          </CardTitle>
          <CardDescription>
            Interactive map showing all facility locations with status indicators
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <div ref={mapContainer} className="w-full h-[500px] rounded-lg" />
            
            {facilitiesWithLocation.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center bg-muted/50 rounded-lg">
                <div className="text-center">
                  <MapPin className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground">
                    No facilities have location data yet
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Add coordinates to facilities to see them on the map
                  </p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Map Legend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { status: 'operational', color: '#10b981', label: 'Operational' },
              { status: 'construction', color: '#3b82f6', label: 'Under Construction' },
              { status: 'design', color: '#f59e0b', label: 'In Design' },
              { status: 'planning', color: '#6b7280', label: 'Planning' },
              { status: 'maintenance', color: '#ef4444', label: 'Maintenance' },
            ].map(({ status, color, label }) => (
              <div key={status} className="flex items-center space-x-2">
                <div
                  className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                  style={{ backgroundColor: color }}
                />
                <span className="text-sm">{label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};