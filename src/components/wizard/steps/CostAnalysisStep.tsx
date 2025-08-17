import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DollarSign, ChevronLeft, ChevronRight, Calculator } from 'lucide-react';
import { formatNaira, NIGERIA_ELECTRICITY_RATES } from '@/lib/currency';

interface CostAnalysisStepProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function CostAnalysisStep({ data, onUpdate, onNext, onPrevious }: CostAnalysisStepProps) {
  const [equipmentCost, setEquipmentCost] = useState(data.costAnalysis?.equipmentCost || '');
  const [installationCost, setInstallationCost] = useState(data.costAnalysis?.installationCost || '');
  const [softCosts, setSoftCosts] = useState(data.costAnalysis?.softCosts || '');
  const [annualOMCost, setAnnualOMCost] = useState(data.costAnalysis?.annualOMCost || '');
  const [electricityRate, setElectricityRate] = useState(data.costAnalysis?.electricityRate || NIGERIA_ELECTRICITY_RATES.COMMERCIAL.toString());

  const handleNext = () => {
    onUpdate({
      ...data,
      costAnalysis: {
        equipmentCost: equipmentCost ? parseFloat(equipmentCost) : 0,
        installationCost: installationCost ? parseFloat(installationCost) : 0,
        softCosts: softCosts ? parseFloat(softCosts) : 0,
        annualOMCost: annualOMCost ? parseFloat(annualOMCost) : 0,
        electricityRate: electricityRate ? parseFloat(electricityRate) : NIGERIA_ELECTRICITY_RATES.COMMERCIAL
      }
    });
    onNext();
  };

  const totalCapitalCost = (parseFloat(equipmentCost) || 0) + 
                           (parseFloat(installationCost) || 0) + 
                           (parseFloat(softCosts) || 0);
  const canProceed = equipmentCost;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            Cost Analysis (Nigerian Naira)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="equipmentCost">Equipment Cost (₦) *</Label>
                <Input
                  id="equipmentCost"
                  type="number"
                  step="100000"
                  value={equipmentCost}
                  onChange={(e) => setEquipmentCost(e.target.value)}
                  placeholder="Enter equipment cost in Naira"
                  className="mt-1"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Includes solar panels, inverters, mounting systems
                </p>
              </div>
              
              <div>
                <Label htmlFor="installationCost">Installation Cost (₦)</Label>
                <Input
                  id="installationCost"
                  type="number"
                  step="50000"
                  value={installationCost}
                  onChange={(e) => setInstallationCost(e.target.value)}
                  placeholder="Enter installation cost"
                  className="mt-1"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Labor, electrical work, commissioning
                </p>
              </div>

              <div>
                <Label htmlFor="softCosts">Soft Costs (₦)</Label>
                <Input
                  id="softCosts"
                  type="number"
                  step="25000"
                  value={softCosts}
                  onChange={(e) => setSoftCosts(e.target.value)}
                  placeholder="Engineering, permits, etc."
                  className="mt-1"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Engineering, permits, inspections, documentation
                </p>
              </div>

              <div>
                <Label htmlFor="annualOMCost">Annual O&M Cost (₦)</Label>
                <Input
                  id="annualOMCost"
                  type="number"
                  step="10000"
                  value={annualOMCost}
                  onChange={(e) => setAnnualOMCost(e.target.value)}
                  placeholder="Annual operations & maintenance"
                  className="mt-1"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Cleaning, monitoring, minor repairs
                </p>
              </div>

              <div>
                <Label htmlFor="electricityRate">Electricity Rate (₦/kWh)</Label>
                <Input
                  id="electricityRate"
                  type="number"
                  step="1"
                  value={electricityRate}
                  onChange={(e) => setElectricityRate(e.target.value)}
                  placeholder="Current electricity rate"
                  className="mt-1"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Current: Residential {formatNaira(NIGERIA_ELECTRICITY_RATES.RESIDENTIAL)}, 
                  Commercial {formatNaira(NIGERIA_ELECTRICITY_RATES.COMMERCIAL)}, 
                  Industrial {formatNaira(NIGERIA_ELECTRICITY_RATES.INDUSTRIAL)} per kWh
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="border rounded-lg p-4 bg-primary/5">
                <h4 className="font-medium mb-3 text-primary">Professional Cost Summary</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="font-medium">Equipment:</span>
                    <span className="text-primary font-semibold">
                      {formatNaira(parseFloat(equipmentCost) || 0)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Installation:</span>
                    <span className="text-primary font-semibold">
                      {formatNaira(parseFloat(installationCost) || 0)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Soft Costs:</span>
                    <span className="text-primary font-semibold">
                      {formatNaira(parseFloat(softCosts) || 0)}
                    </span>
                  </div>
                  <hr className="my-2 border-primary/20" />
                  <div className="flex justify-between text-lg">
                    <span className="font-bold">Total Capital:</span>
                    <span className="text-primary font-bold">
                      {formatNaira(totalCapitalCost)}
                    </span>
                  </div>
                  <hr className="my-2 border-primary/20" />
                  <div className="flex justify-between">
                    <span className="font-medium">Annual O&M:</span>
                    <span className="text-orange-600 font-semibold">
                      {formatNaira(parseFloat(annualOMCost) || 0)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Electricity Rate:</span>
                    <span className="text-green-600 font-semibold">
                      {formatNaira(parseFloat(electricityRate) || NIGERIA_ELECTRICITY_RATES.COMMERCIAL)}/kWh
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-muted/50 rounded-lg">
                <h5 className="font-medium mb-2">Cost Benchmarks (Nigeria)</h5>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>• Typical solar cost: ₦800-1,200 per watt installed</p>
                  <p>• O&M costs: 1-2% of capital cost annually</p>
                  <p>• Soft costs: 15-25% of total project cost</p>
                  <p>• Grid electricity costs rising ~10% annually</p>
                </div>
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