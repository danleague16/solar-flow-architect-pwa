import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DollarSign, ChevronLeft, ChevronRight } from 'lucide-react';

interface CostAnalysisStepProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function CostAnalysisStep({ data, onUpdate, onNext, onPrevious }: CostAnalysisStepProps) {
  const [equipmentCost, setEquipmentCost] = useState(data.costAnalysis?.equipmentCost || '');
  const [installationCost, setInstallationCost] = useState(data.costAnalysis?.installationCost || '');
  const [annualOMCost, setAnnualOMCost] = useState(data.costAnalysis?.annualOMCost || '');

  const handleNext = () => {
    onUpdate({
      ...data,
      costAnalysis: {
        equipmentCost: equipmentCost ? parseFloat(equipmentCost) : 0,
        installationCost: installationCost ? parseFloat(installationCost) : 0,
        annualOMCost: annualOMCost ? parseFloat(annualOMCost) : 0
      }
    });
    onNext();
  };

  const totalCost = (parseFloat(equipmentCost) || 0) + (parseFloat(installationCost) || 0);
  const canProceed = equipmentCost;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Cost Analysis
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="equipmentCost">Equipment Cost ($) *</Label>
                <Input
                  id="equipmentCost"
                  type="number"
                  step="1000"
                  value={equipmentCost}
                  onChange={(e) => setEquipmentCost(e.target.value)}
                  placeholder="Enter equipment cost"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="installationCost">Installation Cost ($)</Label>
                <Input
                  id="installationCost"
                  type="number"
                  step="1000"
                  value={installationCost}
                  onChange={(e) => setInstallationCost(e.target.value)}
                  placeholder="Enter installation cost"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="annualOMCost">Annual O&M Cost ($)</Label>
                <Input
                  id="annualOMCost"
                  type="number"
                  step="100"
                  value={annualOMCost}
                  onChange={(e) => setAnnualOMCost(e.target.value)}
                  placeholder="Annual operations & maintenance"
                  className="mt-1"
                />
              </div>
            </div>

            <div className="border rounded-lg p-4 bg-muted">
              <h4 className="font-medium mb-3">Cost Summary</h4>
              <div className="space-y-2 text-sm">
                <p><span className="font-medium">Equipment:</span> ${equipmentCost ? parseFloat(equipmentCost).toLocaleString() : '0'}</p>
                <p><span className="font-medium">Installation:</span> ${installationCost ? parseFloat(installationCost).toLocaleString() : '0'}</p>
                <p><span className="font-medium">Annual O&M:</span> ${annualOMCost ? parseFloat(annualOMCost).toLocaleString() : '0'}</p>
                <hr className="my-2" />
                <p><span className="font-medium">Total Capital:</span> ${totalCost.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrevious} className="flex items-center gap-2">
          <ChevronLeft className="h-4 w-4" />
          Back to Energy Model
        </Button>
        <Button 
          onClick={handleNext} 
          disabled={!canProceed}
          className="flex items-center gap-2"
        >
          Continue to Emissions
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}