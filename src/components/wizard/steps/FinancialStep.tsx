import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import jsPDF from 'jspdf';
import { 
  TrendingUp, 
  ChevronLeft, 
  ChevronRight,
  Target,
  Percent,
  Calendar,
  PieChart,
  BarChart3,
  CreditCard,
  Calculator,
  Banknote,
  DollarSign,
  Download,
  FileText
} from 'lucide-react';

interface FinancialStepProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function FinancialStep({ data, onUpdate, onNext, onPrevious }: FinancialStepProps) {
  // Financial parameters state
  const [financingType, setFinancingType] = useState(data.financialAnalysis?.financingType || 'cash');
  const [loanTerm, setLoanTerm] = useState(data.financialAnalysis?.loanTerm || 20);
  const [interestRate, setInterestRate] = useState(data.financialAnalysis?.interestRate || 6.5);
  const [downPayment, setDownPayment] = useState(data.financialAnalysis?.downPayment || 20);
  const [electricityEscalation, setElectricityEscalation] = useState(data.financialAnalysis?.electricityEscalation || 3.5);
  const [discountRate, setDiscountRate] = useState(data.financialAnalysis?.discountRate || 7.0);
  const [projectLife, setProjectLife] = useState(data.financialAnalysis?.projectLife || 25);
  const [taxRate, setTaxRate] = useState(data.financialAnalysis?.taxRate || 25);
  const [federalTaxCredit, setFederalTaxCredit] = useState(data.financialAnalysis?.federalTaxCredit || 30);
  const [stateTaxCredit, setStateTaxCredit] = useState(data.financialAnalysis?.stateTaxCredit || 0);
  const [rebateAmount, setRebateAmount] = useState(data.financialAnalysis?.rebateAmount || 0);
  
  // Get data from previous steps
  const systemCapacity = data.energyModel?.systemCapacityKw || 0;
  const totalSystemCost = data.energyModel?.editableCosts?.totalCost || 
    ((data.costAnalysis?.equipmentCost || 0) + (data.costAnalysis?.installationCost || 0));
  const annualGeneration = systemCapacity * 1200; // Estimated kWh/year
  const currentElectricityRate = 0.45; // Nigerian Naira per kWh
  
