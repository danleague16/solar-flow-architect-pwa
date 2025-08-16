import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Zap, Wind, Battery, Building, ChevronRight } from 'lucide-react';

interface ProjectTemplate {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  type: string;
}

const PROJECT_TEMPLATES: ProjectTemplate[] = [
  {
    id: 'solar_pv',
    name: 'Solar PV System',
    description: 'Photovoltaic solar energy system analysis',
    icon: Zap,
    type: 'solar_pv'
  },
  {
    id: 'wind',
    name: 'Wind Energy',
    description: 'Wind turbine system analysis',
    icon: Wind,
    type: 'wind'
  },
  {
    id: 'battery_storage',
    name: 'Battery Storage',
    description: 'Energy storage system analysis',
    icon: Battery,
    type: 'storage'
  },
  {
    id: 'energy_efficiency',
    name: 'Energy Efficiency',
    description: 'Building efficiency improvements',
    icon: Building,
    type: 'energy_efficiency'
  }
];

interface ProjectInfoStepProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
}

export default function ProjectInfoStep({ data, onUpdate, onNext }: ProjectInfoStepProps) {
  const [projectName, setProjectName] = useState(data.projectName || '');
  const [projectDescription, setProjectDescription] = useState(data.projectDescription || '');
  const [selectedTemplate, setSelectedTemplate] = useState(data.templateType || '');

  const handleNext = () => {
    onUpdate({
      ...data,
      projectName,
      projectDescription,
      templateType: selectedTemplate
    });
    onNext();
  };

  const canProceed = projectName.trim() && selectedTemplate;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Project Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="projectName">Project Name *</Label>
                <Input
                  id="projectName"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="Enter project name"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="projectDescription">Project Description</Label>
                <Textarea
                  id="projectDescription"
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  placeholder="Optional project description"
                  className="mt-1"
                  rows={4}
                />
              </div>
            </div>

            <div>
              <Label>Project Template *</Label>
              <div className="grid grid-cols-1 gap-3 mt-2">
                {PROJECT_TEMPLATES.map((template) => {
                  const IconComponent = template.icon;
                  return (
                    <div
                      key={template.id}
                      onClick={() => setSelectedTemplate(template.id)}
                      className={`
                        p-4 border rounded-lg cursor-pointer transition-all
                        ${selectedTemplate === template.id 
                          ? 'border-primary bg-primary/5 ring-2 ring-primary/20' 
                          : 'border-border hover:border-primary/50'
                        }
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded ${selectedTemplate === template.id ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                          <IconComponent className="h-4 w-4" />
                        </div>
                        <div>
                          <h4 className="font-medium">{template.name}</h4>
                          <p className="text-sm text-muted-foreground">{template.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Getting Started</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="text-muted-foreground">
              Welcome to Solar Flow Architect! This comprehensive analysis platform will guide you through 
              a complete energy project assessment, from initial design to financial analysis and risk evaluation.
            </p>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-primary">12</div>
                <p className="text-sm text-muted-foreground">Analysis Steps</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-primary">25+</div>
                <p className="text-sm text-muted-foreground">Key Metrics</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-primary">Pro</div>
                <p className="text-sm text-muted-foreground">Reports</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button 
          onClick={handleNext} 
          disabled={!canProceed}
          className="flex items-center gap-2"
        >
          Continue to Location
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}