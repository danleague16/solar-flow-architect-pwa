import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { formatNaira } from '@/lib/currency';
import {
  Calculator,
  Package,
  Zap,
  Battery,
  Sun,
  Settings,
  Shield,
  Edit3,
  Save,
  X,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Eye,
  RefreshCw,
  Lock,
  Unlock,
  Cube,
  RotateCcw,
  MousePointer2
} from 'lucide-react';

interface ComponentData {
  id: string;
  name: string;
  category: 'panels' | 'inverter' | 'battery' | 'controller' | 'mounting' | 'protection';
  image: string;
  price: number;
  quantity: number;
  specifications: {
    power?: string;
    efficiency?: string;
    warranty?: string;
    brand?: string;
    model?: string;
    features?: string[];
  };
  marketData: {
    averagePrice: number;
    priceRange: { min: number; max: number };
    lastUpdated: string;
    supplier: string;
    availability: 'in-stock' | 'limited' | 'out-of-stock';
  };
  description: string;
}

interface VisualCostAnalysisProps {
  projectData?: any;
  onUpdate?: (data: any) => void;
  isCoordinator?: boolean;
}

const defaultComponents: ComponentData[] = [
  {
    id: '1',
    name: 'Monocrystalline Solar Panels (500W x 20)',
    category: 'panels',
    image: '/images/solar-panel.svg',
    price: 2400000,
    quantity: 1,
    specifications: {
      power: '500W per panel',
      efficiency: '21.2%',
      warranty: '25 years performance',
      brand: 'Canadian Solar',
      model: 'CS6K-MS 500W',
      features: ['144 half-cells', 'Anti-reflective coating', 'IP67 junction box']
    },
    marketData: {
      averagePrice: 2350000,
      priceRange: { min: 2200000, max: 2600000 },
      lastUpdated: '2024-01-15',
      supplier: 'Solar Nigeria Ltd',
      availability: 'in-stock'
    },
    description: 'High-efficiency monocrystalline solar panels with excellent performance in Nigerian climate conditions.'
  },
  {
    id: '2',
    name: 'Pure Sine Wave Inverter (10kW)',
    category: 'inverter',
    image: '/images/inverter.svg',
    price: 850000,
    quantity: 1,
    specifications: {
      power: '10kW continuous, 20kW peak',
      efficiency: '96%',
      warranty: '5 years',
      brand: 'Victron Energy',
      model: 'MultiPlus-II 10kVA',
      features: ['Pure sine wave output', 'Built-in charger', 'Grid-tie capability']
    },
    marketData: {
      averagePrice: 820000,
      priceRange: { min: 750000, max: 950000 },
      lastUpdated: '2024-01-15',
      supplier: 'Power Solutions NG',
      availability: 'in-stock'
    },
    description: 'Professional-grade pure sine wave inverter with advanced power management features.'
  },
  {
    id: '3',
    name: 'MPPT Charge Controller (60A)',
    category: 'controller',
    image: '/images/charge-controller.svg',
    price: 180000,
    quantity: 2,
    specifications: {
      power: '60A MPPT',
      efficiency: '98%',
      warranty: '3 years',
      brand: 'Victron Energy',
      model: 'SmartSolar 60A',
      features: ['Bluetooth connectivity', 'Advanced MPPT algorithm', 'Temperature compensation']
    },
    marketData: {
      averagePrice: 175000,
      priceRange: { min: 160000, max: 200000 },
      lastUpdated: '2024-01-15',
      supplier: 'Solar Tech Lagos',
      availability: 'in-stock'
    },
    description: 'Advanced MPPT charge controller with smart monitoring and optimization features.'
  },
  {
    id: '4',
    name: 'Deep Cycle Lithium Batteries (200Ah)',
    category: 'battery',
    image: '/images/battery.svg',
    price: 320000,
    quantity: 4,
    specifications: {
      power: '200Ah, 12.8V',
      efficiency: '95%',
      warranty: '10 years',
      brand: 'BYD',
      model: 'LiFePO4 200Ah',
      features: ['Built-in BMS', '6000+ cycles', 'Fast charging']
    },
    marketData: {
      averagePrice: 310000,
      priceRange: { min: 280000, max: 350000 },
      lastUpdated: '2024-01-15',
      supplier: 'Battery World NG',
      availability: 'limited'
    },
    description: 'High-performance lithium iron phosphate batteries with long cycle life and safety features.'
  },
  {
    id: '5',
    name: 'Mounting System & Rails',
    category: 'mounting',
    image: '/images/mounting-system.svg',
    price: 240000,
    quantity: 1,
    specifications: {
      power: 'Aluminum rails and clamps',
      warranty: '15 years',
      brand: 'SolarMount Pro',
      model: 'SM-AL-20',
      features: ['Corrosion resistant', 'Easy installation', 'Wind load certified']
    },
    marketData: {
      averagePrice: 235000,
      priceRange: { min: 220000, max: 260000 },
      lastUpdated: '2024-01-15',
      supplier: 'Solar Accessories NG',
      availability: 'in-stock'
    },
    description: 'Professional mounting system designed for Nigerian weather conditions with excellent durability.'
  },
  {
    id: '6',
    name: 'DC/AC Breakers & Protection',
    category: 'protection',
    image: '/images/protection-system.svg',
    price: 120000,
    quantity: 1,
    specifications: {
      power: 'DC/AC protection suite',
      warranty: '5 years',
      brand: 'Schneider Electric',
      model: 'Solar Protection Kit',
      features: ['Surge protection', 'Arc fault detection', 'Remote monitoring']
    },
    marketData: {
      averagePrice: 115000,
      priceRange: { min: 100000, max: 140000 },
      lastUpdated: '2024-01-15',
      supplier: 'Electrical Pro NG',
      availability: 'in-stock'
    },
    description: 'Comprehensive protection system ensuring safe and reliable solar system operation.'
  }
];

