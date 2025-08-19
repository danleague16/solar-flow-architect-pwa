import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Building, ChevronLeft, ChevronRight, Home, Users, Ruler, MapPin, Sparkles } from 'lucide-react';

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
    <div className="space-y-8 animate-in fade-in-50 duration-700">
      {/* Progress Indicator */}
      <div className="flex items-center justify-center mb-6">
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">✓</div>
          <div className="w-16 h-1 bg-green-500"></div>
          <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white text-sm font-semibold animate-pulse">2</div>
          <div className="w-16 h-1 bg-gray-300"></div>
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-500 text-sm font-semibold">3</div>
        </div>
      </div>

      <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-gray-50/50">
        <CardHeader className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-t-lg">
          <CardTitle className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <Building className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg">Facility Information</span>
              <p className="text-white/90 text-sm font-normal mt-1">Define your facility characteristics and specifications</p>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Fields Section */}
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="facilityName" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Home className="h-4 w-4 text-blue-500" />
                  Facility Name *
                </Label>
                <Input
                  id="facilityName"
                  value={facilityName}
                  onChange={(e) => setFacilityName(e.target.value)}
                  placeholder="Enter facility name"
                  className="h-12 border-2 border-gray-200 focus:border-blue-400 focus:ring-blue-400/20 transition-all duration-200 bg-white/80 backdrop-blur-sm"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="facilityType" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Building className="h-4 w-4 text-purple-500" />
                  Facility Type *
                </Label>
                <Select value={facilityType} onValueChange={setFacilityType}>
                  <SelectTrigger className="h-12 border-2 border-gray-200 focus:border-blue-400 focus:ring-blue-400/20 transition-all duration-200 bg-white/80 backdrop-blur-sm">
                    <SelectValue placeholder="Select facility type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="commercial">🏢 Commercial</SelectItem>
                    <SelectItem value="residential">🏠 Residential</SelectItem>
                    <SelectItem value="industrial">🏭 Industrial</SelectItem>
                    <SelectItem value="institutional">🏛️ Institutional</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="floorArea" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Ruler className="h-4 w-4 text-green-500" />
                  Floor Area (m²)
                </Label>
                <Input
                  id="floorArea"
                  type="number"
                  value={floorArea}
                  onChange={(e) => setFloorArea(e.target.value)}
                  placeholder="Enter floor area"
                  className="h-12 border-2 border-gray-200 focus:border-blue-400 focus:ring-blue-400/20 transition-all duration-200 bg-white/80 backdrop-blur-sm"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="occupancy" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Users className="h-4 w-4 text-orange-500" />
                  Occupancy
                </Label>
                <Input
                  id="occupancy"
                  type="number"
                  value={occupancy}
                  onChange={(e) => setOccupancy(e.target.value)}
                  placeholder="Number of occupants"
                  className="h-12 border-2 border-gray-200 focus:border-blue-400 focus:ring-blue-400/20 transition-all duration-200 bg-white/80 backdrop-blur-sm"
                />
              </div>
            </div>

            {/* Preview Section */}
            <div className="space-y-6">
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 p-6 border border-blue-200/50">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-purple-400/10 animate-pulse"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg text-white">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <h4 className="font-semibold text-gray-800">Facility Preview</h4>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg backdrop-blur-sm">
                      <span className="text-sm font-medium text-gray-600">Building Type:</span>
                      <span className="text-sm font-semibold text-gray-800">{facilityType || 'Not selected'}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg backdrop-blur-sm">
                      <span className="text-sm font-medium text-gray-600">Floor Area:</span>
                      <span className="text-sm font-semibold text-gray-800">{floorArea ? `${floorArea} m²` : 'Not specified'}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg backdrop-blur-sm">
                      <span className="text-sm font-medium text-gray-600">Occupancy:</span>
                      <span className="text-sm font-semibold text-gray-800">{occupancy || 'Not specified'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Facility Type Info */}
              {facilityType && (
                <div className="p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg border border-gray-200">
                  <h5 className="font-medium text-gray-800 mb-2">Facility Type Information</h5>
                  <p className="text-sm text-gray-600">
                    {facilityType === 'commercial' && 'Commercial buildings typically have higher energy demands during business hours with office equipment, lighting, and HVAC systems.'}
                    {facilityType === 'residential' && 'Residential facilities have consistent energy usage patterns with peak demands in the morning and evening hours.'}
                    {facilityType === 'industrial' && 'Industrial facilities often have high energy demands for manufacturing processes and equipment operation.'}
                    {facilityType === 'institutional' && 'Institutional buildings like schools and hospitals have specific energy requirements for specialized equipment and extended operating hours.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-4">
        <Button 
          variant="outline" 
          onClick={onPrevious} 
          className="group px-6 py-3 border-2 border-gray-300 hover:border-blue-400 hover:bg-blue-50 transition-all duration-300 rounded-xl"
        >
          <ChevronLeft className="h-4 w-4 mr-2 transition-transform duration-300 group-hover:-translate-x-1" />
          Back to Project Info
        </Button>
        <Button 
          onClick={handleNext} 
          disabled={!canProceed}
          className={`
            group relative overflow-hidden px-8 py-3 text-lg font-semibold rounded-xl transition-all duration-300 transform
            ${canProceed 
              ? 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl hover:scale-105' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }
          `}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <span className="relative z-10 flex items-center gap-3">
            Continue to Energy Model
            <ChevronRight className={`h-5 w-5 transition-transform duration-300 ${
              canProceed ? 'group-hover:translate-x-1' : ''
            }`} />
          </span>
        </Button>
      </div>
    </div>
  );
}