import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react';

interface RiskStepProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function RiskStep({ data, onUpdate, onNext, onPrevious }: RiskStepProps) {
  const handleNext = () => {
    onUpdate({
      ...data,
      riskAnalysis: {
        technicalRisk: 2,
        financialRisk: 2,
        marketRisk: 2,
        regulatoryRisk: 2
      }
    });
    onNext();
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Risk Assessment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium">Technical Risk</h4>
                <p className="text-sm text-muted-foreground">Low - Proven technology</p>
                <div className="w-full bg-muted rounded-full h-2 mt-2">
                  <div className="bg-green-500 h-2 rounded-full w-[40%]"></div>
                </div>
              </div>
              
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium">Financial Risk</h4>
                <p className="text-sm text-muted-foreground">Low - Stable returns</p>
                <div className="w-full bg-muted rounded-full h-2 mt-2">
                  <div className="bg-green-500 h-2 rounded-full w-[40%]"></div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium">Market Risk</h4>
                <p className="text-sm text-muted-foreground">Medium - Energy price volatility</p>
                <div className="w-full bg-muted rounded-full h-2 mt-2">
                  <div className="bg-yellow-500 h-2 rounded-full w-[60%]"></div>
                </div>
              </div>
              
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium">Regulatory Risk</h4>
                <p className="text-sm text-muted-foreground">Low - Supportive policies</p>
                <div className="w-full bg-muted rounded-full h-2 mt-2">
                  <div className="bg-green-500 h-2 rounded-full w-[40%]"></div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrevious} className="flex items-center gap-2">
          <ChevronLeft className="h-4 w-4" />
          Back to Financial Analysis
        </Button>
        <Button onClick={handleNext} className="flex items-center gap-2">
          Continue to Data Management
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}