const categoryIcons = {
  panels: Sun,
  inverter: Zap,
  battery: Battery,
  controller: Settings,
  mounting: Package,
  protection: Shield
};

const categoryColors = {
  panels: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  inverter: 'bg-blue-100 text-blue-800 border-blue-200',
  battery: 'bg-green-100 text-green-800 border-green-200',
  controller: 'bg-purple-100 text-purple-800 border-purple-200',
  mounting: 'bg-gray-100 text-gray-800 border-gray-200',
  protection: 'bg-red-100 text-red-800 border-red-200'
};

export default function VisualCostAnalysis({ projectData, onUpdate, isCoordinator = false }: VisualCostAnalysisProps) {
  const [components, setComponents] = useState<ComponentData[]>(defaultComponents);
  const [selectedComponent, setSelectedComponent] = useState<ComponentData | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editingComponent, setEditingComponent] = useState<ComponentData | null>(null);
  const [priceUpdateMode, setPriceUpdateMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [view3DMode, setView3DMode] = useState(false);
  const [hoveredComponent, setHoveredComponent] = useState<string | null>(null);

  const totalCost = components.reduce((sum, comp) => sum + (comp.price * comp.quantity), 0);
  const totalComponents = components.reduce((sum, comp) => sum + comp.quantity, 0);

  const filteredComponents = components.filter(comp => {
    const matchesSearch = comp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         comp.specifications.brand?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         comp.specifications.model?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || comp.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleComponentClick = (component: ComponentData) => {
    setSelectedComponent(component);
  };

  const handleEditComponent = (component: ComponentData) => {
    setEditingComponent({ ...component });
    setIsEditing(true);
  };

  const handleSaveComponent = () => {
    if (editingComponent) {
      setComponents(prev => prev.map(comp => 
        comp.id === editingComponent.id ? editingComponent : comp
      ));
      setIsEditing(false);
      setEditingComponent(null);
      if (onUpdate) {
        onUpdate({ components: components });
      }
    }
  };

  const handlePriceUpdate = (componentId: string, newPrice: number) => {
    setComponents(prev => prev.map(comp => 
      comp.id === componentId 
        ? { 
            ...comp, 
            price: newPrice,
            marketData: {
              ...comp.marketData,
              lastUpdated: new Date().toISOString().split('T')[0]
            }
          }
        : comp
    ));
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'in-stock': return 'text-green-600';
      case 'limited': return 'text-yellow-600';
      case 'out-of-stock': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getAvailabilityIcon = (availability: string) => {
    switch (availability) {
      case 'in-stock': return CheckCircle;
      case 'limited': return AlertCircle;
      case 'out-of-stock': return X;
      default: return AlertCircle;
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Calculator className="h-8 w-8 text-primary" />
            Visual Cost Analysis
          </h1>
          <p className="text-gray-600 mt-2">Comprehensive solar system component breakdown with real-time pricing</p>
        </div>
        
        <div className="flex items-center gap-3">
          {/* 3D View Toggle */}
          <Button
            variant={view3DMode ? "default" : "outline"}
            onClick={() => setView3DMode(!view3DMode)}
            className="flex items-center gap-2 transition-all duration-300"
          >
            <Cube className={`h-4 w-4 transition-transform duration-300 ${
              view3DMode ? 'rotate-12' : 'rotate-0'
            }`} />
            {view3DMode ? '3D View Active' : 'Enable 3D View'}
          </Button>
          
          {isCoordinator && (
            <>
              <Button
                variant={priceUpdateMode ? "default" : "outline"}
                onClick={() => setPriceUpdateMode(!priceUpdateMode)}
                className="flex items-center gap-2"
              >
                {priceUpdateMode ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
                {priceUpdateMode ? 'Lock Prices' : 'Update Prices'}
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4" />
                Sync Market Data
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-600 text-sm font-medium">Total System Cost</p>
                <p className="text-2xl font-bold text-blue-900">{formatNaira(totalCost)}</p>
              </div>
              <div className="p-3 bg-blue-200 rounded-full">
                <Calculator className="h-6 w-6 text-blue-700" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-600 text-sm font-medium">Total Components</p>
                <p className="text-2xl font-bold text-green-900">{totalComponents} items</p>
              </div>
              <div className="p-3 bg-green-200 rounded-full">
                <Package className="h-6 w-6 text-green-700" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-600 text-sm font-medium">Average Cost/Component</p>
                <p className="text-2xl font-bold text-purple-900">{formatNaira(totalCost / components.length)}</p>
              </div>
              <div className="p-3 bg-purple-200 rounded-full">
                <TrendingUp className="h-6 w-6 text-purple-700" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search components, brands, or models..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={selectedCategory === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory('all')}
              >
                All Categories
              </Button>
              {Object.keys(categoryIcons).map(category => {
                const Icon = categoryIcons[category as keyof typeof categoryIcons];
                return (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className="flex items-center gap-1"
                  >
                    <Icon className="h-3 w-3" />
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </Button>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Components Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredComponents.map((component) => {
          const Icon = categoryIcons[component.category];
          const AvailabilityIcon = getAvailabilityIcon(component.marketData.availability);
          
          return (
            <Card 
              key={component.id} 
              className="group hover:shadow-xl transition-all duration-500 cursor-pointer border-2 hover:border-primary/50 overflow-hidden"
              onMouseEnter={() => setHoveredComponent(component.id)}
              onMouseLeave={() => setHoveredComponent(null)}
            >
              <div className="relative bg-gradient-to-br from-gray-50 via-white to-gray-100">
                {/* 3D Container with enhanced effects */}
                <div className={`relative w-full h-48 perspective-1000 transform-gpu transition-all duration-700 ${
                  view3DMode || hoveredComponent === component.id 
                    ? 'scale-105 rotate-y-12' 
                    : 'scale-100'
                }`}>
                  {/* 3D Shadow Base */}
                  <div className="absolute inset-0 bg-gradient-to-br from-black/5 via-transparent to-black/10 rounded-t-lg transform translate-x-2 translate-y-2 blur-sm" />
                  
                  {/* Main Component Image with 3D effects */}
                  <div className="relative w-full h-full transform-style-preserve-3d">
                    <img
                      src={component.image}
                      alt={component.name}
                      className={`w-full h-full object-contain rounded-t-lg transform transition-all duration-700 ${
                        view3DMode || hoveredComponent === component.id
                          ? 'rotateX-5 rotateY-5 scale-110'
                          : 'rotateX-0 rotateY-0 scale-100'
                      }`}
                      style={{
                        filter: view3DMode || hoveredComponent === component.id 
                          ? 'drop-shadow(8px 8px 16px rgba(0,0,0,0.3)) brightness(1.1)' 
                          : 'drop-shadow(2px 2px 8px rgba(0,0,0,0.1))'
                      }}
                    />
                    
                    {/* 3D Reflection Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent rounded-t-lg pointer-events-none" />
                    
                    {/* Interactive 3D Indicator */}
                    {(view3DMode || hoveredComponent === component.id) && (
                      <div className="absolute top-2 left-2 bg-primary/90 text-white px-2 py-1 rounded-md text-xs font-semibold flex items-center gap-1 animate-pulse">
                        <Cube className="h-3 w-3" />
                        3D View
                      </div>
                    )}
                  </div>
                </div>
                <Badge className={`absolute top-3 left-3 ${categoryColors[component.category]}`}>
                  <Icon className="h-3 w-3 mr-1" />
                  {component.category.charAt(0).toUpperCase() + component.category.slice(1)}
                </Badge>
                <div className={`absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-white/90 ${getAvailabilityColor(component.marketData.availability)}`}>
                  <AvailabilityIcon className="h-3 w-3" />
                  {component.marketData.availability.replace('-', ' ')}
                </div>
              </div>
              
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div>
                    <h3 
                      className="font-semibold text-lg text-gray-900 hover:text-primary transition-colors cursor-pointer line-clamp-2"
                      onClick={() => handleComponentClick(component)}
                    >
                      {component.name}
                    </h3>
                    <p className="text-sm text-gray-600">{component.specifications.brand} • {component.specifications.model}</p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-bold text-primary">{formatNaira(component.price)}</p>
                      <p className="text-xs text-gray-500">Qty: {component.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-gray-900">{formatNaira(component.price * component.quantity)}</p>
                      <p className="text-xs text-gray-500">Total</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-2 border-t">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleComponentClick(component)}
                      className="flex items-center gap-1"
                    >
                      <Eye className="h-3 w-3" />
                      View Details
                    </Button>
                    
                    {isCoordinator && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditComponent(component)}
                        className="flex items-center gap-1"
                      >
                        <Edit3 className="h-3 w-3" />
                        Edit
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Component Detail Modal */}
      <Dialog open={!!selectedComponent} onOpenChange={() => setSelectedComponent(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedComponent && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-3 text-xl">
                  {React.createElement(categoryIcons[selectedComponent.category], { className: "h-6 w-6 text-primary" })}
                  {selectedComponent.name}
                </DialogTitle>
              </DialogHeader>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  {/* Enhanced 3D Component Preview */}
                  <div className="relative bg-gradient-to-br from-gray-50 via-white to-gray-100 rounded-lg p-4">
                    <div className="relative w-full h-64 perspective-1000 transform-gpu">
                      {/* 3D Shadow Base */}
                      <div className="absolute inset-0 bg-gradient-to-br from-black/10 via-transparent to-black/20 rounded-lg transform translate-x-3 translate-y-3 blur-md" />
                      
                      {/* Main Component with 3D Transform */}
                      <div className="relative w-full h-full transform-style-preserve-3d">
                        <img
                          src={selectedComponent.image}
                          alt={selectedComponent.name}
                          className="w-full h-full object-contain rounded-lg transform rotateX-10 rotateY-10 scale-110 transition-all duration-1000"
                          style={{
                            filter: 'drop-shadow(12px 12px 24px rgba(0,0,0,0.4)) brightness(1.15) contrast(1.1)'
                          }}
                        />
                        
                        {/* Multiple Reflection Layers */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-transparent rounded-lg pointer-events-none" />
                        <div className="absolute inset-0 bg-gradient-to-tl from-blue-200/20 via-transparent to-transparent rounded-lg pointer-events-none" />
                        
                        {/* Interactive Controls */}
                        <div className="absolute bottom-2 right-2 flex gap-2">
                          <div className="bg-primary/90 text-white px-2 py-1 rounded-md text-xs font-semibold flex items-center gap-1">
                            <MousePointer2 className="h-3 w-3" />
                            Interactive 3D
                          </div>
                          <div className="bg-green-500/90 text-white px-2 py-1 rounded-md text-xs font-semibold flex items-center gap-1">
                            <RotateCcw className="h-3 w-3 animate-spin" />
                            Enhanced View
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Market Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Current Price:</span>
                        <span className="font-semibold">{formatNaira(selectedComponent.price)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Market Average:</span>
                        <span className="font-semibold">{formatNaira(selectedComponent.marketData.averagePrice)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Price Range:</span>
                        <span className="font-semibold">
                          {formatNaira(selectedComponent.marketData.priceRange.min)} - {formatNaira(selectedComponent.marketData.priceRange.max)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Supplier:</span>
                        <span className="font-semibold">{selectedComponent.marketData.supplier}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Last Updated:</span>
                        <span className="font-semibold">{selectedComponent.marketData.lastUpdated}</span>
                      </div>
                      
                      <div className="pt-2">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">Price Position</span>
                          <span className="text-sm font-medium">
                            {((selectedComponent.price - selectedComponent.marketData.priceRange.min) / 
                              (selectedComponent.marketData.priceRange.max - selectedComponent.marketData.priceRange.min) * 100).toFixed(0)}%
                          </span>
                        </div>
                        <Progress 
                          value={(selectedComponent.price - selectedComponent.marketData.priceRange.min) / 
                                 (selectedComponent.marketData.priceRange.max - selectedComponent.marketData.priceRange.min) * 100}
                          className="h-2"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Specifications</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {Object.entries(selectedComponent.specifications).map(([key, value]) => {
                        if (key === 'features') return null;
                        return (
                          <div key={key} className="flex justify-between">
                            <span className="text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                            <span className="font-semibold">{value}</span>
                          </div>
                        );
                      })}
                    </CardContent>
                  </Card>
                  
                  {selectedComponent.specifications.features && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Key Features</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {selectedComponent.specifications.features.map((feature, index) => (
                            <li key={index} className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600" />
                              <span className="text-sm">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  )}
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Description</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700 leading-relaxed">{selectedComponent.description}</p>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Cost Breakdown</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Unit Price:</span>
                        <span className="font-semibold">{formatNaira(selectedComponent.price)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Quantity:</span>
                        <span className="font-semibold">{selectedComponent.quantity}</span>
                      </div>
                      <div className="flex justify-between border-t pt-2">
                        <span className="text-gray-900 font-medium">Total Cost:</span>
                        <span className="font-bold text-lg text-primary">
                          {formatNaira(selectedComponent.price * selectedComponent.quantity)}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Component Modal */}
      <Dialog open={isEditing} onOpenChange={() => setIsEditing(false)}>
        <DialogContent className="max-w-2xl">
          {editingComponent && (
            <>
              <DialogHeader>
                <DialogTitle>Edit Component - {editingComponent.name}</DialogTitle>
              </DialogHeader>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-price">Price (₦)</Label>
                    <Input
                      id="edit-price"
                      type="number"
                      value={editingComponent.price}
                      onChange={(e) => setEditingComponent(prev => prev ? {
                        ...prev,
                        price: parseFloat(e.target.value) || 0
                      } : null)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-quantity">Quantity</Label>
                    <Input
                      id="edit-quantity"
                      type="number"
                      value={editingComponent.quantity}
                      onChange={(e) => setEditingComponent(prev => prev ? {
                        ...prev,
                        quantity: parseInt(e.target.value) || 1
                      } : null)}
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="edit-supplier">Supplier</Label>
                  <Input
                    id="edit-supplier"
                    value={editingComponent.marketData.supplier}
                    onChange={(e) => setEditingComponent(prev => prev ? {
                      ...prev,
                      marketData: {
                        ...prev.marketData,
                        supplier: e.target.value
                      }
                    } : null)}
                  />
                </div>
                
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSaveComponent} className="flex items-center gap-2">
                    <Save className="h-4 w-4" />
                    Save Changes
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}