  // Calculate financial metrics
  const calculateFinancialMetrics = () => {
    const federalTaxCreditAmount = (totalSystemCost * federalTaxCredit) / 100;
    const stateTaxCreditAmount = (totalSystemCost * stateTaxCredit) / 100;
    const netSystemCost = totalSystemCost - federalTaxCreditAmount - stateTaxCreditAmount - rebateAmount;
    
    let loanAmount = 0;
    let monthlyPayment = 0;
    
    if (financingType === 'loan') {
      loanAmount = netSystemCost * (1 - downPayment / 100);
      const monthlyRate = interestRate / 100 / 12;
      const numPayments = loanTerm * 12;
      monthlyPayment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
        (Math.pow(1 + monthlyRate, numPayments) - 1);
    }
    
    // Calculate annual cash flows
    const cashFlows = [];
    let cumulativeCashFlow = financingType === 'cash' ? -netSystemCost : -(netSystemCost * downPayment / 100);
    
    for (let year = 1; year <= projectLife; year++) {
      const annualElectricityRate = currentElectricityRate * Math.pow(1 + electricityEscalation / 100, year - 1);
      const annualSavings = annualGeneration * annualElectricityRate;
      const annualLoanPayment = financingType === 'loan' ? monthlyPayment * 12 : 0;
      const netAnnualCashFlow = annualSavings - annualLoanPayment;
      
      cumulativeCashFlow += netAnnualCashFlow;
      cashFlows.push({
        year,
        annualSavings,
        loanPayment: annualLoanPayment,
        netCashFlow: netAnnualCashFlow,
        cumulativeCashFlow
      });
    }
    
    // Calculate NPV
    let npv = financingType === 'cash' ? -netSystemCost : -(netSystemCost * downPayment / 100);
    for (let year = 1; year <= projectLife; year++) {
      const annualElectricityRate = currentElectricityRate * Math.pow(1 + electricityEscalation / 100, year - 1);
      const annualSavings = annualGeneration * annualElectricityRate;
      const annualLoanPayment = financingType === 'loan' ? monthlyPayment * 12 : 0;
      const netAnnualCashFlow = annualSavings - annualLoanPayment;
      npv += netAnnualCashFlow / Math.pow(1 + discountRate / 100, year);
    }
    
    // Calculate IRR (simplified approximation)
    let irr = 0;
    for (let rate = 0.01; rate <= 0.50; rate += 0.001) {
      let testNpv = financingType === 'cash' ? -netSystemCost : -(netSystemCost * downPayment / 100);
      for (let year = 1; year <= projectLife; year++) {
        const annualElectricityRate = currentElectricityRate * Math.pow(1 + electricityEscalation / 100, year - 1);
        const annualSavings = annualGeneration * annualElectricityRate;
        const annualLoanPayment = financingType === 'loan' ? monthlyPayment * 12 : 0;
        const netAnnualCashFlow = annualSavings - annualLoanPayment;
        testNpv += netAnnualCashFlow / Math.pow(1 + rate, year);
      }
      if (Math.abs(testNpv) < 1000) {
        irr = rate * 100;
        break;
      }
    }
    
    // Calculate payback period
    let paybackPeriod = 0;
    let cumulativeFlow = financingType === 'cash' ? -netSystemCost : -(netSystemCost * downPayment / 100);
    for (let year = 1; year <= projectLife; year++) {
      const annualElectricityRate = currentElectricityRate * Math.pow(1 + electricityEscalation / 100, year - 1);
      const annualSavings = annualGeneration * annualElectricityRate;
      const annualLoanPayment = financingType === 'loan' ? monthlyPayment * 12 : 0;
      const netAnnualCashFlow = annualSavings - annualLoanPayment;
      cumulativeFlow += netAnnualCashFlow;
      if (cumulativeFlow >= 0 && paybackPeriod === 0) {
        paybackPeriod = year;
        break;
      }
    }
    
    // Calculate LCOE
    let totalGeneration = 0;
    let totalCosts = netSystemCost;
    for (let year = 1; year <= projectLife; year++) {
      totalGeneration += annualGeneration / Math.pow(1 + discountRate / 100, year);
      // Add O&M costs (estimated at 1% of system cost annually)
      totalCosts += (netSystemCost * 0.01) / Math.pow(1 + discountRate / 100, year);
    }
    const lcoe = totalCosts / totalGeneration;
    
    const totalLifetimeSavings = cashFlows.reduce((sum, cf) => sum + cf.annualSavings, 0);
    const roi = ((totalLifetimeSavings - netSystemCost) / netSystemCost) * 100;
    
    return {
      netSystemCost,
      federalTaxCreditAmount,
      stateTaxCreditAmount,
      loanAmount,
      monthlyPayment,
      npv,
      irr,
      paybackPeriod,
      lcoe,
      roi,
      totalLifetimeSavings,
      cashFlows: cashFlows.slice(0, 10) // First 10 years for display
    };
  };
  
  const metrics = calculateFinancialMetrics();
  
