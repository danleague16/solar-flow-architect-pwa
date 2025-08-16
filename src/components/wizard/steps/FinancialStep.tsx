import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, ChevronLeft, ChevronRight } from 'lucide-react';

interface FinancialStepProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function FinancialStep({ data, onUpdate, onNext, onPrevious }: FinancialStepProps) {
  // Calculate financial metrics based on previous data
  const systemCapacity = data.energyModel?.systemCapacityKw || 0;
  const totalCost = (data.costAnalysis?.equipmentCost || 0) + (data.costAnalysis?.installationCost || 0);
  const annualGeneration = systemCapacity * 1200; // Estimated kWh/year
  const electricityRate = 0.12; // Default rate
  const annualSavings = annualGeneration * electricityRate;
  const paybackPeriod = totalCost / annualSavings;
  
  const handleNext = () => {
    onUpdate({
      ...data,
      financialAnalysis: {
        totalCost,
        annualSavings,
        paybackPeriod,
        lcoe: totalCost / (annualGeneration * 25) // 25-year LCOE
      }
    });
    onNext();
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Financial Analysis Results
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium text-lg">Payback Period</h4>
                <p className="text-2xl font-bold text-primary">{paybackPeriod.toFixed(1)} years</p>
              </div>
              
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium text-lg">Annual Savings</h4>
                <p className="text-2xl font-bold text-green-600">${annualSavings.toLocaleString()}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium text-lg">Total Investment</h4>
                <p className="text-2xl font-bold">${totalCost.toLocaleString()}</p>
              </div>
              
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium text-lg">25-Year Savings</h4>
                <p className="text-2xl font-bold text-green-600">${(annualSavings * 25).toLocaleString()}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrevious} className="flex items-center gap-2">
          <ChevronLeft className="h-4 w-4" />
          Back to Emissions
        </Button>
        <Button onClick={handleNext} className="flex items-center gap-2">
          Continue to Risk Assessment
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}