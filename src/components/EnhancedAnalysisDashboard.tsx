import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Building, Target, AlertTriangle, TrendingUp, Plus } from 'lucide-react';
import { PortfolioManager } from '@/components/portfolio/PortfolioManager';
import { VirtualEnergyAnalyzer } from '@/components/analysis/VirtualEnergyAnalyzer';
import { FinancialRiskAssessor } from '@/components/analysis/FinancialRiskAssessor';
import { SystemPerformanceAnalyzer } from '@/components/analysis/SystemPerformanceAnalyzer';
import { RealTimeMonitoringDashboard } from '@/components/monitoring/RealTimeMonitoringDashboard';
import { MTRSystem } from '@/components/monitoring/MTRSystem';
import LocationPickerMap from '@/components/LocationPickerMap';

import { Facility, Project } from '@/types/portfolio';

interface EnhancedAnalysisDashboardProps {
  location?: { lat: number; lon: number } | null;
}

export const EnhancedAnalysisDashboard: React.FC<EnhancedAnalysisDashboardProps> = ({ location }) => {
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState('portfolio');
  const [quickAnalysisLocation, setQuickAnalysisLocation] = useState<{ lat: number; lon: number } | null>(location || null);

  // Create project data from selected facility when available
  const createProjectFromFacility = (facility: Facility): Project => ({
    id: `project-${facility.id}`,
    facility_id: facility.id,
    user_id: facility.user_id,
    name: `${facility.name} Project`,
    project_type: 'solar_pv',
    status: 'feasibility',
    system_capacity_kw: facility.capacity_kw || 0,
    annual_generation_kwh: facility.annual_consumption_kwh || 0,
    capacity_factor: 18.5,
    capital_cost: (facility.capacity_kw || 0) * 800000, // ₦800,000 per kW in Nigeria
    annual_savings: (facility.annual_consumption_kwh || 0) * 75, // ₦75 per kWh saved
    npv: 0,
    irr: 0,
    payback_years: 0,
    lcoe: 0,
    financial_risk_score: 2,
    technical_risk_score: 2,
    annual_co2_reduction_tons: 0,
    created_at: facility.created_at,
    updated_at: facility.updated_at,
  });

  const handleFacilitySelect = (facility: Facility) => {
    setSelectedFacility(facility);
    setActiveTab('energy-analyzer');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Enhanced Analysis Dashboard</h1>
          <p className="text-muted-foreground">Comprehensive energy facility analysis and portfolio management</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Quick Analysis
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Quick Energy Analysis</DialogTitle>
              <DialogDescription>
                Get instant insights for your facility location
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              <LocationPickerMap 
                onLocationSelect={setQuickAnalysisLocation}
                selectedLocation={quickAnalysisLocation}
              />
              
              {quickAnalysisLocation && (
                <div className="space-y-4">
                  <VirtualEnergyAnalyzer 
                    facility={{
                      id: 'quick-analysis',
                      user_id: 'current-user',
                      name: 'Quick Analysis Location',
                      facility_type: 'solar',
                      location_lat: quickAnalysisLocation.lat,
                      location_lon: quickAnalysisLocation.lon,
                      status: 'planning',
                      created_at: new Date().toISOString(),
                      updated_at: new Date().toISOString(),
                    }}
                    location={quickAnalysisLocation}
                  />
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Building className="h-4 w-4 mr-2" />
              Active Facilities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+2 this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Target className="h-4 w-4 mr-2" />
              Avg Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.2★</div>
            <p className="text-xs text-muted-foreground">Portfolio average</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <TrendingUp className="h-4 w-4 mr-2" />
              Total Savings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₦3.8B</div>
            <p className="text-xs text-muted-foreground">Annual projected</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <AlertTriangle className="h-4 w-4 mr-2" />
              Projects at Risk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">3</div>
            <p className="text-xs text-muted-foreground">Require attention</p>
          </CardContent>
        </Card>
      </div>



      {/* Main Analysis Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
          <TabsTrigger value="energy-analyzer" disabled={!selectedFacility}>
            Energy Analyzer
          </TabsTrigger>
          <TabsTrigger value="risk-assessor" disabled={!selectedFacility}>
            Risk Assessment
          </TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="monitoring" disabled={!selectedFacility}>
            Real-Time Monitoring
          </TabsTrigger>
          <TabsTrigger value="mtr" disabled={!selectedFacility}>
            MT&R System
          </TabsTrigger>
        </TabsList>

        <TabsContent value="portfolio" className="space-y-4">
          <PortfolioManager onSelectFacility={handleFacilitySelect} />
        </TabsContent>

        <TabsContent value="energy-analyzer" className="space-y-4">
          {selectedFacility ? (
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Analyzing: {selectedFacility.name}</CardTitle>
                  <CardDescription>
                    {selectedFacility.facility_type} facility • {selectedFacility.status}
                  </CardDescription>
                </CardHeader>
              </Card>
              <VirtualEnergyAnalyzer 
                facility={selectedFacility} 
                location={selectedFacility.location_lat && selectedFacility.location_lon 
                  ? { lat: selectedFacility.location_lat, lon: selectedFacility.location_lon }
                  : location
                } 
              />
            </div>
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-64">
                <div className="text-center">
                  <Target className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Facility Selected</h3>
                  <p className="text-muted-foreground mb-4">
                    Please select a facility from the Portfolio Manager to perform energy analysis.
                  </p>
                  <Button onClick={() => setActiveTab('portfolio')}>
                    Go to Portfolio Manager
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="risk-assessor" className="space-y-4">
          {selectedFacility ? (
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Risk Assessment: {selectedFacility.name}</CardTitle>
                  <CardDescription>
                    Financial risk analysis for {selectedFacility.facility_type} facility
                  </CardDescription>
                </CardHeader>
              </Card>
              <FinancialRiskAssessor project={createProjectFromFacility(selectedFacility)} />
            </div>
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-64">
                <div className="text-center">
                  <AlertTriangle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Project Selected</h3>
                  <p className="text-muted-foreground mb-4">
                    Please select a facility from the Portfolio Manager to perform risk assessment.
                  </p>
                  <Button onClick={() => setActiveTab('portfolio')}>
                    Go to Portfolio Manager
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          {selectedFacility ? (
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Performance Analysis: {selectedFacility.name}</CardTitle>
                  <CardDescription>
                    Real-time monitoring and measurement & verification for {selectedFacility.facility_type} facility
                  </CardDescription>
                </CardHeader>
              </Card>
              <SystemPerformanceAnalyzer facility={selectedFacility} />
            </div>
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-64">
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Facility Selected</h3>
                  <p className="text-muted-foreground mb-4">
                    Please select a facility from the Portfolio Manager to view performance analysis.
                  </p>
                  <Button onClick={() => setActiveTab('portfolio')}>
                    Go to Portfolio Manager
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="monitoring" className="space-y-4">
          {selectedFacility ? (
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Real-Time Monitoring: {selectedFacility.name}</CardTitle>
                  <CardDescription>
                    Live performance monitoring and alerts for {selectedFacility.facility_type} facility
                  </CardDescription>
                </CardHeader>
              </Card>
              <RealTimeMonitoringDashboard facility={selectedFacility} />
            </div>
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-64">
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Facility Selected</h3>
                  <p className="text-muted-foreground mb-4">
                    Please select a facility from the Portfolio Manager to access real-time monitoring.
                  </p>
                  <Button onClick={() => setActiveTab('portfolio')}>
                    Go to Portfolio Manager
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="mtr" className="space-y-4">
          {selectedFacility ? (
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>MT&R System: {selectedFacility.name}</CardTitle>
                  <CardDescription>
                    Monitoring, Targeting & Reporting system for {selectedFacility.facility_type} facility
                  </CardDescription>
                </CardHeader>
              </Card>
              <MTRSystem facility={selectedFacility} />
            </div>
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-64">
                <div className="text-center">
                  <Target className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Facility Selected</h3>
                  <p className="text-muted-foreground mb-4">
                    Please select a facility from the Portfolio Manager to access the MT&R system.
                  </p>
                  <Button onClick={() => setActiveTab('portfolio')}>
                    Go to Portfolio Manager
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};