import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Leaf, ChevronLeft, ChevronRight } from 'lucide-react';

interface EmissionsStepProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function EmissionsStep({ data, onUpdate, onNext, onPrevious }: EmissionsStepProps) {
  const [baselineEmissions, setBaselineEmissions] = useState(data.emissionsAnalysis?.baselineEmissions || '');
  const [emissionFactor, setEmissionFactor] = useState(data.emissionsAnalysis?.emissionFactor || '0.5');

  const handleNext = () => {
    onUpdate({
      ...data,
      emissionsAnalysis: {
        baselineEmissions: baselineEmissions ? parseFloat(baselineEmissions) : 0,
        emissionFactor: emissionFactor ? parseFloat(emissionFactor) : 0.5
      }
    });
    onNext();
  };

  const annualReduction = data.energyModel?.systemCapacityKw ? 
    (data.energyModel.systemCapacityKw * 1200 * (parseFloat(emissionFactor) || 0.5)) / 1000 : 0;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Leaf className="h-5 w-5" />
            Environmental Impact
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="baselineEmissions">Baseline Emissions (tons CO₂/year)</Label>
                <Input
                  id="baselineEmissions"
                  type="number"
                  step="0.1"
                  value={baselineEmissions}
                  onChange={(e) => setBaselineEmissions(e.target.value)}
                  placeholder="Current annual emissions"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="emissionFactor">Grid Emission Factor (kg CO₂/kWh)</Label>
                <Input
                  id="emissionFactor"
                  type="number"
                  step="0.01"
                  value={emissionFactor}
                  onChange={(e) => setEmissionFactor(e.target.value)}
                  placeholder="Local grid emission factor"
                  className="mt-1"
                />
              </div>
            </div>

            <div className="border rounded-lg p-4 bg-muted">
              <h4 className="font-medium mb-3">Emission Reductions</h4>
              <div className="space-y-2 text-sm">
                <p><span className="font-medium">Annual Reduction:</span> {annualReduction.toFixed(1)} tons CO₂</p>
                <p><span className="font-medium">25-Year Total:</span> {(annualReduction * 25).toFixed(0)} tons CO₂</p>
                <p><span className="font-medium">Equivalent:</span> {Math.round(annualReduction * 2.5)} trees planted</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrevious} className="flex items-center gap-2">
          <ChevronLeft className="h-4 w-4" />
          Back to Cost Analysis
        </Button>
        <Button onClick={handleNext} className="flex items-center gap-2">
          Continue to Financial Analysis
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}