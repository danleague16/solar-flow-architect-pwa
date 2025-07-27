import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Star, Zap, DollarSign, Leaf, TrendingUp, AlertCircle, CheckCircle, Target } from 'lucide-react';
import { formatNaira, NIGERIA_ELECTRICITY_RATES } from '@/lib/currency';
import { supabase } from '@/integrations/supabase/client';
import { Facility, AnalysisDashboardData } from '@/types/portfolio';
import { toast } from 'sonner';

interface VirtualEnergyAnalyzerProps {
  facility: Facility;
  location: { lat: number; lon: number } | null;
}

interface EnergyAnalysisResult {
  overallScore: number; // 1-5 stars
  energyPotential: {
    solar: number;
    wind: number;
    efficiency: number;
  };
  recommendations: Array<{
    type: string;
    priority: 'high' | 'medium' | 'low';
    description: string;
    potentialSavings: number;
    implementationCost: number;
    paybackYears: number;
  }>;
  benchmarkComparison: {
    currentPerformance: number;
    industryAverage: number;
    topPerformers: number;
    percentileRank: number;
  };
  financialProjections: {
    currentAnnualCost: number;
    projectedAnnualSavings: number;
    totalInvestment: number;
    roi: number;
    npv: number;
  };
}

export const VirtualEnergyAnalyzer: React.FC<VirtualEnergyAnalyzerProps> = ({ facility, location }) => {
  const [analysis, setAnalysis] = useState<EnergyAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (facility && location) {
      performAnalysis();
    }
  }, [facility, location]);

  const performAnalysis = async () => {
    setLoading(true);
    try {
      // Simulate comprehensive energy analysis
      // In a real application, this would call various APIs and perform complex calculations
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate processing time

      const solarPotential = await getSolarPotential();
      const windPotential = await getWindPotential();
      const efficiencyScore = getEfficiencyScore();
      
      const analysisResult: EnergyAnalysisResult = {
        overallScore: Math.ceil((solarPotential + windPotential + efficiencyScore) / 3),
        energyPotential: {
          solar: solarPotential,
          wind: windPotential,
          efficiency: efficiencyScore,
        },
        recommendations: generateRecommendations(solarPotential, windPotential, efficiencyScore),
        benchmarkComparison: {
          currentPerformance: facility.capacity_kw || 0,
          industryAverage: 150, // Example kW
          topPerformers: 250,
          percentileRank: calculatePercentileRank(),
        },
        financialProjections: calculateFinancialProjections(),
      };

      setAnalysis(analysisResult);
      toast.success('Energy analysis completed successfully');
    } catch (error) {
      console.error('Analysis error:', error);
      toast.error('Failed to complete energy analysis');
    } finally {
      setLoading(false);
    }
  };

  const getSolarPotential = async (): Promise<number> => {
    if (!location) return 3;
    
    try {
      const response = await supabase.functions.invoke('nrel-solar-resource', {
        body: { lat: location.lat, lon: location.lon }
      });
      
      if (response.data?.outputs?.avg_dni) {
        const dni = response.data.outputs.avg_dni;
        // Convert DNI to 1-5 star rating
        if (dni > 7) return 5;
        if (dni > 6) return 4;
        if (dni > 5) return 3;
        if (dni > 4) return 2;
        return 1;
      }
    } catch (error) {
      console.error('Solar potential error:', error);
    }
    return 3;
  };

  const getWindPotential = async (): Promise<number> => {
    if (!location) return 2;
    
    try {
      const response = await supabase.functions.invoke('nrel-wind-resource', {
        body: { lat: location.lat, lon: location.lon }
      });
      
      if (response.data?.outputs?.windSpeed) {
        const windSpeed = response.data.outputs.windSpeed;
        // Convert wind speed to 1-5 star rating
        if (windSpeed > 8) return 5;
        if (windSpeed > 6.5) return 4;
        if (windSpeed > 5) return 3;
        if (windSpeed > 3.5) return 2;
        return 1;
      }
    } catch (error) {
      console.error('Wind potential error:', error);
    }
    return 2;
  };

  const getEfficiencyScore = (): number => {
    // Analyze facility efficiency based on type, age, and consumption patterns
    const baseScore = 3;
    
    if (facility.facility_type === 'solar' || facility.facility_type === 'hybrid') {
      return Math.min(5, baseScore + 1);
    }
    
    if (facility.annual_consumption_kwh && facility.capacity_kw) {
      const utilizationRate = facility.annual_consumption_kwh / (facility.capacity_kw * 8760);
      if (utilizationRate < 0.3) return 2;
      if (utilizationRate < 0.5) return 3;
      if (utilizationRate < 0.7) return 4;
      return 5;
    }
    
    return baseScore;
  };

  const generateRecommendations = (solar: number, wind: number, efficiency: number) => {
    const recommendations = [];

    if (solar >= 4) {
      recommendations.push({
        type: 'Solar PV Installation',
        priority: 'high' as const,
        description: 'Excellent solar resource available. Install rooftop or ground-mount solar PV system.',
        potentialSavings: 40000000, // ₦40M annually
        implementationCost: 128000000, // ₦128M
        paybackYears: 3.2,
      });
    }

    if (wind >= 3) {
      recommendations.push({
        type: 'Small Wind Turbine',
        priority: 'medium' as const,
        description: 'Good wind resource. Consider small wind turbine installation.',
        potentialSavings: 12800000, // ₦12.8M annually
        implementationCost: 56000000, // ₦56M
        paybackYears: 4.4,
      });
    }

    if (efficiency <= 3) {
      recommendations.push({
        type: 'Energy Efficiency Upgrade',
        priority: 'high' as const,
        description: 'Implement LED lighting, HVAC optimization, and building envelope improvements.',
        potentialSavings: 19200000, // ₦19.2M annually
        implementationCost: 40000000, // ₦40M
        paybackYears: 2.1,
      });
    }

    recommendations.push({
      type: 'Energy Storage System',
      priority: 'medium' as const,
      description: 'Add battery storage to optimize energy usage and provide backup power.',
      potentialSavings: 24000000, // ₦24M annually
      implementationCost: 72000000, // ₦72M
      paybackYears: 3.0,
    });

    return recommendations;
  };

  const calculatePercentileRank = (): number => {
    const score = facility.benchmark_score || 3;
    return Math.min(95, score * 20);
  };

  const calculateFinancialProjections = () => {
    const annualConsumption = facility.annual_consumption_kwh || 100000;
    const electricityRate = facility.facility_type === 'commercial' 
      ? NIGERIA_ELECTRICITY_RATES.COMMERCIAL 
      : NIGERIA_ELECTRICITY_RATES.RESIDENTIAL;
    const currentAnnualCost = annualConsumption * electricityRate;
    
    return {
      currentAnnualCost,
      projectedAnnualSavings: currentAnnualCost * 0.6, // 60% savings potential
      totalInvestment: (facility.capacity_kw || 150) * 800000, // ₦800,000 per kW
      roi: 15.5,
      npv: currentAnnualCost * 0.6 * 5, // 5 years of savings
    };
  };

  const getStarRating = (score: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${i < score ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Target className="h-5 w-5 mr-2" />
            Virtual Energy Analyzer
          </CardTitle>
          <CardDescription>Analyzing energy potential and opportunities...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-sm text-muted-foreground">Processing energy analysis...</p>
              <Progress value={66} className="w-48 mt-2" />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!analysis) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Target className="h-5 w-5 mr-2" />
            Virtual Energy Analyzer
          </CardTitle>
          <CardDescription>Click analyze to evaluate energy potential for this facility</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={performAnalysis} disabled={!location}>
            {!location ? 'Location Required' : 'Start Analysis'}
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Overall Score */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <Target className="h-5 w-5 mr-2" />
              Energy Performance Score
            </div>
            <div className="flex items-center">
              {getStarRating(analysis.overallScore)}
            </div>
          </CardTitle>
          <CardDescription>
            Overall energy potential and efficiency rating for {facility.name}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{analysis.energyPotential.solar}/5</div>
              <p className="text-sm text-muted-foreground">Solar Potential</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{analysis.energyPotential.wind}/5</div>
              <p className="text-sm text-muted-foreground">Wind Potential</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{analysis.energyPotential.efficiency}/5</div>
              <p className="text-sm text-muted-foreground">Efficiency Score</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Benchmark Comparison */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="h-5 w-5 mr-2" />
            Benchmark Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span>Your Facility</span>
              <span className="font-bold">{analysis.benchmarkComparison.currentPerformance.toFixed(1)} kW</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Industry Average</span>
              <span>{analysis.benchmarkComparison.industryAverage} kW</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Top Performers</span>
              <span>{analysis.benchmarkComparison.topPerformers} kW</span>
            </div>
            <div className="pt-2 border-t">
              <div className="flex justify-between items-center">
                <span className="font-medium">Percentile Rank</span>
                <Badge variant="secondary">{analysis.benchmarkComparison.percentileRank}th percentile</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Financial Projections */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <DollarSign className="h-5 w-5 mr-2" />
            Financial Impact
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Current Annual Cost</p>
              <p className="text-2xl font-bold text-red-600">
                {formatNaira(analysis.financialProjections.currentAnnualCost, { compact: true })}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Projected Annual Savings</p>
              <p className="text-2xl font-bold text-green-600">
                {formatNaira(analysis.financialProjections.projectedAnnualSavings, { compact: true })}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Investment</p>
              <p className="text-xl font-bold">
                {formatNaira(analysis.financialProjections.totalInvestment, { compact: true })}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">ROI</p>
              <p className="text-xl font-bold text-green-600">
                {analysis.financialProjections.roi}%
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <CheckCircle className="h-5 w-5 mr-2" />
            Smart Recommendations
          </CardTitle>
          <CardDescription>Prioritized improvement opportunities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {analysis.recommendations.map((rec, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold">{rec.type}</h4>
                  <Badge className={getPriorityColor(rec.priority)}>
                    {rec.priority} priority
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{rec.description}</p>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Annual Savings:</span>
                    <p className="font-medium text-green-600">{formatNaira(rec.potentialSavings, { compact: true })}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Investment:</span>
                    <p className="font-medium">{formatNaira(rec.implementationCost, { compact: true })}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Payback:</span>
                    <p className="font-medium">{rec.paybackYears} years</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};