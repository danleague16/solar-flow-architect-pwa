import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Edit, Trash2, Plus, Eye, TrendingUp, Shield, Award } from 'lucide-react';
import { formatNaira } from '@/lib/currency';

interface ComponentData {
  name: string;
  price: number;
  quantity: number;
  image?: string;
  specifications?: {
    power?: string;
    efficiency?: string;
    warranty?: string;
    brand?: string;
  };
  marketInfo?: {
    priceRange?: string;
    availability?: string;
    lastUpdated?: string;
  };
}

interface VisualCostAnalysisProps {
  data: any;
  onUpdate: (data: any) => void;
  components: ComponentData[];
  onComponentsUpdate: (components: ComponentData[]) => void;
  isCoordinator?: boolean;
  userRole?: 'admin' | 'coordinator' | 'viewer';
}

export default function VisualCostAnalysis({ data, onUpdate, components, onComponentsUpdate, isCoordinator = false, userRole = 'viewer' }: VisualCostAnalysisProps) {
  const [selectedComponent, setSelectedComponent] = useState<ComponentData | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingComponent, setEditingComponent] = useState<ComponentData | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Enhanced component data with images and specifications
  const enhancedComponents = components.map(comp => ({
    ...comp,
    image: getComponentImage(comp.name),
    specifications: getComponentSpecs(comp.name),
    marketInfo: getMarketInfo(comp.name)
  }));

  function getComponentImage(name: string): string {
    if (name.toLowerCase().includes('panel')) return '/images/solar-panel.svg';
    if (name.toLowerCase().includes('inverter')) return '/images/inverter.svg';
    if (name.toLowerCase().includes('controller')) return '/images/charge-controller.svg';
    if (name.toLowerCase().includes('battery')) return '/images/battery.svg';
    if (name.toLowerCase().includes('mounting')) return '/images/mounting-system.svg';
    if (name.toLowerCase().includes('protection') || name.toLowerCase().includes('breaker')) return '/images/protection-system.svg';
    return '/images/solar-panel.svg'; // Default
  }

  function getComponentSpecs(name: string) {
    const specs: { [key: string]: any } = {
      'Monocrystalline Solar Panels (500W x 20)': {
        power: '500W per panel',
        efficiency: '22.1%',
        warranty: '25 years',
        brand: 'Tier 1 Manufacturer'
      },
      'Pure Sine Wave Inverter (10kW)': {
        power: '10kW continuous',
        efficiency: '96.5%',
        warranty: '5 years',
        brand: 'Premium Grade'
      },
      'MPPT Charge Controller (60A)': {
        power: '60A capacity',
        efficiency: '99.5%',
        warranty: '3 years',
        brand: 'Industrial Grade'
      },
      'Deep Cycle Lithium Batteries (200Ah)': {
        power: '200Ah capacity',
        efficiency: '95%',
        warranty: '10 years',
        brand: 'LiFePO4 Technology'
      },
      'Mounting System & Rails': {
        power: 'Aluminum rails',
        efficiency: 'Wind rated 150mph',
        warranty: '20 years',
        brand: 'Corrosion resistant'
      },
      'DC/AC Breakers & Protection': {
        power: 'Circuit protection',
        efficiency: 'Safety compliant',
        warranty: '10 years',
        brand: 'UL Listed'
      }
    };
    return specs[name] || { power: 'N/A', efficiency: 'N/A', warranty: 'N/A', brand: 'N/A' };
  }

  function getMarketInfo(name: string) {
    return {
      priceRange: '₦' + (Math.floor(Math.random() * 100000) + 50000).toLocaleString() + ' - ₦' + (Math.floor(Math.random() * 200000) + 150000).toLocaleString(),
      availability: 'In Stock',
      lastUpdated: new Date().toLocaleDateString()
    };
  }

  const filteredComponents = enhancedComponents.filter(comp =>
    comp.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalCost = enhancedComponents.reduce((sum, comp) => sum + (comp.price * comp.quantity), 0);

  // Role-based access control functions
  const canUpdatePrices = () => {
    return userRole === 'admin' || userRole === 'coordinator' || isCoordinator;
  };

  const canEditComponents = () => {
    return userRole === 'admin' || userRole === 'coordinator' || isCoordinator;
  };

  const canDeleteComponents = () => {
    return userRole === 'admin' || userRole === 'coordinator';
  };

  const updateComponentPrice = (index: number, newPrice: number) => {
    if (!canUpdatePrices()) {
      alert('You do not have permission to update prices. Only project coordinators and administrators can modify component prices.');
      return;
    }
    const updatedComponents = [...components];
    updatedComponents[index].price = newPrice;
    onComponentsUpdate(updatedComponents);
  };

  const deleteComponent = (index: number) => {
    if (!canDeleteComponents()) {
      alert('You do not have permission to delete components. Only project coordinators and administrators can remove components.');
      return;
    }
    const updatedComponents = components.filter((_, i) => i !== index);
    onComponentsUpdate(updatedComponents);
  };

  const addComponent = () => {
    if (!canEditComponents()) {
      alert('You do not have permission to add components. Only project coordinators and administrators can add new components.');
      return;
    }
    const newComponent = {
      name: 'New Component',
      price: 0,
      quantity: 1
    };
    onComponentsUpdate([...components, newComponent]);
  };

  // Loading state
  if (!components || components.length === 0) {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <div className="mx-auto w-24 h-24 bg-gradient-to-br from-primary/20 to-blue-200 rounded-full flex items-center justify-center mb-4 animate-pulse">
            <Plus className="h-12 w-12 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-muted-foreground mb-2">No Components Added Yet</h3>
          <p className="text-sm text-muted-foreground mb-6">Start building your solar system by adding components</p>
          {canEditComponents() && (
            <Button onClick={addComponent} className="flex items-center gap-2 mx-auto">
              <Plus className="h-4 w-4" />
              Add Your First Component
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in-0 duration-500">
      {/* Header with Search and Add */}
      <div className="flex justify-between items-center">
        <div className="flex-1 max-w-md">
          <Input
            placeholder="Search components..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
        </div>
        <div className="flex items-center gap-4">
          {/* User Role Indicator */}
          <div className="flex items-center gap-2">
            <Badge variant={userRole === 'admin' ? 'default' : userRole === 'coordinator' ? 'secondary' : 'outline'} className="text-xs">
              <Shield className="h-3 w-3 mr-1" />
              {userRole === 'admin' ? 'Administrator' : userRole === 'coordinator' ? 'Coordinator' : 'Viewer'}
            </Badge>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Total System Cost</p>
            <p className="text-2xl font-bold text-primary">{formatNaira(totalCost)}</p>
          </div>
          {canEditComponents() && (
            <Button onClick={addComponent} className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Component
            </Button>
          )}
        </div>
      </div>

      {/* Component Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredComponents.map((component, index) => (
          <Card key={index} className="group hover:shadow-xl transition-all duration-500 border-2 hover:border-primary/30 hover:scale-[1.02] transform-gpu animate-in fade-in-0 slide-in-from-bottom-4" style={{animationDelay: `${index * 100}ms`}}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Badge variant="secondary" className="text-xs">
                  Qty: {component.quantity}
                </Badge>
                <div className="flex gap-1">
                  {canEditComponents() && (
                     <Button
                       size="sm"
                       variant="ghost"
                       onClick={() => {
                         setEditingComponent(component);
                         setIsEditMode(true);
                       }}
                       className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary/10 hover:scale-110"
                     >
                       <Edit className="h-3 w-3" />
                     </Button>
                   )}
                   {canDeleteComponents() && (
                     <Button
                       size="sm"
                       variant="ghost"
                       onClick={() => deleteComponent(index)}
                       className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-all duration-300 text-destructive hover:bg-destructive/10 hover:scale-110"
                     >
                       <Trash2 className="h-3 w-3" />
                     </Button>
                   )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Component Image */}
              <div className="flex justify-center">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg flex items-center justify-center border-2 border-blue-200">
                  <img 
                    src={component.image} 
                    alt={component.name}
                    className="w-16 h-16 object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              </div>

              {/* Component Name - Clickable */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button 
                    variant="ghost" 
                    className="w-full p-0 h-auto text-left hover:bg-transparent"
                    onClick={() => setSelectedComponent(component)}
                  >
                    <h3 className="font-semibold text-sm leading-tight hover:text-primary transition-colors cursor-pointer">
                      {component.name}
                    </h3>
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-3">
                      <img 
                        src={component.image} 
                        alt={component.name}
                        className="w-8 h-8 object-contain"
                      />
                      {component.name}
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-6">
                    {/* Component Image Large */}
                    <div className="flex justify-center">
                      <div className="w-48 h-48 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg flex items-center justify-center border-2 border-blue-200">
                        <img 
                          src={component.image} 
                          alt={component.name}
                          className="w-32 h-32 object-contain"
                        />
                      </div>
                    </div>

                    {/* Specifications */}
                    <div className="grid grid-cols-2 gap-4">
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm flex items-center gap-2">
                            <Shield className="h-4 w-4" />
                            Specifications
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Power:</span>
                            <span className="font-medium">{component.specifications?.power}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Efficiency:</span>
                            <span className="font-medium">{component.specifications?.efficiency}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Warranty:</span>
                            <span className="font-medium">{component.specifications?.warranty}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Brand:</span>
                            <span className="font-medium">{component.specifications?.brand}</span>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm flex items-center gap-2">
                            <TrendingUp className="h-4 w-4" />
                            Market Information
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Current Price:</span>
                            <span className="font-bold text-primary">{formatNaira(component.price)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Price Range:</span>
                            <span className="font-medium">{component.marketInfo?.priceRange}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Availability:</span>
                            <Badge variant="secondary" className="text-xs">{component.marketInfo?.availability}</Badge>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Last Updated:</span>
                            <span className="text-xs text-muted-foreground">{component.marketInfo?.lastUpdated}</span>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Price Update Section for Coordinators */}
                    {canUpdatePrices() && (
                      <Card className="border-orange-200 bg-orange-50/50">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm flex items-center gap-2 text-orange-700">
                            <Award className="h-4 w-4" />
                            Project Coordinator Controls
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center gap-3">
                            <Label htmlFor="price-update" className="text-sm font-medium">Update Price:</Label>
                            <Input
                              id="price-update"
                              type="number"
                              defaultValue={component.price}
                              className="w-32"
                              onBlur={(e) => {
                                const newPrice = parseFloat(e.target.value) || 0;
                                updateComponentPrice(index, newPrice);
                              }}
                            />
                            <span className="text-sm text-muted-foreground">₦</span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-2">
                            Only project coordinators and administrators can update component prices
                          </p>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </DialogContent>
              </Dialog>

              {/* Price and Total */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Unit Price:</span>
                  <span className="font-semibold text-primary">{formatNaira(component.price)}</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t">
                  <span className="text-sm font-medium">Total Cost:</span>
                  <span className="font-bold text-lg text-primary">
                    {formatNaira(component.price * component.quantity)}
                  </span>
                </div>
              </div>

              {/* Quick Specs */}
              <div className="text-xs text-muted-foreground space-y-1">
                <div className="flex justify-between">
                  <span>Power:</span>
                  <span>{component.specifications?.power}</span>
                </div>
                <div className="flex justify-between">
                  <span>Warranty:</span>
                  <span>{component.specifications?.warranty}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Summary Card */}
      <Card className="border-primary/20 bg-gradient-to-r from-primary/5 via-blue-50/30 to-green-50/30 shadow-lg animate-in fade-in-0 slide-in-from-bottom-8 duration-700">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="bg-white/60 rounded-lg p-4 shadow-sm">
                <p className="text-sm text-muted-foreground mb-2">Total Components</p>
                <p className="text-3xl font-bold text-primary animate-pulse">{enhancedComponents.length}</p>
              </div>
            </div>
            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="bg-white/60 rounded-lg p-4 shadow-sm">
                <p className="text-sm text-muted-foreground mb-2">Total Quantity</p>
                <p className="text-3xl font-bold text-primary animate-pulse">
                  {enhancedComponents.reduce((sum, comp) => sum + comp.quantity, 0)}
                </p>
              </div>
            </div>
            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="bg-white/60 rounded-lg p-4 shadow-sm">
                <p className="text-sm text-muted-foreground mb-2">Average Cost</p>
                <p className="text-3xl font-bold text-primary animate-pulse">
                  {formatNaira(totalCost / enhancedComponents.length || 0)}
                </p>
              </div>
            </div>
            <div className="text-center group hover:scale-105 transition-transform duration-300">
               <div className="bg-white/60 rounded-lg p-4 shadow-sm">
                 <p className="text-sm text-muted-foreground mb-2">Total System Cost</p>
                 <p className="text-3xl font-bold text-primary animate-pulse">{formatNaira(totalCost)}</p>
               </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}