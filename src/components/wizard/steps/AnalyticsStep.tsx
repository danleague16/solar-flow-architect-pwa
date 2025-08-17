import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, ChevronLeft, ChevronRight, TrendingUp, Zap } from 'lucide-react';
import EnhancedCharts from '@/components/charts/EnhancedCharts';

interface AnalyticsStepProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function AnalyticsStep({ data, onUpdate, onNext, onPrevious }: AnalyticsStepProps) {
  return (
    <div className="space-y-6 animate-fade-in">
      <Card className="professional-card report-header">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <BarChart3 className="h-6 w-6 animate-float" />
            Advanced Analytics & Performance Dashboard
          </CardTitle>
          <p className="text-white/90 text-sm">
            Real-time performance monitoring with NREL-validated data and professional-grade analytics
          </p>
        </CardHeader>
      </Card>

      <EnhancedCharts data={data} />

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