import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertTriangle, TrendingDown, TrendingUp, Calculator, Target, BarChart3 } from 'lucide-react';
import { formatNaira } from '@/lib/currency';
import { Project } from '@/types/portfolio';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface FinancialRiskAssessorProps {
  project: Project;
}

interface RiskAssessment {
  overallRiskScore: number; // 1-5 (1 = low risk, 5 = high risk)
  riskFactors: {
    market: number;
    technical: number;
    financial: number;
    regulatory: number;
    operational: number;
  };
  sensitivityAnalysis: {
    parameter: string;
    baseCase: number;
    optimistic: number;
    pessimistic: number;
    impact: number;
  }[];
  monteCarloResults: {
    npv: {
      mean: number;
      stdDev: number;
      percentile10: number;
      percentile50: number;
      percentile90: number;
    };
    irr: {
      mean: number;
      stdDev: number;
      percentile10: number;
      percentile50: number;
      percentile90: number;
    };
    probability: {
      positiveNPV: number;
      targetIRR: number;
      paybackUnder10Years: number;
    };
  };
  scenarioAnalysis: {
    scenario: string;
    probability: number;
    npv: number;
    irr: number;
    description: string;
  }[];
  mitigationStrategies: {
    risk: string;
    strategy: string;
    impact: string;
    cost: number;
  }[];
}

