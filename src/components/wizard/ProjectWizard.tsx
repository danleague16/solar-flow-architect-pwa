import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  MapPin, 
  Building, 
  Zap, 
  DollarSign, 
  Leaf, 
  TrendingUp, 
  AlertTriangle, 
  Database, 
  BarChart3, 
  FileBarChart, 
  Settings,
  ChevronLeft,
  ChevronRight,
  CheckCircle
} from 'lucide-react';
import { AnalysisStep, ProjectProgress } from '@/types/project-wizard';

// Import step components
import ProjectInfoStep from './steps/ProjectInfoStep';
import LocationStep from './steps/LocationStep';
import FacilityStep from './steps/FacilityStep';
import EnergyModelStep from './steps/EnergyModelStep';
import CostAnalysisStep from './steps/CostAnalysisStep';
import EmissionsStep from './steps/EmissionsStep';
import FinancialStep from './steps/FinancialStep';
import RiskStep from './steps/RiskStep';
import DataStep from './steps/DataStep';
import AnalyticsStep from './steps/AnalyticsStep';
import ReportStep from './steps/ReportStep';
import CustomStep from './steps/CustomStep';

const ANALYSIS_STEPS: AnalysisStep[] = [
  { id: 1, name: 'file', title: 'Project Info', description: 'Create project and select template', icon: 'FileText', isCompleted: false, isActive: true, requiredFields: ['projectName', 'templateType'] },
  { id: 2, name: 'location', title: 'Location', description: 'Site location and climate data', icon: 'MapPin', isCompleted: false, isActive: false, requiredFields: ['latitude', 'longitude'] },
  { id: 3, name: 'facility', title: 'Facility', description: 'Building characteristics and consumption', icon: 'Building', isCompleted: false, isActive: false, requiredFields: ['facilityName', 'facilityType'] },
  { id: 4, name: 'energy', title: 'Energy Model', description: 'System design and performance', icon: 'Zap', isCompleted: false, isActive: false, requiredFields: ['systemCapacity'] },
  { id: 5, name: 'cost', title: 'Cost Analysis', description: 'Capital and operating costs', icon: 'DollarSign', isCompleted: false, isActive: false, requiredFields: ['equipmentCost'] },
  { id: 6, name: 'emission', title: 'Emissions', description: 'Environmental impact assessment', icon: 'Leaf', isCompleted: false, isActive: false, requiredFields: ['baselineEmissions'] },
  { id: 7, name: 'finance', title: 'Financial Analysis', description: 'Economic viability metrics', icon: 'TrendingUp', isCompleted: false, isActive: false, requiredFields: [] },
  { id: 8, name: 'risk', title: 'Risk Assessment', description: 'Risk analysis and mitigation', icon: 'AlertTriangle', isCompleted: false, isActive: false, requiredFields: [] },
  { id: 9, name: 'data', title: 'Data Management', description: 'Data validation and summary', icon: 'Database', isCompleted: false, isActive: false, requiredFields: [] },
  { id: 10, name: 'analytics', title: 'Analytics', description: 'Performance and benchmarking', icon: 'BarChart3', isCompleted: false, isActive: false, requiredFields: [] },
  { id: 11, name: 'report', title: 'Report Generation', description: 'Professional reports and exports', icon: 'FileBarChart', isCompleted: false, isActive: false, requiredFields: [] },
  { id: 12, name: 'custom', title: 'Custom Tools', description: 'Advanced calculations and tools', icon: 'Settings', isCompleted: false, isActive: false, requiredFields: [] }
];

const STEP_ICONS = {
  FileText, MapPin, Building, Zap, DollarSign, Leaf, TrendingUp, AlertTriangle, Database, BarChart3, FileBarChart, Settings
};

