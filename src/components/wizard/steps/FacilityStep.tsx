import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Building, ChevronLeft, ChevronRight } from 'lucide-react';

interface FacilityStepProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function FacilityStep({ data, onUpdate, onNext, onPrevious }: FacilityStepProps) {
  const [facilityName, setFacilityName] = useState(data.facility?.name || '');
  const [facilityType, setFacilityType] = useState(data.facility?.type || '');
  const [floorArea, setFloorArea] = useState(data.facility?.floorArea || '');
  const [occupancy, setOccupancy] = useState(data.facility?.occupancy || '');

  const handleNext = () => {
    onUpdate({
      ...data,
      facility: {
        name: facilityName,
        type: facilityType,
        floorArea: floorArea ? parseFloat(floorArea) : undefined,
        occupancy: occupancy ? parseInt(occupancy) : undefined
      }
    });
    onNext();
  };

  const canProceed = facilityName.trim() && facilityType;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="h-5 w-5" />
            Facility Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="facilityName">Facility Name *</Label>
                <Input
                  id="facilityName"
                  value={facilityName}
                  onChange={(e) => setFacilityName(e.target.value)}
                  placeholder="Enter facility name"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="facilityType">Facility Type *</Label>
                <Select value={facilityType} onValueChange={setFacilityType}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select facility type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="commercial">Commercial</SelectItem>
                    <SelectItem value="residential">Residential</SelectItem>
                    <SelectItem value="industrial">Industrial</SelectItem>
                    <SelectItem value="institutional">Institutional</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="floorArea">Floor Area (m²)</Label>
                <Input
                  id="floorArea"
                  type="number"
                  value={floorArea}
                  onChange={(e) => setFloorArea(e.target.value)}
                  placeholder="Enter floor area"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="occupancy">Occupancy</Label>
                <Input
                  id="occupancy"
                  type="number"
                  value={occupancy}
                  onChange={(e) => setOccupancy(e.target.value)}
                  placeholder="Number of occupants"
                  className="mt-1"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="border rounded-lg p-4 bg-muted">
                <h4 className="font-medium mb-3">Facility Characteristics</h4>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Building Type:</span> {facilityType || 'Not selected'}</p>
                  <p><span className="font-medium">Floor Area:</span> {floorArea ? `${floorArea} m²` : 'Not specified'}</p>
                  <p><span className="font-medium">Occupancy:</span> {occupancy || 'Not specified'}</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrevious} className="flex items-center gap-2">
          <ChevronLeft className="h-4 w-4" />
          Back to Location
        </Button>
        <Button 
          onClick={handleNext} 
          disabled={!canProceed}
          className="flex items-center gap-2"
        >
          Continue to Energy Model
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}