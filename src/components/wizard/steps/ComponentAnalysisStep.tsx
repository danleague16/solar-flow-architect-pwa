import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ChevronLeft, ChevronRight, Package, Zap, Battery, Sun, Settings, Plus, Trash2, Sparkles, Award, Shield, TrendingUp } from 'lucide-react';
import { formatNaira } from '@/lib/currency';

interface ComponentAnalysisStepProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

interface Component {
  id: string;
  type: 'panel' | 'inverter' | 'battery' | 'controller' | 'mounting' | 'protection' | 'other';
  name: string;
  brand: string;
  model: string;
  specifications: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  efficiency?: number;
  warranty: string;
  certifications: string[];
}

const componentTypes = [
  { value: 'panel', label: 'Solar Panels', icon: Sun },
  { value: 'inverter', label: 'Inverters', icon: Zap },
  { value: 'battery', label: 'Batteries', icon: Battery },
  { value: 'controller', label: 'Charge Controllers', icon: Settings },
  { value: 'mounting', label: 'Mounting Systems', icon: Package },
  { value: 'protection', label: 'Protection Equipment', icon: Settings },
  { value: 'other', label: 'Other Components', icon: Package }
];

const defaultComponents: Component[] = [
  {
    id: '1',
    type: 'panel',
    name: 'Monocrystalline Solar Panel',
    brand: 'Canadian Solar',
    model: 'CS6K-MS 500W',
    specifications: '500W, 21.2% efficiency, 144 half-cells',
    quantity: 20,
    unitPrice: 120000,
    totalPrice: 2400000,
    efficiency: 21.2,
    warranty: '25 years performance, 12 years product',
    certifications: ['IEC 61215', 'IEC 61730', 'UL 1703']
  },
  {
    id: '2',
    type: 'inverter',
    name: 'Pure Sine Wave Inverter',
    brand: 'Victron Energy',
    model: 'MultiPlus-II 10kVA',
    specifications: '10kW continuous, 20kW peak, 96% efficiency',
    quantity: 1,
    unitPrice: 850000,
    totalPrice: 850000,
    efficiency: 96,
    warranty: '5 years',
    certifications: ['CE', 'RoHS', 'UN38.3']
  }
];

