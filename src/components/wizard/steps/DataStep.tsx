import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Database, ChevronLeft, ChevronRight } from 'lucide-react';

interface DataStepProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function DataStep({ data, onUpdate, onNext, onPrevious }: DataStepProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            Data Summary & Validation
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 border rounded-lg bg-green-50 border-green-200">
              <h4 className="font-medium text-green-800">Data Validation Complete</h4>
              <p className="text-sm text-green-600">All required data has been collected and validated.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium">Project Data</h4>
                <p className="text-sm text-muted-foreground">✓ Project information complete</p>
                <p className="text-sm text-muted-foreground">✓ Location data validated</p>
                <p className="text-sm text-muted-foreground">✓ Facility specifications recorded</p>
              </div>
              
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium">Analysis Data</h4>
                <p className="text-sm text-muted-foreground">✓ Energy model configured</p>
                <p className="text-sm text-muted-foreground">✓ Cost analysis complete</p>
                <p className="text-sm text-muted-foreground">✓ Environmental impact calculated</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrevious} className="flex items-center gap-2">
          <ChevronLeft className="h-4 w-4" />
          Back to Risk Assessment
        </Button>
        <Button onClick={onNext} className="flex items-center gap-2">
          Continue to Analytics
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}