  const generatePDF = () => {
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 20;
    const contentWidth = pageWidth - 2 * margin;
    let yPosition = margin;
    
    // Helper function to add new page if needed
    const checkPageBreak = (requiredHeight: number) => {
      if (yPosition + requiredHeight > pageHeight - margin) {
        pdf.addPage();
        yPosition = margin;
      }
    };
    
    // Header
    pdf.setFontSize(24);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(34, 139, 34);
    pdf.text('Solar Flow Architect', margin, yPosition);
    yPosition += 10;
    
    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(100, 100, 100);
    pdf.text('Comprehensive Financial Analysis Report', margin, yPosition);
    yPosition += 15;
    
    // Project Information
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(0, 0, 0);
    pdf.text('Project Information', margin, yPosition);
    yPosition += 8;
    
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    const projectInfo = [
      `Project Name: ${data.projectName || 'Solar Installation Project'}`,
      `System Capacity: ${systemCapacity} kW`,
      `Location: ${data.location?.address || 'Nigeria'}`,
      `Analysis Date: ${new Date().toLocaleDateString()}`,
      `Project Life: ${projectLife} years`
    ];
    
    projectInfo.forEach(info => {
      pdf.text(info, margin, yPosition);
      yPosition += 5;
    });
    yPosition += 10;
    
    // Key Financial Metrics
    checkPageBreak(40);
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Key Financial Metrics', margin, yPosition);
    yPosition += 8;
    
    const keyMetrics = [
      ['Net Present Value (NPV)', `₦${metrics.npv.toLocaleString()}`],
      ['Internal Rate of Return (IRR)', `${metrics.irr.toFixed(1)}%`],
      ['Simple Payback Period', `${metrics.paybackPeriod} years`],
      ['Return on Investment (ROI)', `${metrics.roi.toFixed(1)}%`],
      ['Levelized Cost of Energy (LCOE)', `₦${metrics.lcoe.toFixed(2)}/kWh`]
    ];
    
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    keyMetrics.forEach(([label, value]) => {
      pdf.text(label + ':', margin, yPosition);
      pdf.setFont('helvetica', 'bold');
      pdf.text(value, margin + 80, yPosition);
      pdf.setFont('helvetica', 'normal');
      yPosition += 6;
    });
    yPosition += 10;
    
    // Investment Summary
    checkPageBreak(50);
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Investment Summary', margin, yPosition);
    yPosition += 8;
    
    const investmentData = [
      ['Total System Cost', `₦${totalSystemCost.toLocaleString()}`],
      ['Federal Tax Credit', `-₦${metrics.federalTaxCreditAmount.toLocaleString()}`],
      ['State Tax Credit', `-₦${metrics.stateTaxCreditAmount.toLocaleString()}`],
      ['Rebates', `-₦${rebateAmount.toLocaleString()}`],
      ['Net Investment', `₦${metrics.netSystemCost.toLocaleString()}`]
    ];
    
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    investmentData.forEach(([label, value]) => {
      pdf.text(label + ':', margin, yPosition);
      pdf.setFont('helvetica', 'bold');
      if (value.startsWith('-')) {
        pdf.setTextColor(34, 139, 34);
      } else {
        pdf.setTextColor(0, 0, 0);
      }
      pdf.text(value, margin + 80, yPosition);
      pdf.setTextColor(0, 0, 0);
      pdf.setFont('helvetica', 'normal');
      yPosition += 6;
    });
    yPosition += 10;
    
    // Financing Details
    checkPageBreak(40);
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Financing Details', margin, yPosition);
    yPosition += 8;
    
    const financingData = [
      ['Financing Type', financingType.charAt(0).toUpperCase() + financingType.slice(1)],
      ['Loan Term', `${loanTerm} years`],
      ['Interest Rate', `${interestRate}%`],
      ['Down Payment', `${downPayment}%`],
      ['Monthly Payment', `₦${metrics.monthlyPayment.toLocaleString()}`]
    ];
    
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    financingData.forEach(([label, value]) => {
      pdf.text(label + ':', margin, yPosition);
      pdf.setFont('helvetica', 'bold');
      pdf.text(value, margin + 80, yPosition);
      pdf.setFont('helvetica', 'normal');
      yPosition += 6;
    });
    yPosition += 10;
    
    // Cash Flow Analysis
    checkPageBreak(80);
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text('10-Year Cash Flow Analysis', margin, yPosition);
    yPosition += 8;
    
    // Table headers
    pdf.setFontSize(9);
    pdf.setFont('helvetica', 'bold');
    const headers = ['Year', 'Annual Savings', 'Loan Payment', 'Net Cash Flow', 'Cumulative'];
    const colWidths = [20, 35, 35, 35, 35];
    let xPos = margin;
    
    headers.forEach((header, index) => {
      pdf.text(header, xPos, yPosition);
      xPos += colWidths[index];
    });
    yPosition += 6;
    
    // Draw line under headers
    pdf.line(margin, yPosition - 2, margin + contentWidth, yPosition - 2);
    yPosition += 2;
    
    // Cash flow data
    pdf.setFont('helvetica', 'normal');
    metrics.cashFlows.forEach((cf: any) => {
      checkPageBreak(6);
      xPos = margin;
      const rowData = [
        cf.year.toString(),
        `₦${Math.round(cf.annualSavings).toLocaleString()}`,
        `₦${Math.round(cf.loanPayment).toLocaleString()}`,
        `₦${Math.round(cf.netCashFlow).toLocaleString()}`,
        `₦${Math.round(cf.cumulativeCashFlow).toLocaleString()}`
      ];
      
      rowData.forEach((data, index) => {
        pdf.text(data, xPos, yPosition);
        xPos += colWidths[index];
      });
      yPosition += 5;
    });
    yPosition += 10;
    
    // Economic Assumptions
    checkPageBreak(40);
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Economic Assumptions', margin, yPosition);
    yPosition += 8;
    
    const assumptions = [
      ['Electricity Escalation Rate', `${electricityEscalation}%`],
      ['Discount Rate', `${discountRate}%`],
      ['Current Electricity Rate', `₦${currentElectricityRate}/kWh`],
      ['Annual Generation', `${annualGeneration.toLocaleString()} kWh`],
      ['Tax Rate', `${taxRate}%`]
    ];
    
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    assumptions.forEach(([label, value]) => {
      pdf.text(label + ':', margin, yPosition);
      pdf.setFont('helvetica', 'bold');
      pdf.text(value, margin + 80, yPosition);
      pdf.setFont('helvetica', 'normal');
      yPosition += 6;
    });
    yPosition += 15;
    
    // Footer
    checkPageBreak(20);
    pdf.setFontSize(8);
    pdf.setTextColor(100, 100, 100);
    pdf.text('Generated by Solar Flow Architect - Professional Energy Analysis Platform', margin, yPosition);
    pdf.text(`Report ID: SFA-${Date.now()} | Generated: ${new Date().toISOString()}`, margin, yPosition + 5);
    
    // Save the PDF
    const fileName = `solar-financial-analysis-${data.projectName?.replace(/\s+/g, '-').toLowerCase() || 'project'}-${Date.now()}.pdf`;
    pdf.save(fileName);
  };
  