export default function ComponentAnalysisStep({ data, onUpdate, onNext, onPrevious }: ComponentAnalysisStepProps) {
  const [components, setComponents] = useState<Component[]>(
    data.componentAnalysis?.components || defaultComponents
  );

  const handleNext = () => {
    onUpdate({
      ...data,
      componentAnalysis: {
        components: components,
        totalCost: components.reduce((sum, comp) => sum + comp.totalPrice, 0),
        totalPower: components
          .filter(comp => comp.type === 'panel')
          .reduce((sum, comp) => sum + (parseInt(comp.specifications.match(/(\d+)W/)?.[1] || '0') * comp.quantity), 0)
      }
    });
    onNext();
  };

  const addComponent = () => {
    const newComponent: Component = {
      id: Date.now().toString(),
      type: 'other',
      name: '',
      brand: '',
      model: '',
      specifications: '',
      quantity: 1,
      unitPrice: 0,
      totalPrice: 0,
      warranty: '',
      certifications: []
    };
    setComponents([...components, newComponent]);
  };

  const updateComponent = (id: string, field: keyof Component, value: any) => {
    setComponents(components.map(comp => {
      if (comp.id === id) {
        const updated = { ...comp, [field]: value };
        if (field === 'quantity' || field === 'unitPrice') {
          updated.totalPrice = updated.quantity * updated.unitPrice;
        }
        return updated;
      }
      return comp;
    }));
  };

  const removeComponent = (id: string) => {
    setComponents(components.filter(comp => comp.id !== id));
  };

  const getComponentIcon = (type: string) => {
    const componentType = componentTypes.find(ct => ct.value === type);
    return componentType ? componentType.icon : Package;
  };

  const totalCost = components.reduce((sum, comp) => sum + comp.totalPrice, 0);

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-700">
      {/* Progress Indicator */}
      <div className="flex items-center justify-center mb-6">
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">✓</div>
          <div className="w-16 h-1 bg-green-500"></div>
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">✓</div>
          <div className="w-16 h-1 bg-green-500"></div>
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">✓</div>
          <div className="w-16 h-1 bg-green-500"></div>
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-semibold animate-pulse">4</div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 p-8 text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 animate-pulse"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
              <Package className="h-8 w-8 animate-bounce" />
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-2">Component Analysis & Specifications</h1>
              <p className="text-white/90 text-lg">Professional component breakdown with detailed specifications, certifications, and pricing analysis</p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span>Certified Components</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4" />
              <span>Quality Assured</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              <span>Cost Optimized</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {components.map((component, index) => {
          const Icon = getComponentIcon(component.type);
          return (
            <Card key={component.id} className="border-0 shadow-xl bg-gradient-to-br from-white to-gray-50/50 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200 rounded-t-lg">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-3 text-lg">
                    <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-gray-800">Component #{index + 1}</span>
                      <p className="text-sm text-gray-600 font-normal mt-1">{componentTypes.find(ct => ct.value === component.type)?.label || 'Component'}</p>
                    </div>
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeComponent(component.id)}
                    className="text-red-500 hover:text-red-700 hover:bg-red-50 transition-all duration-200 rounded-lg p-2"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                      <Settings className="h-4 w-4 text-purple-500" />
                      Component Type
                    </Label>
                    <Select
                      value={component.type}
                      onValueChange={(value) => updateComponent(component.id, 'type', value)}
                    >
                      <SelectTrigger className="h-12 border-2 border-gray-200 focus:border-purple-400 focus:ring-purple-400/20 transition-all duration-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {componentTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            <div className="flex items-center gap-2">
                              <type.icon className="h-4 w-4" />
                              {type.label}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-gray-700">Component Name</Label>
                    <Input
                      value={component.name}
                      onChange={(e) => updateComponent(component.id, 'name', e.target.value)}
                      placeholder="e.g., Solar Panel"
                      className="h-12 border-2 border-gray-200 focus:border-purple-400 focus:ring-purple-400/20 transition-all duration-200"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-gray-700">Brand</Label>
                    <Input
                      value={component.brand}
                      onChange={(e) => updateComponent(component.id, 'brand', e.target.value)}
                      placeholder="e.g., Canadian Solar"
                      className="h-12 border-2 border-gray-200 focus:border-purple-400 focus:ring-purple-400/20 transition-all duration-200"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-gray-700">Model</Label>
                    <Input
                      value={component.model}
                      onChange={(e) => updateComponent(component.id, 'model', e.target.value)}
                      placeholder="e.g., CS6K-MS 500W"
                      className="h-12 border-2 border-gray-200 focus:border-purple-400 focus:ring-purple-400/20 transition-all duration-200"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-gray-700">Quantity</Label>
                    <Input
                      type="number"
                      value={component.quantity}
                      onChange={(e) => updateComponent(component.id, 'quantity', parseInt(e.target.value) || 0)}
                      placeholder="1"
                      className="h-12 border-2 border-gray-200 focus:border-purple-400 focus:ring-purple-400/20 transition-all duration-200"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-gray-700">Unit Price (₦)</Label>
                    <Input
                      type="number"
                      value={component.unitPrice}
                      onChange={(e) => updateComponent(component.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                      placeholder="0"
                      className="h-12 border-2 border-gray-200 focus:border-purple-400 focus:ring-purple-400/20 transition-all duration-200"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-blue-500" />
                    Technical Specifications
                  </Label>
                  <Textarea
                    value={component.specifications}
                    onChange={(e) => updateComponent(component.id, 'specifications', e.target.value)}
                    placeholder="e.g., 500W, 21.2% efficiency, 144 half-cells, operating temp: -40°C to +85°C"
                    rows={3}
                    className="border-2 border-gray-200 focus:border-purple-400 focus:ring-purple-400/20 transition-all duration-200 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                      <Shield className="h-4 w-4 text-green-500" />
                      Warranty
                    </Label>
                    <Input
                      value={component.warranty}
                      onChange={(e) => updateComponent(component.id, 'warranty', e.target.value)}
                      placeholder="e.g., 25 years performance, 12 years product"
                      className="h-12 border-2 border-gray-200 focus:border-purple-400 focus:ring-purple-400/20 transition-all duration-200"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                      <Award className="h-4 w-4 text-yellow-500" />
                      Certifications
                    </Label>
                    <Input
                      value={component.certifications.join(', ')}
                      onChange={(e) => updateComponent(component.id, 'certifications', e.target.value.split(', ').filter(cert => cert.trim()))}
                      placeholder="e.g., IEC 61215, IEC 61730, UL 1703"
                      className="h-12 border-2 border-gray-200 focus:border-purple-400 focus:ring-purple-400/20 transition-all duration-200"
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-gray-200 bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">{component.quantity}</span> × <span className="font-medium">{formatNaira(component.unitPrice)}</span>
                  </div>
                  <div className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Total: {formatNaira(component.totalPrice)}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}

        <Card className="border-dashed border-2 border-purple-300 bg-gradient-to-br from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 transition-all duration-300">
          <CardContent className="p-6">
            <Button
              variant="outline"
              onClick={addComponent}
              className="w-full flex items-center gap-3 h-14 text-lg font-semibold border-2 border-purple-300 hover:border-purple-500 hover:bg-purple-50 transition-all duration-300 rounded-xl group"
            >
              <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg text-white group-hover:scale-110 transition-transform duration-300">
                <Plus className="h-5 w-5" />
              </div>
              Add New Component
            </Button>
          </CardContent>
        </Card>

        {/* Cost Summary */}
        <Card className="border-0 shadow-xl bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
          <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-t-lg">
            <CardTitle className="text-center text-xl flex items-center justify-center gap-3">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <TrendingUp className="h-6 w-6" />
              </div>
              Component Cost Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="p-6 bg-white/60 rounded-xl backdrop-blur-sm border border-purple-200/50">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">{components.length}</div>
                <div className="text-sm text-gray-600 font-medium">Total Components</div>
                <div className="mt-2 text-xs text-gray-500">System modules configured</div>
              </div>
              <div className="p-6 bg-white/60 rounded-xl backdrop-blur-sm border border-green-200/50">
                <div className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-2">
                  {components
                    .filter(comp => comp.type === 'panel')
                    .reduce((sum, comp) => sum + (parseInt(comp.specifications.match(/(\d+)W/)?.[1] || '0') * comp.quantity), 0)
                    .toLocaleString()}W
                </div>
                <div className="text-sm text-gray-600 font-medium">Total System Power</div>
                <div className="mt-2 text-xs text-gray-500">Peak generation capacity</div>
              </div>
              <div className="p-6 bg-white/60 rounded-xl backdrop-blur-sm border border-yellow-200/50">
                <div className="text-3xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent mb-2">{formatNaira(totalCost)}</div>
                <div className="text-sm text-gray-600 font-medium">Total Equipment Cost</div>
                <div className="mt-2 text-xs text-gray-500">Excluding installation</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-4">
        <Button 
          variant="outline" 
          onClick={onPrevious} 
          className="group px-6 py-3 border-2 border-gray-300 hover:border-purple-400 hover:bg-purple-50 transition-all duration-300 rounded-xl"
        >
          <ChevronLeft className="h-4 w-4 mr-2 transition-transform duration-300 group-hover:-translate-x-1" />
          Back to Analysis
        </Button>
        <Button 
          onClick={handleNext} 
          className="group relative overflow-hidden px-8 py-3 text-lg font-semibold rounded-xl transition-all duration-300 transform bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl hover:scale-105"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <span className="relative z-10 flex items-center gap-3">
            Continue to Emissions
            <ChevronRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </Button>
      </div>
    </div>
  );
}