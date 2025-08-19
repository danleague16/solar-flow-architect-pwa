import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { FileText, Zap, Wind, Battery, Building, ChevronRight, Sparkles, Sun, Lightbulb } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";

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
  const { toast } = useToast();
  const [projectName, setProjectName] = useState(data.projectName || '');
  const [projectDescription, setProjectDescription] = useState(data.projectDescription || '');
  const [facilityName, setFacilityName] = useState(data.facilityName || '');
  const [projectCoordinator, setProjectCoordinator] = useState(data.projectCoordinator || '');
  const [coordinatorEmail, setCoordinatorEmail] = useState(data.coordinatorEmail || '');
  const [selectedTemplate, setSelectedTemplate] = useState(data.templateType || '');




  const handleNext = () => {
    onUpdate({
      ...data,
      projectName,
      projectDescription,
      facilityName,
      projectCoordinator,
      coordinatorEmail,
      templateType: selectedTemplate,

    });
    onNext();
  };



  const canProceed = projectName.trim() && facilityName.trim() && projectCoordinator.trim() && selectedTemplate;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-700">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-green-50 via-blue-50 to-yellow-50 p-8 border border-green-200/50">
        <div className="absolute inset-0 bg-gradient-to-r from-green-400/10 via-blue-400/10 to-yellow-400/10 animate-pulse"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-green-500 to-blue-500 rounded-xl text-white shadow-lg">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                Welcome to Solar Flow Architect
              </h1>
              <p className="text-green-700/80 text-sm">Professional Energy Analysis Platform</p>
            </div>
          </div>
          <p className="text-gray-600 leading-relaxed">
            Create your renewable energy project with our comprehensive NREL-validated analysis platform. 
            Get real-time data integration, professional reporting, and Nigerian market specifics.
          </p>
        </div>
      </div>

      <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-gray-50/50">
        <CardHeader className="bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-t-lg">
          <CardTitle className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg">Project Information</span>
              <p className="text-white/90 text-sm font-normal mt-1">Set up your project details and analysis template</p>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Project Details Section */}
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="projectName" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Sun className="h-4 w-4 text-yellow-500" />
                  Project Name *
                </Label>
                <Input
                  id="projectName"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="e.g., Lagos Commercial Solar Installation"
                  className="h-12 border-2 border-gray-200 focus:border-green-400 focus:ring-green-400/20 transition-all duration-200 bg-white/80 backdrop-blur-sm"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="facilityName" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Building className="h-4 w-4 text-blue-500" />
                  Facility Name *
                </Label>
                <Input
                  id="facilityName"
                  value={facilityName}
                  onChange={(e) => setFacilityName(e.target.value)}
                  placeholder="e.g., Main Production Facility"
                  className="h-12 border-2 border-gray-200 focus:border-green-400 focus:ring-green-400/20 transition-all duration-200 bg-white/80 backdrop-blur-sm"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="projectCoordinator" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-orange-500" />
                  Project Coordinator *
                </Label>
                <Input
                  id="projectCoordinator"
                  value={projectCoordinator}
                  onChange={(e) => setProjectCoordinator(e.target.value)}
                  placeholder="e.g., Eng. John Doe, P.E."
                  className="h-12 border-2 border-gray-200 focus:border-green-400 focus:ring-green-400/20 transition-all duration-200 bg-white/80 backdrop-blur-sm"
                />
              </div>
              

              
              <div className="space-y-2">
                <Label htmlFor="projectDescription" className="text-sm font-semibold text-gray-700">
                  Project Description
                </Label>
                <Textarea
                  id="projectDescription"
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  placeholder="Brief description of the project goals and scope"
                  className="border-2 border-gray-200 focus:border-green-400 focus:ring-green-400/20 transition-all duration-200 bg-white/80 backdrop-blur-sm resize-none"
                  rows={4}
                />
              </div>
            </div>

            {/* Template Selection Section */}
            <div className="space-y-4">
              <Label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-purple-500" />
                Choose Your Analysis Template *
              </Label>
              <div className="space-y-3">
                {PROJECT_TEMPLATES.map((template, index) => {
                  const IconComponent = template.icon;
                  const isSelected = selectedTemplate === template.id;
                  const gradients = [
                    'from-yellow-400 to-orange-500',
                    'from-blue-400 to-cyan-500', 
                    'from-green-400 to-emerald-500',
                    'from-purple-400 to-pink-500'
                  ];
                  
                  return (
                    <div
                      key={template.id}
                      onClick={() => setSelectedTemplate(template.id)}
                      className={`
                        group relative p-5 border-2 rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg
                        ${isSelected 
                          ? 'border-green-400 bg-gradient-to-br from-green-50 to-blue-50 shadow-lg ring-4 ring-green-400/20' 
                          : 'border-gray-200 bg-white hover:border-green-300 hover:shadow-md'
                        }
                      `}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`
                          p-3 rounded-xl transition-all duration-300 group-hover:scale-110
                          ${isSelected 
                            ? `bg-gradient-to-br ${gradients[index]} text-white shadow-lg` 
                            : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                          }
                        `}>
                          <IconComponent className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <h4 className={`font-semibold transition-colors ${
                            isSelected ? 'text-green-700' : 'text-gray-800 group-hover:text-green-600'
                          }`}>
                            {template.name}
                          </h4>
                          <p className="text-sm text-gray-600 mt-1">{template.description}</p>
                        </div>
                        {isSelected && (
                          <div className="absolute top-3 right-3">
                            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                              <ChevronRight className="h-3 w-3 text-white" />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>



      {/* Features Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 p-6 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative z-10">
            <div className="text-3xl font-bold mb-2 animate-pulse">NREL</div>
            <p className="text-green-100 text-sm font-medium">API Integration</p>
            <p className="text-green-200/80 text-xs mt-1">Real-time validated data</p>
          </div>
        </div>
        
        <div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 p-6 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative z-10">
            <div className="text-3xl font-bold mb-2">25+</div>
            <p className="text-blue-100 text-sm font-medium">Analysis Metrics</p>
            <p className="text-blue-200/80 text-xs mt-1">Comprehensive insights</p>
          </div>
        </div>
        
        <div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-orange-500 to-yellow-600 p-6 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative z-10">
            <div className="text-3xl font-bold mb-2">₦</div>
            <p className="text-orange-100 text-sm font-medium">Naira Reports</p>
            <p className="text-orange-200/80 text-xs mt-1">Local market pricing</p>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="flex justify-end pt-4">
        <Button 
          onClick={handleNext} 
          disabled={!canProceed}
          className={`
            group relative overflow-hidden px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300 transform
            ${canProceed 
              ? 'bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white shadow-lg hover:shadow-xl hover:scale-105' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }
          `}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <span className="relative z-10 flex items-center gap-3">
            Continue to Location
            <ChevronRight className={`h-5 w-5 transition-transform duration-300 ${
              canProceed ? 'group-hover:translate-x-1' : ''
            }`} />
          </span>
        </Button>
      </div>
    </div>
  );
}