export default function ProjectWizard() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [steps, setSteps] = useState<AnalysisStep[]>(ANALYSIS_STEPS);
  const [projectData, setProjectData] = useState({});

  const progress: ProjectProgress = {
    currentStep,
    completedSteps: steps.filter(s => s.isCompleted).map(s => s.id),
    totalSteps: steps.length,
    percentComplete: (steps.filter(s => s.isCompleted).length / steps.length) * 100
  };

  const currentStepData = steps.find(s => s.id === currentStep);

  const handleNext = () => {
    if (currentStep < steps.length) {
      // Mark current step as completed
      setSteps(prev => prev.map(step => 
        step.id === currentStep 
          ? { ...step, isCompleted: true, isActive: false }
          : step.id === currentStep + 1
          ? { ...step, isActive: true }
          : step
      ));
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setSteps(prev => prev.map(step => 
        step.id === currentStep 
          ? { ...step, isActive: false }
          : step.id === currentStep - 1
          ? { ...step, isActive: true }
          : step
      ));
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (stepId: number) => {
    // Allow navigation to any step that's been completed or is the next step
    const canNavigate = steps.find(s => s.id === stepId - 1)?.isCompleted || stepId === 1;
    if (canNavigate) {
      setSteps(prev => prev.map(step => ({
        ...step,
        isActive: step.id === stepId
      })));
      setCurrentStep(stepId);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1: return <ProjectInfoStep data={projectData} onUpdate={setProjectData} onNext={handleNext} />;
      case 2: return <LocationStep data={projectData} onUpdate={setProjectData} onNext={handleNext} onPrevious={handlePrevious} />;
      case 3: return <FacilityStep data={projectData} onUpdate={setProjectData} onNext={handleNext} onPrevious={handlePrevious} />;
      case 4: return <EnergyModelStep data={projectData} onUpdate={setProjectData} onNext={handleNext} onPrevious={handlePrevious} />;
      case 5: return <CostAnalysisStep data={projectData} onUpdate={setProjectData} onNext={handleNext} onPrevious={handlePrevious} />;
      case 6: return <EmissionsStep data={projectData} onUpdate={setProjectData} onNext={handleNext} onPrevious={handlePrevious} />;
      case 7: return <FinancialStep data={projectData} onUpdate={setProjectData} onNext={handleNext} onPrevious={handlePrevious} />;
      case 8: return <RiskStep data={projectData} onUpdate={setProjectData} onNext={handleNext} onPrevious={handlePrevious} />;
      case 9: return <DataStep data={projectData} onUpdate={setProjectData} onNext={handleNext} onPrevious={handlePrevious} />;
      case 10: return <AnalyticsStep data={projectData} onUpdate={setProjectData} onNext={handleNext} onPrevious={handlePrevious} />;
      case 11: return <ReportStep data={projectData} onUpdate={setProjectData} onNext={handleNext} onPrevious={handlePrevious} />;
      case 12: return <CustomStep data={projectData} onUpdate={setProjectData} onPrevious={handlePrevious} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-primary">Solar Flow Architect</h1>
              <p className="text-sm text-muted-foreground">Energy Analysis Platform</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium">Step {currentStep} of {steps.length}</p>
                <p className="text-xs text-muted-foreground">{currentStepData?.title}</p>
              </div>
              <div className="w-32">
                <Progress value={progress.percentComplete} className="h-2" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Step Navigation Sidebar */}
          <div className="col-span-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Analysis Steps</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {steps.map((step) => {
                  const IconComponent = STEP_ICONS[step.icon as keyof typeof STEP_ICONS];
                  const canNavigate = steps.find(s => s.id === step.id - 1)?.isCompleted || step.id === 1;
                  
                  return (
                    <div
                      key={step.id}
                      onClick={() => canNavigate && handleStepClick(step.id)}
                      className={`
                        p-3 rounded-lg border transition-all cursor-pointer
                        ${step.isActive ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}
                        ${!canNavigate ? 'opacity-50 cursor-not-allowed' : ''}
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded ${step.isActive ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                          {step.isCompleted ? (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          ) : (
                            <IconComponent className="h-4 w-4" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium truncate">{step.title}</p>
                            {step.isCompleted && <Badge variant="secondary" className="text-xs">Done</Badge>}
                          </div>
                          <p className="text-xs text-muted-foreground line-clamp-2">{step.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="col-span-9">
            {renderStepContent()}
          </div>
        </div>
      </div>
    </div>
  );
}