  const handleNext = () => {
    onUpdate({
      ...data,
      financialAnalysis: {
        ...metrics,
        financingType,
        loanTerm,
        interestRate,
        downPayment,
        electricityEscalation,
        discountRate,
        projectLife,
        taxRate,
        federalTaxCredit,
        stateTaxCredit,
        rebateAmount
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
            Comprehensive Financial Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="financing">Financing</TabsTrigger>
              <TabsTrigger value="cashflow">Cash Flow</TabsTrigger>
              <TabsTrigger value="incentives">Incentives</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="space-y-6">
              {/* PDF Download Button */}
              <div className="flex justify-end mb-4">
                <Button onClick={generatePDF} className="flex items-center gap-2 bg-green-600 hover:bg-green-700">
                  <Download className="h-4 w-4" />
                  Download Financial Analysis PDF
                </Button>
              </div>
              
              {/* Key Financial Metrics */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium">NPV</span>
                  </div>
                  <p className="text-2xl font-bold text-green-600">₦{metrics.npv.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Net Present Value</p>
                </Card>
                
                <Card className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Percent className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium">IRR</span>
                  </div>
                  <p className="text-2xl font-bold text-blue-600">{metrics.irr.toFixed(1)}%</p>
                  <p className="text-xs text-muted-foreground">Internal Rate of Return</p>
                </Card>
                
                <Card className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="h-4 w-4 text-orange-600" />
                    <span className="text-sm font-medium">Payback</span>
                  </div>
                  <p className="text-2xl font-bold text-orange-600">{metrics.paybackPeriod} years</p>
                  <p className="text-xs text-muted-foreground">Simple Payback Period</p>
                </Card>
                
                <Card className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-purple-600" />
                    <span className="text-sm font-medium">ROI</span>
                  </div>
                  <p className="text-2xl font-bold text-purple-600">{metrics.roi.toFixed(1)}%</p>
                  <p className="text-xs text-muted-foreground">Return on Investment</p>
                </Card>
              </div>
              
              {/* Cost Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-4">
                  <h4 className="font-semibold mb-4 flex items-center gap-2">
                    <PieChart className="h-4 w-4" />
                    Investment Summary
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Total System Cost</span>
                      <span className="font-medium">₦{totalSystemCost.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-green-600">
                      <span>Federal Tax Credit</span>
                      <span className="font-medium">-₦{metrics.federalTaxCreditAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-green-600">
                      <span>State Tax Credit</span>
                      <span className="font-medium">-₦{metrics.stateTaxCreditAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-green-600">
                      <span>Rebates</span>
                      <span className="font-medium">-₦{rebateAmount.toLocaleString()}</span>
                    </div>
                    <hr />
                    <div className="flex justify-between font-bold">
                      <span>Net Investment</span>
                      <span>₦{metrics.netSystemCost.toLocaleString()}</span>
                    </div>
                  </div>
                </Card>
                
                <Card className="p-4">
                  <h4 className="font-semibold mb-4 flex items-center gap-2">
                    <BarChart3 className="h-4 w-4" />
                    Lifetime Analysis
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Project Life</span>
                      <span className="font-medium">{projectLife} years</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Lifetime Savings</span>
                      <span className="font-medium text-green-600">₦{metrics.totalLifetimeSavings.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>LCOE</span>
                      <span className="font-medium">₦{metrics.lcoe.toFixed(2)}/kWh</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Current Electricity Rate</span>
                      <span className="font-medium">₦{currentElectricityRate}/kWh</span>
                    </div>
                  </div>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="financing" className="space-y-6">
              {/* PDF Download Button */}
              <div className="flex justify-end mb-4">
                <Button onClick={generatePDF} variant="outline" className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Export Financial Report
                </Button>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-4">
                  <h4 className="font-semibold mb-4 flex items-center gap-2">
                    <CreditCard className="h-4 w-4" />
                    Financing Options
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="financing-type">Financing Type</Label>
                      <Select value={financingType} onValueChange={setFinancingType}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="cash">Cash Purchase</SelectItem>
                          <SelectItem value="loan">Solar Loan</SelectItem>
                          <SelectItem value="lease">Solar Lease</SelectItem>
                          <SelectItem value="ppa">Power Purchase Agreement</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    {financingType === 'loan' && (
                      <>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="loan-term">Loan Term (years)</Label>
                            <Input
                              id="loan-term"
                              type="number"
                              value={loanTerm}
                              onChange={(e) => setLoanTerm(Number(e.target.value))}
                            />
                          </div>
                          <div>
                            <Label htmlFor="interest-rate">Interest Rate (%)</Label>
                            <Input
                              id="interest-rate"
                              type="number"
                              step="0.1"
                              value={interestRate}
                              onChange={(e) => setInterestRate(Number(e.target.value))}
                            />
                          </div>
                        </div>
                        
                        <div>
                          <Label htmlFor="down-payment">Down Payment (%)</Label>
                          <Input
                            id="down-payment"
                            type="number"
                            value={downPayment}
                            onChange={(e) => setDownPayment(Number(e.target.value))}
                          />
                        </div>
                      </>
                    )}
                  </div>
                </Card>
                
                <Card className="p-4">
                  <h4 className="font-semibold mb-4 flex items-center gap-2">
                    <Calculator className="h-4 w-4" />
                    Economic Assumptions
                  </h4>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="electricity-escalation">Electricity Escalation (%)</Label>
                        <Input
                          id="electricity-escalation"
                          type="number"
                          step="0.1"
                          value={electricityEscalation}
                          onChange={(e) => setElectricityEscalation(Number(e.target.value))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="discount-rate">Discount Rate (%)</Label>
                        <Input
                          id="discount-rate"
                          type="number"
                          step="0.1"
                          value={discountRate}
                          onChange={(e) => setDiscountRate(Number(e.target.value))}
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="project-life">Project Life (years)</Label>
                        <Input
                          id="project-life"
                          type="number"
                          value={projectLife}
                          onChange={(e) => setProjectLife(Number(e.target.value))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="tax-rate">Tax Rate (%)</Label>
                        <Input
                          id="tax-rate"
                          type="number"
                          value={taxRate}
                          onChange={(e) => setTaxRate(Number(e.target.value))}
                        />
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
              
              {financingType === 'loan' && (
                <Card className="p-4">
                  <h4 className="font-semibold mb-4 flex items-center gap-2">
                    <Banknote className="h-4 w-4" />
                    Loan Summary
                  </h4>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Loan Amount</p>
                      <p className="text-xl font-bold">₦{metrics.loanAmount.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Monthly Payment</p>
                      <p className="text-xl font-bold">₦{metrics.monthlyPayment.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Interest</p>
                      <p className="text-xl font-bold">₦{((metrics.monthlyPayment * 12 * loanTerm) - metrics.loanAmount).toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Down Payment</p>
                      <p className="text-xl font-bold">₦{(metrics.netSystemCost * downPayment / 100).toLocaleString()}</p>
                    </div>
                  </div>
                </Card>
              )}
            </TabsContent>
            
            <TabsContent value="cashflow" className="space-y-6">
              <Card className="p-4">
                <h4 className="font-semibold mb-4 flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  10-Year Cash Flow Projection
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">Year</th>
                        <th className="text-right p-2">Annual Savings</th>
                        <th className="text-right p-2">Loan Payment</th>
                        <th className="text-right p-2">Net Cash Flow</th>
                        <th className="text-right p-2">Cumulative</th>
                      </tr>
                    </thead>
                    <tbody>
                      {metrics.cashFlows.map((cf, index) => (
                        <tr key={index} className="border-b">
                          <td className="p-2">{cf.year}</td>
                          <td className="text-right p-2 text-green-600">₦{cf.annualSavings.toLocaleString()}</td>
                          <td className="text-right p-2 text-red-600">₦{cf.loanPayment.toLocaleString()}</td>
                          <td className="text-right p-2 font-medium">₦{cf.netCashFlow.toLocaleString()}</td>
                          <td className={`text-right p-2 font-medium ${
                            cf.cumulativeCashFlow >= 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            ₦{cf.cumulativeCashFlow.toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </TabsContent>
            
            <TabsContent value="incentives" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-4">
                  <h4 className="font-semibold mb-4 flex items-center gap-2">
                    <DollarSign className="h-4 w-4" />
                    Tax Credits & Incentives
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="federal-tax-credit">Federal Tax Credit (%)</Label>
                      <Input
                        id="federal-tax-credit"
                        type="number"
                        value={federalTaxCredit}
                        onChange={(e) => setFederalTaxCredit(Number(e.target.value))}
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Amount: ₦{metrics.federalTaxCreditAmount.toLocaleString()}
                      </p>
                    </div>
                    
                    <div>
                      <Label htmlFor="state-tax-credit">State Tax Credit (%)</Label>
                      <Input
                        id="state-tax-credit"
                        type="number"
                        value={stateTaxCredit}
                        onChange={(e) => setStateTaxCredit(Number(e.target.value))}
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Amount: ₦{metrics.stateTaxCreditAmount.toLocaleString()}
                      </p>
                    </div>
                    
                    <div>
                      <Label htmlFor="rebate-amount">Rebate Amount (₦)</Label>
                      <Input
                        id="rebate-amount"
                        type="number"
                        value={rebateAmount}
                        onChange={(e) => setRebateAmount(Number(e.target.value))}
                      />
                    </div>
                  </div>
                </Card>
                
                <Card className="p-4">
                  <h4 className="font-semibold mb-4">Incentive Impact</h4>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Total Incentives</span>
                      <Badge variant="secondary" className="text-green-600">
                        ₦{(metrics.federalTaxCreditAmount + metrics.stateTaxCreditAmount + rebateAmount).toLocaleString()}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Effective System Cost</span>
                        <span>₦{metrics.netSystemCost.toLocaleString()}</span>
                      </div>
                      <Progress 
                        value={(metrics.netSystemCost / totalSystemCost) * 100} 
                        className="h-2"
                      />
                      <p className="text-xs text-muted-foreground">
                        {((1 - metrics.netSystemCost / totalSystemCost) * 100).toFixed(1)}% reduction from incentives
                      </p>
                    </div>
                    
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <p className="text-sm font-medium text-green-800">
                        Payback Period Improvement
                      </p>
                      <p className="text-xs text-green-600">
                        Reduced by {((totalSystemCost / (annualGeneration * currentElectricityRate)) - metrics.paybackPeriod).toFixed(1)} years
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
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