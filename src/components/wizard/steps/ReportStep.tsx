import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileBarChart, ChevronLeft, ChevronRight, Download } from 'lucide-react';

interface ReportStepProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function ReportStep({ data, onUpdate, onNext, onPrevious }: ReportStepProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileBarChart className="h-5 w-5" />
            Professional Reports
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium">Feasibility Study Report</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Comprehensive technical and financial analysis report
                </p>
                <Button className="w-full flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Generate PDF Report
                </Button>
              </div>
              
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium">Executive Summary</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  High-level overview for stakeholders and investors
                </p>
                <Button variant="outline" className="w-full flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Generate Summary
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium">Technical Specifications</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Detailed system design and component specifications
                </p>
                <Button variant="outline" className="w-full flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export Technical Data
                </Button>
              </div>
              
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium">Financial Analysis</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Detailed financial projections and cash flow analysis
                </p>
                <Button variant="outline" className="w-full flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export Financial Model
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrevious} className="flex items-center gap-2">
          <ChevronLeft className="h-4 w-4" />
          Back to Analytics
        </Button>
        <Button onClick={onNext} className="flex items-center gap-2">
          Continue to Custom Tools
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}