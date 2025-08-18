import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ChevronLeft, ChevronRight, Package, Zap, Battery, Sun, Settings, Plus, Trash2 } from 'lucide-react';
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
    <div className="space-y-6 animate-fade-in">
      <Card className="professional-card report-header">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Package className="h-6 w-6 animate-float" />
            Detailed Component Analysis & Specifications
          </CardTitle>
          <p className="text-white/90 text-sm">
            Professional component breakdown with specifications, certifications, and pricing
          </p>
        </CardHeader>
      </Card>

      <div className="space-y-6">
        {components.map((component, index) => {
          const Icon = getComponentIcon(component.type);
          return (
            <Card key={component.id} className="professional-card border-primary/20">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Icon className="h-5 w-5 text-primary" />
                    Component #{index + 1}
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeComponent(component.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Component Type</Label>
                    <Select
                      value={component.type}
                      onValueChange={(value) => updateComponent(component.id, 'type', value)}
                    >
                      <SelectTrigger>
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
                    <Label>Component Name</Label>
                    <Input
                      value={component.name}
                      onChange={(e) => updateComponent(component.id, 'name', e.target.value)}
                      placeholder="e.g., Solar Panel"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Brand</Label>
                    <Input
                      value={component.brand}
                      onChange={(e) => updateComponent(component.id, 'brand', e.target.value)}
                      placeholder="e.g., Canadian Solar"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Model</Label>
                    <Input
                      value={component.model}
                      onChange={(e) => updateComponent(component.id, 'model', e.target.value)}
                      placeholder="e.g., CS6K-MS 500W"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Quantity</Label>
                    <Input
                      type="number"
                      value={component.quantity}
                      onChange={(e) => updateComponent(component.id, 'quantity', parseInt(e.target.value) || 0)}
                      placeholder="1"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Unit Price (₦)</Label>
                    <Input
                      type="number"
                      value={component.unitPrice}
                      onChange={(e) => updateComponent(component.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                      placeholder="0"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Technical Specifications</Label>
                  <Textarea
                    value={component.specifications}
                    onChange={(e) => updateComponent(component.id, 'specifications', e.target.value)}
                    placeholder="e.g., 500W, 21.2% efficiency, 144 half-cells, operating temp: -40°C to +85°C"
                    rows={2}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Warranty</Label>
                    <Input
                      value={component.warranty}
                      onChange={(e) => updateComponent(component.id, 'warranty', e.target.value)}
                      placeholder="e.g., 25 years performance, 12 years product"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Certifications</Label>
                    <Input
                      value={component.certifications.join(', ')}
                      onChange={(e) => updateComponent(component.id, 'certifications', e.target.value.split(', ').filter(cert => cert.trim()))}
                      placeholder="e.g., IEC 61215, IEC 61730, UL 1703"
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-primary/20">
                  <div className="text-sm text-muted-foreground">
                    {component.quantity} × {formatNaira(component.unitPrice)}
                  </div>
                  <div className="text-lg font-bold text-primary">
                    Total: {formatNaira(component.totalPrice)}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}

        <Card className="border-dashed border-2 border-primary/30">
          <CardContent className="p-6">
            <Button
              variant="outline"
              onClick={addComponent}
              className="w-full flex items-center gap-2 h-12"
            >
              <Plus className="h-5 w-5" />
              Add New Component
            </Button>
          </CardContent>
        </Card>

        {/* Cost Summary */}
        <Card className="professional-card bg-gradient-to-r from-primary/5 to-success/5">
          <CardHeader>
            <CardTitle className="text-center">Component Cost Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-primary">{components.length}</div>
                <div className="text-sm text-muted-foreground">Total Components</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-success">
                  {components
                    .filter(comp => comp.type === 'panel')
                    .reduce((sum, comp) => sum + (parseInt(comp.specifications.match(/(\d+)W/)?.[1] || '0') * comp.quantity), 0)
                    .toLocaleString()}W
                </div>
                <div className="text-sm text-muted-foreground">Total System Power</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-chart-3">{formatNaira(totalCost)}</div>
                <div className="text-sm text-muted-foreground">Total Equipment Cost</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrevious} className="flex items-center gap-2">
          <ChevronLeft className="h-4 w-4" />
          Back to Cost Analysis
        </Button>
        <Button onClick={handleNext} className="flex items-center gap-2">
          Continue to Emissions
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}