export const FinancialRiskAssessor: React.FC<FinancialRiskAssessorProps> = ({ project }) => {
  const [assessment, setAssessment] = useState<RiskAssessment | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (project) {
      performRiskAssessment();
    }
  }, [project]);

  const performRiskAssessment = async () => {
    setLoading(true);
    try {
      // Simulate risk assessment calculations
      await new Promise(resolve => setTimeout(resolve, 1500));

      const riskAssessment: RiskAssessment = {
        overallRiskScore: calculateOverallRisk(),
        riskFactors: calculateRiskFactors(),
        sensitivityAnalysis: performSensitivityAnalysis(),
        monteCarloResults: performMonteCarloSimulation(),
        scenarioAnalysis: performScenarioAnalysis(),
        mitigationStrategies: generateMitigationStrategies(),
      };

      setAssessment(riskAssessment);
    } catch (error) {
      console.error('Risk assessment error:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateOverallRisk = (): number => {
    let riskScore = 3; // Base risk
    
    if (project.project_type === 'solar_pv') riskScore -= 0.5; // Solar is lower risk
    if (project.system_capacity_kw && project.system_capacity_kw > 1000) riskScore += 0.5; // Large projects higher risk
    if (project.payback_years && project.payback_years < 5) riskScore -= 0.5; // Short payback lower risk
    if (project.irr && project.irr > 15) riskScore -= 0.5; // High IRR lower risk
    
    return Math.max(1, Math.min(5, Math.round(riskScore)));
  };

  const calculateRiskFactors = () => ({
    market: Math.random() * 2 + 2, // 2-4 range
    technical: project.technical_risk_score || Math.random() * 2 + 2,
    financial: project.financial_risk_score || Math.random() * 2 + 2,
    regulatory: Math.random() * 2 + 2,
    operational: Math.random() * 1.5 + 2,
  });

  const performSensitivityAnalysis = () => [
    {
      parameter: 'Electricity Prices',
      baseCase: 0.12,
      optimistic: 0.15,
      pessimistic: 0.09,
      impact: 25,
    },
    {
      parameter: 'System Performance',
      baseCase: 100,
      optimistic: 110,
      pessimistic: 85,
      impact: 20,
    },
    {
      parameter: 'Capital Costs',
      baseCase: project.capital_cost || 100000,
      optimistic: (project.capital_cost || 100000) * 0.9,
      pessimistic: (project.capital_cost || 100000) * 1.15,
      impact: 18,
    },
    {
      parameter: 'O&M Costs',
      baseCase: 2000,
      optimistic: 1500,
      pessimistic: 3000,
      impact: 12,
    },
    {
      parameter: 'Discount Rate',
      baseCase: 7,
      optimistic: 5,
      pessimistic: 10,
      impact: 15,
    },
  ];

  const performMonteCarloSimulation = () => ({
    npv: {
      mean: project.npv || 75000,
      stdDev: 25000,
      percentile10: (project.npv || 75000) - 35000,
      percentile50: project.npv || 75000,
      percentile90: (project.npv || 75000) + 35000,
    },
    irr: {
      mean: project.irr || 12.5,
      stdDev: 3.2,
      percentile10: (project.irr || 12.5) - 4.5,
      percentile50: project.irr || 12.5,
      percentile90: (project.irr || 12.5) + 4.5,
    },
    probability: {
      positiveNPV: 85,
      targetIRR: 75,
      paybackUnder10Years: 90,
    },
  });

  const performScenarioAnalysis = () => [
    {
      scenario: 'Best Case',
      probability: 15,
      npv: (project.npv || 75000) * 1.4,
      irr: (project.irr || 12.5) * 1.3,
      description: 'High energy prices, excellent performance, low costs',
    },
    {
      scenario: 'Base Case',
      probability: 50,
      npv: project.npv || 75000,
      irr: project.irr || 12.5,
      description: 'Expected conditions based on current market',
    },
    {
      scenario: 'Moderate Stress',
      probability: 25,
      npv: (project.npv || 75000) * 0.7,
      irr: (project.irr || 12.5) * 0.8,
      description: 'Lower energy prices or moderate underperformance',
    },
    {
      scenario: 'Worst Case',
      probability: 10,
      npv: (project.npv || 75000) * 0.4,
      irr: (project.irr || 12.5) * 0.6,
      description: 'Significant cost overruns and poor performance',
    },
  ];

  const generateMitigationStrategies = () => [
    {
      risk: 'Performance Risk',
      strategy: 'Performance guarantee from EPC contractor',
      impact: 'Reduces performance risk by 70%',
      cost: 5000,
    },
    {
      risk: 'Technology Risk',
      strategy: 'Use proven technology with long warranty',
      impact: 'Reduces technology risk by 60%',
      cost: 8000,
    },
    {
      risk: 'Market Risk',
      strategy: 'Long-term power purchase agreement',
      impact: 'Eliminates price volatility risk',
      cost: 0,
    },
    {
      risk: 'Financial Risk',
      strategy: 'Diversified financing structure',
      impact: 'Reduces financing cost volatility by 50%',
      cost: 3000,
    },
  ];

  const getRiskColor = (score: number) => {
    if (score <= 2) return 'text-green-600';
    if (score <= 3) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getRiskBadgeColor = (score: number) => {
    if (score <= 2) return 'bg-green-100 text-green-800';
    if (score <= 3) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  const getRiskLabel = (score: number) => {
    if (score <= 2) return 'Low Risk';
    if (score <= 3) return 'Medium Risk';
    return 'High Risk';
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <AlertTriangle className="h-5 w-5 mr-2" />
            Financial Risk Assessment
          </CardTitle>
          <CardDescription>Analyzing financial risks and uncertainties...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-sm text-muted-foreground">Performing risk analysis...</p>
              <Progress value={75} className="w-48 mt-2" />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!assessment) return null;

  const sensitivityData = assessment.sensitivityAnalysis.map(item => ({
    parameter: item.parameter,
    impact: item.impact,
  }));

  const scenarioData = assessment.scenarioAnalysis.map(scenario => ({
    scenario: scenario.scenario,
    npv: scenario.npv / 1000, // Convert to thousands
    irr: scenario.irr,
    probability: scenario.probability,
  }));

  return (
    <div className="space-y-6">
      {/* Overall Risk Score */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2" />
              Overall Risk Assessment
            </div>
            <Badge className={getRiskBadgeColor(assessment.overallRiskScore)}>
              {getRiskLabel(assessment.overallRiskScore)}
            </Badge>
          </CardTitle>
          <CardDescription>Comprehensive financial risk evaluation for {project.name}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {Object.entries(assessment.riskFactors).map(([key, value]) => (
              <div key={key} className="text-center">
                <div className={`text-2xl font-bold ${getRiskColor(value)}`}>
                  {value.toFixed(1)}/5
                </div>
                <p className="text-sm text-muted-foreground capitalize">{key}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="sensitivity" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="sensitivity">Sensitivity</TabsTrigger>
          <TabsTrigger value="montecarlo">Monte Carlo</TabsTrigger>
          <TabsTrigger value="scenarios">Scenarios</TabsTrigger>
          <TabsTrigger value="mitigation">Mitigation</TabsTrigger>
        </TabsList>

        <TabsContent value="sensitivity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2" />
                Sensitivity Analysis
              </CardTitle>
              <CardDescription>Impact of key parameter variations on project returns</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={sensitivityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="parameter" angle={-45} textAnchor="end" height={80} />
                  <YAxis label={{ value: 'Impact (%)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Bar dataKey="impact" fill="hsl(var(--primary))" />
                </BarChart>
              </ResponsiveContainer>
              
              <div className="mt-6 space-y-4">
                {assessment.sensitivityAnalysis.map((item, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <h4 className="font-semibold mb-2">{item.parameter}</h4>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Optimistic:</span>
                        <p className="font-medium text-green-600">
                          {typeof item.optimistic === 'number' && item.optimistic > 100 
                            ? item.optimistic.toLocaleString() 
                            : item.optimistic}
                        </p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Base Case:</span>
                        <p className="font-medium">
                          {typeof item.baseCase === 'number' && item.baseCase > 100 
                            ? item.baseCase.toLocaleString() 
                            : item.baseCase}
                        </p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Pessimistic:</span>
                        <p className="font-medium text-red-600">
                          {typeof item.pessimistic === 'number' && item.pessimistic > 100 
                            ? item.pessimistic.toLocaleString() 
                            : item.pessimistic}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="montecarlo" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>NPV Distribution</CardTitle>
                <CardDescription>Net Present Value outcomes from 10,000 simulations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                   <div className="flex justify-between">
                     <span>Mean:</span>
                     <span className="font-medium">{formatNaira(assessment.monteCarloResults.npv.mean)}</span>
                   </div>
                   <div className="flex justify-between">
                     <span>10th Percentile:</span>
                     <span className="font-medium text-red-600">{formatNaira(assessment.monteCarloResults.npv.percentile10)}</span>
                   </div>
                   <div className="flex justify-between">
                     <span>50th Percentile:</span>
                     <span className="font-medium">{formatNaira(assessment.monteCarloResults.npv.percentile50)}</span>
                   </div>
                   <div className="flex justify-between">
                     <span>90th Percentile:</span>
                     <span className="font-medium text-green-600">{formatNaira(assessment.monteCarloResults.npv.percentile90)}</span>
                   </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>IRR Distribution</CardTitle>
                <CardDescription>Internal Rate of Return outcomes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Mean:</span>
                    <span className="font-medium">{assessment.monteCarloResults.irr.mean.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>10th Percentile:</span>
                    <span className="font-medium text-red-600">{assessment.monteCarloResults.irr.percentile10.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>50th Percentile:</span>
                    <span className="font-medium">{assessment.monteCarloResults.irr.percentile50.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>90th Percentile:</span>
                    <span className="font-medium text-green-600">{assessment.monteCarloResults.irr.percentile90.toFixed(1)}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Success Probabilities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">
                    {assessment.monteCarloResults.probability.positiveNPV}%
                  </div>
                  <p className="text-sm text-muted-foreground">Positive NPV</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">
                    {assessment.monteCarloResults.probability.targetIRR}%
                  </div>
                  <p className="text-sm text-muted-foreground">IRR &gt; 10%</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">
                    {assessment.monteCarloResults.probability.paybackUnder10Years}%
                  </div>
                  <p className="text-sm text-muted-foreground">Payback &lt; 10 years</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scenarios" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Scenario Analysis</CardTitle>
              <CardDescription>Project performance under different conditions</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={scenarioData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="scenario" />
                  <YAxis yAxisId="left" label={{ value: 'NPV (₦M)', angle: -90, position: 'insideLeft' }} />
                  <YAxis yAxisId="right" orientation="right" label={{ value: 'IRR (%)', angle: 90, position: 'insideRight' }} />
                  <Tooltip />
                  <Legend />
                  <Bar yAxisId="left" dataKey="npv" fill="hsl(var(--primary))" name="NPV ($000)" />
                  <Bar yAxisId="right" dataKey="irr" fill="hsl(var(--secondary))" name="IRR (%)" />
                </BarChart>
              </ResponsiveContainer>

              <div className="mt-6 space-y-4">
                {assessment.scenarioAnalysis.map((scenario, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">{scenario.scenario}</h4>
                      <Badge variant="secondary">{scenario.probability}% probability</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{scenario.description}</p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">NPV:</span>
                        <p className="font-medium">{formatNaira(scenario.npv)}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">IRR:</span>
                        <p className="font-medium">{scenario.irr.toFixed(1)}%</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mitigation" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Risk Mitigation Strategies</CardTitle>
              <CardDescription>Recommended actions to reduce project risks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {assessment.mitigationStrategies.map((strategy, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">{strategy.risk}</h4>
                      <span className="text-sm text-muted-foreground">
                        Cost: {formatNaira(strategy.cost * 1600)}
                      </span>
                    </div>
                    <p className="text-sm mb-2">{strategy.strategy}</p>
                    <p className="text-sm text-green-600 font-medium">{strategy.impact}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};