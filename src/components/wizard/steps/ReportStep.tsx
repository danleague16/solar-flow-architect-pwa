import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileBarChart, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import PDFGenerator from '../PDFGenerator';
import ComprehensivePDFGenerator from '../ComprehensivePDFGenerator';
import { formatNaira } from '@/lib/currency';

interface ReportStepProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function ReportStep({ data, onUpdate, onNext, onPrevious }: ReportStepProps) {
  // Calculate some analysis results for the report
  const analysisResults = {
    annualGeneration: data.energyModel?.annual_generation || 50000,
    capitalCost: (parseFloat(data.costAnalysis?.equipmentCost || '0') + 
                  parseFloat(data.costAnalysis?.installationCost || '0') + 
                  parseFloat(data.costAnalysis?.softCosts || '0')),
    paybackYears: data.financial?.simple_payback_years || 8.5,
    annualSavings: data.energyModel?.annual_generation * (parseFloat(data.costAnalysis?.electricityRate || '75')) || 3750000,
    co2Reduction: (data.energyModel?.annual_generation || 50000) * 0.0005 // 0.5kg CO2/kWh
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileBarChart className="h-5 w-5" />
            Professional Engineering Reports
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
            <h4 className="font-semibold text-primary mb-2">Analysis Summary</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Annual Generation</p>
                <p className="font-semibold">{analysisResults.annualGeneration.toLocaleString()} kWh</p>
              </div>
              <div>
                <p className="text-muted-foreground">Total Investment</p>
                <p className="font-semibold text-primary">{formatNaira(analysisResults.capitalCost)}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Annual Savings</p>
                <p className="font-semibold text-green-600">{formatNaira(analysisResults.annualSavings)}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Payback Period</p>
                <p className="font-semibold">{analysisResults.paybackYears.toFixed(1)} years</p>
              </div>
            </div>
          </div>

          {/* Comprehensive PDF Report - Featured */}
          <div className="mb-6 p-6 border-2 border-primary/20 rounded-lg bg-gradient-to-r from-primary/5 to-green-50">
            <h4 className="font-semibold text-lg mb-3 text-primary">📋 Complete Analysis Report</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Download a comprehensive PDF report containing all analysis data from every step: 
              Site location & climate, Building characteristics, System design & performance, 
              Capital & operating costs, Environmental impact, Economic viability, Risk analysis, 
              Data validation, and Performance benchmarking.
            </p>
            <ComprehensivePDFGenerator projectData={data} analysisResults={analysisResults} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                <h4 className="font-medium mb-2">Professional PDF Report</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Comprehensive technical and financial analysis with NREL data validation. 
                  Includes all calculations, assumptions, and professional disclaimers.
                </p>
                <PDFGenerator projectData={data} analysisResults={analysisResults} />
              </div>
              
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium mb-2">NREL Validation Report</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Climate data verification with NREL database cross-references
                </p>
                <Button variant="outline" className="w-full flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export NREL Data
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium mb-2">Financial Model (₦)</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  25-year cash flow analysis in Nigerian Naira with sensitivity scenarios
                </p>
                <Button variant="outline" className="w-full flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export Financial Model
                </Button>
              </div>
              
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium mb-2">Technical Specifications</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Detailed system design and component specifications for implementation
                </p>
                <Button variant="outline" className="w-full flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export Technical Data
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-muted/50 rounded-lg">
            <h4 className="font-medium mb-2">Professional Engineering Note</h4>
            <p className="text-sm text-muted-foreground">
              All reports generated by Solar Flow Architect use industry-standard methodologies 
              and NREL-validated data sources. Final design implementation should be reviewed 
              by a licensed professional engineer familiar with Nigerian electrical codes and regulations.
            </p>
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