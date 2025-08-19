
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useNavigate } from 'react-router-dom';
import OpenSolarModal from './OpenSolarModal';
import {
  Home, Zap, Settings, BarChart3, FileText, Download,
  Plus, Copy, Save, FolderOpen, Calculator, Sun,
  Battery, Cpu, Cable, Eye, Play, Square,
  Grid3X3, Layers, Move, RotateCcw, ZoomIn, ZoomOut,
  MapPin, TrendingUp, Wand2, Globe, ExternalLink
} from 'lucide-react';

interface RibbonProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onToolSelect: (tool: string) => void;
}

const Ribbon: React.FC<RibbonProps> = ({ activeTab, onTabChange, onToolSelect }) => {
  const navigate = useNavigate();
  const [isOpenSolarModalOpen, setIsOpenSolarModalOpen] = useState(false);
  
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'design', label: 'Design', icon: Zap },
    { id: 'simulation', label: 'Simulation', icon: Play },
    { id: 'analysis', label: 'Analysis', icon: BarChart3 },
    { id: 'reports', label: 'Reports', icon: FileText },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="flex items-center gap-6 p-2">
            <div className="flex flex-col items-center gap-1">
              <div className="text-xs text-muted-foreground mb-1">File</div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('new')}>
                  <Plus className="h-4 w-4" />
                  <span className="text-xs">New</span>
                </Button>
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('open')}>
                  <FolderOpen className="h-4 w-4" />
                  <span className="text-xs">Open</span>
                </Button>
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('save')}>
                  <Save className="h-4 w-4" />
                  <span className="text-xs">Save</span>
                </Button>
              </div>
            </div>
            
            <Separator orientation="vertical" className="h-12" />
            
            <div className="flex flex-col items-center gap-1">
              <div className="text-xs text-muted-foreground mb-1">Tools</div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('calculator')}>
                  <Calculator className="h-4 w-4" />
                  <span className="text-xs">Load Calc</span>
                </Button>
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('sizing')}>
                  <Settings className="h-4 w-4" />
                  <span className="text-xs">Auto Size</span>
                </Button>
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('wizard')}>
                  <Wand2 className="h-4 w-4" />
                  <span className="text-xs">Wizard</span>
                </Button>
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => navigate('/pvgis')}>
                  <Globe className="h-4 w-4" />
                  <span className="text-xs">PVGIS</span>
                </Button>
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => setIsOpenSolarModalOpen(true)}>
                  <ExternalLink className="h-4 w-4" />
                  <span className="text-xs">OpenSolar</span>
                </Button>
              </div>
            </div>
          </div>
        );
      
      case 'design':
        return (
          <div className="flex items-center gap-6 p-2">
            <div className="flex flex-col items-center gap-1">
              <div className="text-xs text-muted-foreground mb-1">Components</div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('solar-panel')}>
                  <Sun className="h-4 w-4" />
                  <span className="text-xs">Solar Panel</span>
                </Button>
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('battery')}>
                  <Battery className="h-4 w-4" />
                  <span className="text-xs">Battery</span>
                </Button>
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('inverter')}>
                  <Cpu className="h-4 w-4" />
                  <span className="text-xs">Inverter</span>
                </Button>
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('cable')}>
                  <Cable className="h-4 w-4" />
                  <span className="text-xs">Wiring</span>
                </Button>
              </div>
            </div>
            
            <Separator orientation="vertical" className="h-12" />
            
            <div className="flex flex-col items-center gap-1">
              <div className="text-xs text-muted-foreground mb-1">Layout</div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('grid')}>
                  <Grid3X3 className="h-4 w-4" />
                  <span className="text-xs">Grid</span>
                </Button>
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('layers')}>
                  <Layers className="h-4 w-4" />
                  <span className="text-xs">Layers</span>
                </Button>
              </div>
            </div>
          </div>
        );
      
      case 'simulation':
        return (
          <div className="flex items-center gap-6 p-2">
            <div className="flex flex-col items-center gap-1">
              <div className="text-xs text-muted-foreground mb-1">Control</div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('play')}>
                  <Play className="h-4 w-4" />
                  <span className="text-xs">Start</span>
                </Button>
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('stop')}>
                  <Square className="h-4 w-4" />
                  <span className="text-xs">Stop</span>
                </Button>
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('reset')}>
                  <RotateCcw className="h-4 w-4" />
                  <span className="text-xs">Reset</span>
                </Button>
              </div>
            </div>
            
            <Separator orientation="vertical" className="h-12" />
            
            <div className="flex flex-col items-center gap-1">
              <div className="text-xs text-muted-foreground mb-1">View</div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('2d-view')}>
                  <Square className="h-4 w-4" />
                  <span className="text-xs">2D</span>
                </Button>
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('3d-view')}>
                  <Layers className="h-4 w-4" />
                  <span className="text-xs">3D</span>
                </Button>
              </div>
            </div>
          </div>
        );
      
      case 'analysis':
        return (
          <div className="flex items-center gap-6 p-2">
            <div className="flex flex-col items-center gap-1">
              <div className="text-xs text-muted-foreground mb-1">Location</div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('location-picker')}>
                  <MapPin className="h-4 w-4" />
                  <span className="text-xs">Set Location</span>
                </Button>
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('solar-resource')}>
                  <Sun className="h-4 w-4" />
                  <span className="text-xs">Solar Data</span>
                </Button>
              </div>
            </div>
            
            <Separator orientation="vertical" className="h-12" />
            
            <div className="flex flex-col items-center gap-1">
              <div className="text-xs text-muted-foreground mb-1">Environment</div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('wind-analysis')}>
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-xs">Wind</span>
                </Button>
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('climate-analysis')}>
                  <BarChart3 className="h-4 w-4" />
                  <span className="text-xs">Climate</span>
                </Button>
              </div>
            </div>
            
            <Separator orientation="vertical" className="h-12" />
            
            <div className="flex flex-col items-center gap-1">
              <div className="text-xs text-muted-foreground mb-1">Performance</div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('performance-analysis')}>
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-xs">NREL Analysis</span>
                </Button>
              </div>
            </div>
            
            <Separator orientation="vertical" className="h-12" />
            
            <div className="flex flex-col items-center gap-1">
              <div className="text-xs text-muted-foreground mb-1">Portfolio</div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('enhanced-dashboard')}>
                  <BarChart3 className="h-4 w-4" />
                  <span className="text-xs">Manage</span>
                </Button>
              </div>
            </div>
          </div>
        );
      
      case 'reports':
        return (
          <div className="flex items-center gap-6 p-2">
            <div className="flex flex-col items-center gap-1">
              <div className="text-xs text-muted-foreground mb-1">Export</div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('export-pdf')}>
                  <Download className="h-4 w-4" />
                  <span className="text-xs">PDF</span>
                </Button>
                <Button variant="ghost" size="sm" className="ribbon-group" onClick={() => onToolSelect('export-excel')}>
                  <FileText className="h-4 w-4" />
                  <span className="text-xs">Excel</span>
                </Button>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <Card className="w-full border-b shadow-sm">
      {/* Tab Headers */}
      <div className="flex border-b bg-muted/30">
        {tabs.map((tab) => (
          <Button
            key={tab.id}
            variant="ghost"
            className={`ribbon-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            <tab.icon className="h-4 w-4 mr-2" />
            {tab.label}
          </Button>
        ))}
      </div>
      
      {/* Tab Content */}
      <div className="bg-white/50 backdrop-blur-sm min-h-[80px] flex items-center">
        {renderTabContent()}
      </div>
      
      {/* OpenSolar Modal */}
      <OpenSolarModal 
        isOpen={isOpenSolarModalOpen} 
        onClose={() => setIsOpenSolarModalOpen(false)} 
      />
    </Card>
  );
};

export default Ribbon;
