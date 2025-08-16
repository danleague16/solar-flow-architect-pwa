import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Zap, ChevronLeft, ChevronRight } from 'lucide-react';

interface EnergyModelStepProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function EnergyModelStep({ data, onUpdate, onNext, onPrevious }: EnergyModelStepProps) {
  const [systemCapacity, setSystemCapacity] = useState(data.energyModel?.systemCapacityKw || '');
  const [systemEfficiency, setSystemEfficiency] = useState(data.energyModel?.systemEfficiency || '85');

  const handleNext = () => {
    onUpdate({
      ...data,
      energyModel: {
        systemCapacityKw: systemCapacity ? parseFloat(systemCapacity) : undefined,
        systemEfficiency: systemEfficiency ? parseFloat(systemEfficiency) : undefined
      }
    });
    onNext();
  };

  const canProceed = systemCapacity;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Energy System Design
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="systemCapacity">System Capacity (kW) *</Label>
                <Input
                  id="systemCapacity"
                  type="number"
                  step="0.1"
                  value={systemCapacity}
                  onChange={(e) => setSystemCapacity(e.target.value)}
                  placeholder="Enter system capacity"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="systemEfficiency">System Efficiency (%)</Label>
                <Input
                  id="systemEfficiency"
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  value={systemEfficiency}
                  onChange={(e) => setSystemEfficiency(e.target.value)}
                  placeholder="System efficiency"
                  className="mt-1"
                />
              </div>
            </div>

            <div className="border rounded-lg p-4 bg-muted">
              <h4 className="font-medium mb-3">Energy Estimates</h4>
              {systemCapacity ? (
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Annual Generation:</span> ~{Math.round(parseFloat(systemCapacity) * 1200)} kWh</p>
                  <p><span className="font-medium">Monthly Average:</span> ~{Math.round(parseFloat(systemCapacity) * 100)} kWh</p>
                  <p><span className="font-medium">Capacity Factor:</span> ~15%</p>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Enter system capacity to see estimates</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrevious} className="flex items-center gap-2">
          <ChevronLeft className="h-4 w-4" />
          Back to Facility
        </Button>
        <Button 
          onClick={handleNext} 
          disabled={!canProceed}
          className="flex items-center gap-2"
        >
          Continue to Cost Analysis
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}