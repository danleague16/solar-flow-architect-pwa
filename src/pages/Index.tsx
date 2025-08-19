
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import Ribbon from '@/components/Ribbon';
import Workspace from '@/components/Workspace';
import LeftSidebar from '@/components/LeftSidebar';
import ComponentPalette from '@/components/ComponentPalette';
import RightSidebar from '@/components/RightSidebar';
import LoadCalculator from '@/components/LoadCalculator';
import { LocationPicker } from '@/components/LocationPicker';
import { SolarResourceDataComponent } from '@/components/SolarResourceData';
import { SystemPerformanceAnalyzer } from '@/components/SystemPerformanceAnalyzer';
import WindResourceAnalyzer from '@/components/WindResourceAnalyzer';
import ClimateAnalyzer from '@/components/ClimateAnalyzer';
import AIChatBox from '@/components/AIChatBox';
import { EnhancedAnalysisDashboard } from '@/components/EnhancedAnalysisDashboard';
import { supabase } from '@/integrations/supabase/client';
import type { User as SupabaseUser, Session } from '@supabase/supabase-js';
import abtechLogo from "@/assets/abtech-logo.png";
import { 
  Play, Square, Sun, Moon, Settings, 
  Maximize2, Minimize2, Save, Bell, LogOut, User
} from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  
  const [activeTab, setActiveTab] = useState('home');
  const [selectedTool, setSelectedTool] = useState('');
  const [selectedComponent, setSelectedComponent] = useState('');
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');
  const [isSimulating, setIsSimulating] = useState(false);
  const [isLoadCalculatorOpen, setIsLoadCalculatorOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // NREL Analysis Tools State
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [solarResourceData, setSolarResourceData] = useState(null);
  const [showLocationPicker, setShowLocationPicker] = useState(false);
  const [showSolarResource, setShowSolarResource] = useState(false);
  const [showWindAnalysis, setShowWindAnalysis] = useState(false);
  const [showClimateAnalysis, setShowClimateAnalysis] = useState(false);
  const [showPerformanceAnalysis, setShowPerformanceAnalysis] = useState(false);
  const [showEnhancedDashboard, setShowEnhancedDashboard] = useState(true);

  // Authentication
  useEffect(() => {
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        
        if (!session) {
          navigate("/auth");
        }
      }
    );

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      if (!session) {
        navigate("/auth");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast({
        title: "Error signing out",
        description: error.message,
        variant: "destructive"
      });
    } else {
      toast({
        title: "Signed out successfully",
        description: "You've been signed out of your account."
      });
    }
  };

  // Simulation data
  const [simulationData, setSimulationData] = useState({
    solarGeneration: 850,
    batteryLevel: 78,
    loadConsumption: 320,
    efficiency: 94,
  });

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    console.log('Active tab changed to:', tab);
  };

  const handleToolSelect = (tool: string) => {
    setSelectedTool(tool);
    console.log('Tool selected:', tool);

    // Handle specific tool actions
    switch (tool) {
      case 'calculator':
        setIsLoadCalculatorOpen(true);
        break;
      case 'play':
        setIsSimulating(true);
        toast({
          title: "Simulation Started",
          description: "Energy flow simulation is now running.",
        });
        // Simulate real-time data updates
        const interval = setInterval(() => {
          setSimulationData(prev => ({
            solarGeneration: prev.solarGeneration + (Math.random() - 0.5) * 50,
            batteryLevel: Math.max(0, prev.batteryLevel + (Math.random() - 0.5) * 2),
            loadConsumption: prev.loadConsumption + (Math.random() - 0.5) * 30,
            efficiency: Math.min(100, prev.efficiency + (Math.random() - 0.5) * 1),
          }));
        }, 2000);
        setTimeout(() => clearInterval(interval), 30000); // Stop after 30 seconds
        break;
      case 'stop':
        setIsSimulating(false);
        toast({
          title: "Simulation Stopped",
          description: "Energy flow simulation has been paused.",
        });
        break;
      case '2d-view':
        setViewMode('2d');
        break;
      case '3d-view':
        setViewMode('3d');
        break;
      case 'new':
        toast({
          title: "New Project",
          description: "Starting a new solar project design.",
        });
        break;
      case 'wizard':
        // Navigate to wizard page
        window.location.href = '/wizard';
        break;
      case 'save':
        toast({
          title: "Project Saved",
          description: "Your solar system design has been saved successfully.",
        });
        break;
      case 'location-picker':
        setShowLocationPicker(true);
        setShowSolarResource(false);
        setShowWindAnalysis(false);
        setShowClimateAnalysis(false);
        setShowPerformanceAnalysis(false);
        break;
      case 'solar-resource':
        if (selectedLocation) {
          setShowSolarResource(true);
          setShowLocationPicker(false);
          setShowWindAnalysis(false);
          setShowClimateAnalysis(false);
          setShowPerformanceAnalysis(false);
        } else {
          toast({
            title: "Location Required",
            description: "Please set a location first using the Location Picker.",
            variant: "destructive"
          });
        }
        break;
      case 'wind-analysis':
        if (selectedLocation) {
          setShowWindAnalysis(true);
          setShowLocationPicker(false);
          setShowSolarResource(false);
          setShowClimateAnalysis(false);
          setShowPerformanceAnalysis(false);
        } else {
          toast({
            title: "Location Required",
            description: "Please set a location first using the Location Picker.",
            variant: "destructive"
          });
        }
        break;
      case 'climate-analysis':
        if (selectedLocation) {
          setShowClimateAnalysis(true);
          setShowLocationPicker(false);
          setShowSolarResource(false);
          setShowWindAnalysis(false);
          setShowPerformanceAnalysis(false);
        } else {
          toast({
            title: "Location Required",
            description: "Please set a location first using the Location Picker.",
            variant: "destructive"
          });
        }
        break;
      case 'performance-analysis':
        if (selectedLocation) {
          setShowPerformanceAnalysis(true);
          setShowLocationPicker(false);
          setShowSolarResource(false);
          setShowWindAnalysis(false);
          setShowClimateAnalysis(false);
        } else {
          toast({
            title: "Location Required",
            description: "Please set a location first using the Location Picker.",
            variant: "destructive"
          });
        }
        break;
      case 'enhanced-dashboard':
        setShowEnhancedDashboard(true);
        setShowLocationPicker(false);
        setShowSolarResource(false);
        setShowWindAnalysis(false);
        setShowClimateAnalysis(false);
        setShowPerformanceAnalysis(false);
        break;
      default:
        break;
    }
  };

  const handleComponentSelect = (component: string) => {
    setSelectedComponent(component);
    setSelectedTool(component);
    console.log('Component selected:', component);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  // Show loading or redirect if not authenticated
  if (!session) {
    return null; // Will redirect to /auth
  }

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Top Header */}
      <div className="h-16 bg-gradient-to-r from-primary via-accent to-primary text-primary-foreground flex items-center justify-between px-6 shadow-lg">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-white/20 rounded-lg">
            <img 
              src={abtechLogo} 
              alt="A.B. TECH MULTISYSTEM LTD" 
              className="h-8 w-8" 
            />
          </div>
          <div>
            <h1 className="text-xl font-bold">A.B. TECH MULTISYSTEM LTD</h1>
            <p className="text-sm opacity-90">Solar Flow Architect - Professional Solar System Design Platform</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <Badge variant="secondary" className="bg-white/20 text-white">
            Project: Home Solar System
          </Badge>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 text-sm text-white/80">
              <User className="h-4 w-4" />
              {user?.email}
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
              onClick={handleSignOut}
            >
              <LogOut className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
              onClick={toggleFullscreen}
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
            >
              <Bell className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
            >
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Ribbon Menu */}
      <Ribbon
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onToolSelect={handleToolSelect}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Component Library */}
        <ComponentPalette onComponentSelect={handleComponentSelect} selectedTool={selectedTool} />

        {/* Central Workspace */}
        <div className="flex-1 flex flex-col">
          {/* Workspace Status Bar */}
          <div className="h-10 bg-muted/30 border-b flex items-center justify-between px-4">
            <div className="flex items-center gap-4">
              <Badge variant={isSimulating ? "default" : "secondary"}>
                {isSimulating ? (
                  <>
                    <Play className="h-3 w-3 mr-1" />
                    Simulating
                  </>
                ) : (
                  <>
                    <Square className="h-3 w-3 mr-1" />
                    Ready
                  </>
                )}
              </Badge>
              <span className="text-sm text-muted-foreground">
                View: {viewMode.toUpperCase()} | Components: 4 | Connections: 3
              </span>
            </div>
            
            <div className="flex items-center gap-2 text-sm">
              <span>Solar: {simulationData.solarGeneration.toFixed(0)}W</span>
              <span>Battery: {simulationData.batteryLevel.toFixed(0)}%</span>
              <span>Load: {simulationData.loadConsumption.toFixed(0)}W</span>
            </div>
          </div>

          {/* Main Workspace */}
          <Workspace
            selectedTool={selectedTool}
            viewMode={viewMode}
            isSimulating={isSimulating}
          />
        </div>

        {/* Right Sidebar - Properties and Analysis */}
        <RightSidebar
          selectedComponent={selectedComponent}
          simulationData={simulationData}
        />
      </div>

      {/* Load Calculator Dialog */}
      <LoadCalculator
        isOpen={isLoadCalculatorOpen}
        onClose={() => setIsLoadCalculatorOpen(false)}
      />

      {/* NREL Analysis Tools Modals */}
      {showLocationPicker && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="max-w-md w-full">
            <LocationPicker 
              onLocationSelect={(location) => {
                setSelectedLocation(location);
                setShowLocationPicker(false);
                toast({
                  title: "Location Set",
                  description: `Location set to ${location.address}`,
                });
              }}
              selectedLocation={selectedLocation}
            />
            <Button 
              variant="outline" 
              onClick={() => setShowLocationPicker(false)}
              className="w-full mt-4"
            >
              Close
            </Button>
          </div>
        </div>
      )}

      {showSolarResource && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <SolarResourceDataComponent 
              location={selectedLocation}
              onDataUpdate={setSolarResourceData}
            />
            <Button 
              variant="outline" 
              onClick={() => setShowSolarResource(false)}
              className="w-full mt-4"
            >
              Close
            </Button>
          </div>
        </div>
      )}

      {showWindAnalysis && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <WindResourceAnalyzer 
              location={selectedLocation}
            />
            <Button 
              variant="outline" 
              onClick={() => setShowWindAnalysis(false)}
              className="w-full mt-4"
            >
              Close
            </Button>
          </div>
        </div>
      )}

      {showClimateAnalysis && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <ClimateAnalyzer 
              location={selectedLocation}
            />
            <Button 
              variant="outline" 
              onClick={() => setShowClimateAnalysis(false)}
              className="w-full mt-4"
            >
              Close
            </Button>
          </div>
        </div>
      )}

      {showPerformanceAnalysis && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <SystemPerformanceAnalyzer 
              location={selectedLocation}
              totalSystemCapacity={5.0}
            />
            <Button 
              variant="outline" 
              onClick={() => setShowPerformanceAnalysis(false)}
              className="w-full mt-4"
            >
              Close
            </Button>
          </div>
        </div>
      )}

      {/* Enhanced Analysis Dashboard */}
      {showEnhancedDashboard && (
        <div className="fixed inset-0 bg-background z-50 overflow-y-auto">
          <div className="min-h-screen p-4">
            <div className="max-w-7xl mx-auto">
              <div className="mb-4">
                <Button 
                  variant="outline" 
                  onClick={() => setShowEnhancedDashboard(false)}
                >
                  ← Back to Designer
                </Button>
              </div>
              <EnhancedAnalysisDashboard location={selectedLocation} />
            </div>
          </div>
        </div>
      )}

      {/* AI Chat Box */}
      <AIChatBox />
    </div>
  );
};

export default Index;
