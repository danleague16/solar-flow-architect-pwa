import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPin, ChevronLeft, ChevronRight, Search } from 'lucide-react';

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

  const handleGeolocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setLatitude(position.coords.latitude.toString());
        setLongitude(position.coords.longitude.toString());
      });
    }
  };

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
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="address">Site Address</Label>
                <div className="flex gap-2 mt-1">
                  <Input
                    id="address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Enter site address"
                  />
                  <Button variant="outline" size="icon">
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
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
                    placeholder="40.7128"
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
                    placeholder="-74.0060"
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
                Use Current Location
              </Button>
            </div>

            <div className="border rounded-lg p-4 bg-muted">
              <h4 className="font-medium mb-3">Climate Preview</h4>
              {latitude && longitude ? (
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Coordinates:</span> {latitude}, {longitude}</p>
                  <p><span className="font-medium">Climate Zone:</span> Loading...</p>
                  <p><span className="font-medium">Solar Resource:</span> Loading...</p>
                  <p><span className="font-medium">Wind Resource:</span> Loading...</p>
                  <div className="mt-4 p-3 bg-background rounded border">
                    <p className="text-xs text-muted-foreground">
                      Climate data will be automatically fetched from NREL databases when you proceed.
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Enter coordinates to preview climate data
                </p>
              )}
            </div>
          </div>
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