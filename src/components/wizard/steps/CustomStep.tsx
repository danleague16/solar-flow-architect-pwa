import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, ChevronLeft, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface CustomStepProps {
  data: any;
  onUpdate: (data: any) => void;
  onPrevious: () => void;
}



export default function CustomStep({ data, onUpdate, onPrevious }: CustomStepProps) {
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCompleteProject = async () => {
    setIsProcessing(true);
    
    try {
      // Save project data locally
      const projectData = {
        name: data.projectInfo?.name || `Solar Project - ${new Date().toLocaleDateString()}`,
        description: `Solar installation project generated from Solar Flow Architect`,
        customerInfo: data.customerInfo,
        projectInfo: data.projectInfo,
        systemDesign: data.systemDesign,
        energyAnalysis: data.energyAnalysis,
        financialAnalysis: data.financialAnalysis,
        completedAt: new Date().toISOString()
      };
      
      // Store in localStorage for now
      const existingProjects = JSON.parse(localStorage.getItem('solarProjects') || '[]');
      existingProjects.push(projectData);
      localStorage.setItem('solarProjects', JSON.stringify(existingProjects));
      
      toast({
        title: "Project Saved",
        description: "Your solar project has been saved successfully!",
      });
    } catch (error) {
      console.error('Failed to save project:', error);
      toast({
        title: "Save Failed",
        description: "Failed to save project data",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCompleteAnalysis = async () => {
    await handleCompleteProject();
    
    toast({
      title: "Analysis Complete",
      description: "Your energy analysis has been completed successfully!",
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Custom Tools & Advanced Features
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="text-center p-8 border rounded-lg bg-green-50 border-green-200">
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-green-800 mb-2">Analysis Complete!</h3>
              <p className="text-green-600">
                Your comprehensive energy analysis has been completed successfully.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium">Advanced Calculators</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Specialized calculation tools for detailed analysis
                  </p>
                  <Button variant="outline" className="w-full">
                    Access Calculators
                  </Button>
                </div>
                
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium">Sensitivity Analysis</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Test different scenarios and parameter variations
                  </p>
                  <Button variant="outline" className="w-full">
                    Run Sensitivity Analysis
                  </Button>
                </div>

                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium">Monte Carlo Simulation</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Advanced risk modeling and probabilistic analysis
                  </p>
                  <Button variant="outline" className="w-full">
                    Run Simulation
                  </Button>
                </div>
              </div>
               
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium">Custom Workflows</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Create custom analysis sequences for your needs
                  </p>
                  <Button variant="outline" className="w-full">
                    Create Workflow
                  </Button>
                </div>

                {/* Project Completion */}
                <div className="p-6 border rounded-lg bg-green-50 border-green-200">
                  <div className="space-y-3">
                    <h4 className="font-medium text-green-900">Project Completion</h4>
                    <p className="text-sm text-green-700">
                      Your project data will be saved locally for future reference.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 border rounded-lg bg-primary/5 border-primary/20">
              <h4 className="font-medium text-primary mb-2">Project Summary</h4>
              <div className="space-y-1 text-sm">
                <p><span className="font-medium">Project:</span> {data.projectName || 'Untitled Project'}</p>
                <p><span className="font-medium">System:</span> {data.energyModel?.systemCapacityKw || 0} kW {data.templateType || 'energy system'}</p>
                <p><span className="font-medium">Investment:</span> ${((data.costAnalysis?.equipmentCost || 0) + (data.costAnalysis?.installationCost || 0)).toLocaleString()}</p>
                <p><span className="font-medium">Payback:</span> {data.financialAnalysis?.paybackPeriod?.toFixed(1) || 'N/A'} years</p>
              </div>
            </div>
            

          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrevious} className="flex items-center gap-2">
          <ChevronLeft className="h-4 w-4" />
          Back to Reports
        </Button>
        <Button 
          className="bg-green-600 hover:bg-green-700"
          onClick={handleCompleteAnalysis}
          disabled={isProcessing}
        >
          {isProcessing ? 'Saving...' : 'Complete Analysis'}
        </Button>
      </div>
    </div>
  );
}