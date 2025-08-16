import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, ChevronLeft, ChevronRight } from 'lucide-react';

interface AnalyticsStepProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function AnalyticsStep({ data, onUpdate, onNext, onPrevious }: AnalyticsStepProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Performance Analytics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium">Energy Performance</h4>
                <div className="mt-2 space-y-1">
                  <p className="text-sm">System Capacity: {data.energyModel?.systemCapacityKw || 0} kW</p>
                  <p className="text-sm">Expected Generation: {(data.energyModel?.systemCapacityKw || 0) * 1200} kWh/year</p>
                  <p className="text-sm">Capacity Factor: ~15%</p>
                </div>
              </div>
              
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium">Financial Performance</h4>
                <div className="mt-2 space-y-1">
                  <p className="text-sm">Payback Period: {data.financialAnalysis?.paybackPeriod?.toFixed(1) || 'N/A'} years</p>
                  <p className="text-sm">Annual Savings: ${data.financialAnalysis?.annualSavings?.toLocaleString() || '0'}</p>
                  <p className="text-sm">ROI: Strong positive return</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium">Environmental Impact</h4>
                <div className="mt-2 space-y-1">
                  <p className="text-sm">CO₂ Reduction: {((data.energyModel?.systemCapacityKw || 0) * 1200 * 0.5 / 1000).toFixed(1)} tons/year</p>
                  <p className="text-sm">25-Year Impact: {((data.energyModel?.systemCapacityKw || 0) * 1200 * 0.5 * 25 / 1000).toFixed(0)} tons CO₂</p>
                  <p className="text-sm">Environmental Score: Excellent</p>
                </div>
              </div>
              
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium">Risk Assessment</h4>
                <div className="mt-2 space-y-1">
                  <p className="text-sm">Overall Risk: Low</p>
                  <p className="text-sm">Technical Risk: Low</p>
                  <p className="text-sm">Financial Risk: Low</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrevious} className="flex items-center gap-2">
          <ChevronLeft className="h-4 w-4" />
          Back to Data Management
        </Button>
        <Button onClick={onNext} className="flex items-center gap-2">
          Continue to Report Generation
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}