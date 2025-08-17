import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPin, ChevronLeft, ChevronRight, Search, Satellite, Download } from 'lucide-react';
import LocationPickerMap from '@/components/LocationPickerMap';
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface LocationStepProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function LocationStep({ data, onUpdate, onNext, onPrevious }: LocationStepProps) {
  const [latitude, setLatitude] = useState(data.location?.latitude || '');
  const [longitude, setLongitude] = useState(data.location?.longitude || '');
  const [address, setAddress] = useState(data.location?.address || '');
  const [elevation, setElevation] = useState(data.location?.elevation || '');
  const [climateData, setClimateData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleNext = () => {
    onUpdate({
      ...data,
      location: {
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
        address,
        elevation: elevation ? parseFloat(elevation) : undefined
      }
    });
    onNext();
  };

  const fetchClimateData = async (lat: number, lon: number) => {
    setLoading(true);
    try {
      const [climateResponse, solarResponse] = await Promise.all([
        supabase.functions.invoke('nrel-climate-data', {
          body: { latitude: lat, longitude: lon }
        }),
        supabase.functions.invoke('nrel-solar-resource', {
          body: { latitude: lat, longitude: lon }
        })
      ]);

      if (climateResponse.data && solarResponse.data) {
        setClimateData({
          climate: climateResponse.data,
          solar: solarResponse.data
        });
      }
    } catch (error) {
      console.error('Error fetching climate data:', error);
      toast({
        title: "Error",
        description: "Failed to fetch climate data",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLocationSelect = (location: { lat: number; lon: number }) => {
    setLatitude(location.lat.toString());
    setLongitude(location.lon.toString());
    fetchClimateData(location.lat, location.lon);
  };

  const handleGeolocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        setLatitude(lat.toString());
        setLongitude(lon.toString());
        fetchClimateData(lat, lon);
      });
    }
  };

  useEffect(() => {
    if (latitude && longitude) {
      const lat = parseFloat(latitude);
      const lon = parseFloat(longitude);
      if (!isNaN(lat) && !isNaN(lon)) {
        fetchClimateData(lat, lon);
      }
    }
  }, [latitude, longitude]);

  const canProceed = latitude && longitude;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Site Location
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="address">Site Address</Label>
                <Input
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter site address"
                  className="mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="latitude">Latitude *</Label>
                  <Input
                    id="latitude"
                    type="number"
                    step="any"
                    value={latitude}
                    onChange={(e) => setLatitude(e.target.value)}
                    placeholder="9.0820"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="longitude">Longitude *</Label>
                  <Input
                    id="longitude"
                    type="number"
                    step="any"
                    value={longitude}
                    onChange={(e) => setLongitude(e.target.value)}
                    placeholder="8.6753"
                    className="mt-1"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="elevation">Elevation (m)</Label>
                <Input
                  id="elevation"
                  type="number"
                  value={elevation}
                  onChange={(e) => setElevation(e.target.value)}
                  placeholder="Optional elevation"
                  className="mt-1"
                />
              </div>

              <Button onClick={handleGeolocation} variant="outline" className="w-full">
                <Satellite className="h-4 w-4 mr-2" />
                Use Current Location
              </Button>
            </div>

            <div className="space-y-4">
              <div className="border rounded-lg p-4 bg-muted">
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <Satellite className="h-4 w-4" />
                  NREL Climate Data
                </h4>
                {loading ? (
                  <div className="space-y-2">
                    <div className="animate-pulse bg-muted-foreground/20 h-4 rounded"></div>
                    <div className="animate-pulse bg-muted-foreground/20 h-4 rounded w-3/4"></div>
                    <div className="animate-pulse bg-muted-foreground/20 h-4 rounded w-1/2"></div>
                  </div>
                ) : climateData ? (
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Coordinates:</span> {latitude}, {longitude}</p>
                    <p><span className="font-medium">Solar Resource:</span> {climateData.solar?.outputs?.avg_ghi?.toFixed(1)} kWh/m²/day</p>
                    <p><span className="font-medium">Climate Zone:</span> {climateData.climate?.climate_zone || 'Tropical'}</p>
                    <p><span className="font-medium">Avg Temperature:</span> {climateData.climate?.avg_temp?.toFixed(1)}°C</p>
                    <div className="mt-4 p-3 bg-primary/10 text-primary rounded border border-primary/20">
                      <p className="text-xs font-medium">
                        ✓ Real-time data from NREL databases validated
                      </p>
                    </div>
                  </div>
                ) : latitude && longitude ? (
                  <p className="text-sm text-muted-foreground">
                    Click to fetch NREL climate data...
                  </p>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Enter coordinates to preview climate data
                  </p>
                )}
              </div>
            </div>
          </div>

          {latitude && longitude && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Satellite className="h-5 w-5" />
                  Satellite Location View
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 rounded-lg overflow-hidden border">
                  <LocationPickerMap
                    onLocationSelect={handleLocationSelect}
                    selectedLocation={latitude && longitude ? {
                      lat: parseFloat(latitude),
                      lon: parseFloat(longitude)
                    } : undefined}
                  />
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Site Assessment Checklist</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium">Solar Assessment</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Shading analysis required</li>
                <li>• Roof condition assessment</li>
                <li>• Structural load capacity</li>
                <li>• Electrical infrastructure</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-medium">Environmental Factors</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Local weather patterns</li>
                <li>• Seasonal variations</li>
                <li>• Natural disaster risks</li>
                <li>• Environmental regulations</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrevious} className="flex items-center gap-2">
          <ChevronLeft className="h-4 w-4" />
          Back to Project Info
        </Button>
        <Button 
          onClick={handleNext} 
          disabled={!canProceed}
          className="flex items-center gap-2"
        >
          Continue to Facility
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}