import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DollarSign, ChevronLeft, ChevronRight, Calculator, Package, Zap, Eye, List } from 'lucide-react';
import { formatNaira, NIGERIA_ELECTRICITY_RATES } from '@/lib/currency';
import VisualCostAnalysis from '../VisualCostAnalysis';

interface CostAnalysisStepProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function CostAnalysisStep({ data, onUpdate, onNext, onPrevious }: CostAnalysisStepProps) {
  const [equipmentCost, setEquipmentCost] = useState(data.costAnalysis?.equipmentCost || '');
  const [installationCost, setInstallationCost] = useState(data.costAnalysis?.installationCost || '');
  const [softCosts, setSoftCosts] = useState(data.costAnalysis?.softCosts || '');
  const [annualOMCost, setAnnualOMCost] = useState(data.costAnalysis?.annualOMCost || '');
  const [electricityRate, setElectricityRate] = useState(data.costAnalysis?.electricityRate || NIGERIA_ELECTRICITY_RATES.COMMERCIAL.toString());
  const [components, setComponents] = useState(data.costAnalysis?.components || [
    { name: 'Monocrystalline Solar Panels (500W x 20)', price: 2400000, quantity: 1 },
    { name: 'Pure Sine Wave Inverter (10kW)', price: 850000, quantity: 1 },
    { name: 'MPPT Charge Controller (60A)', price: 180000, quantity: 2 },
    { name: 'Deep Cycle Lithium Batteries (200Ah)', price: 320000, quantity: 4 },
    { name: 'Mounting System & Rails', price: 240000, quantity: 1 },
    { name: 'DC/AC Breakers & Protection', price: 120000, quantity: 1 },
  ]);

  const handleNext = () => {
    onUpdate({
      ...data,
      costAnalysis: {
        equipmentCost: calculatedEquipmentCost,
        installationCost: installationCost ? parseFloat(installationCost) : 0,
        softCosts: softCosts ? parseFloat(softCosts) : 0,
        annualOMCost: annualOMCost ? parseFloat(annualOMCost) : 0,
        electricityRate: electricityRate ? parseFloat(electricityRate) : NIGERIA_ELECTRICITY_RATES.COMMERCIAL,
        components: components
      }
    });
    onNext();
  };

  const addComponent = () => {
    setComponents([...components, { name: '', price: 0, quantity: 1 }]);
  };

  const updateComponent = (index: number, field: string, value: any) => {
    const updated = [...components];
    updated[index] = { ...updated[index], [field]: value };
    setComponents(updated);
  };

  const removeComponent = (index: number) => {
    setComponents(components.filter((_, i) => i !== index));
  };

  const calculatedEquipmentCost = components.reduce((sum, comp) => sum + (comp.price * comp.quantity), 0);
  const totalCapitalCost = calculatedEquipmentCost + 
                           (parseFloat(installationCost) || 0) + 
                           (parseFloat(softCosts) || 0);
  const canProceed = calculatedEquipmentCost > 0;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            Cost Analysis (Nigerian Naira)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="traditional" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="traditional" className="flex items-center gap-2">
                <List className="h-4 w-4" />
                Traditional View
              </TabsTrigger>
              <TabsTrigger value="visual" className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                Visual Analysis
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="traditional" className="mt-6">
               <div className="space-y-6">
          {/* Component Breakdown Section */}
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Package className="h-5 w-5" />
                Solar System Components
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {components.map((component, index) => (
                <div key={index} className="grid grid-cols-12 gap-3 items-center p-3 border rounded-lg">
                  <div className="col-span-5">
                    <Input
                      placeholder="Component name"
                      value={component.name}
                      onChange={(e) => updateComponent(index, 'name', e.target.value)}
                      className="text-sm"
                    />
                  </div>
                  <div className="col-span-3">
                    <Input
                      type="number"
                      placeholder="Price (₦)"
                      value={component.price}
                      onChange={(e) => updateComponent(index, 'price', parseFloat(e.target.value) || 0)}
                      className="text-sm"
                    />
                  </div>
                  <div className="col-span-2">
                    <Input
                      type="number"
                      placeholder="Qty"
                      value={component.quantity}
                      onChange={(e) => updateComponent(index, 'quantity', parseInt(e.target.value) || 1)}
                      className="text-sm"
                    />
                  </div>
                  <div className="col-span-2 text-right">
                    <span className="text-sm font-semibold text-primary">
                      {formatNaira(component.price * component.quantity)}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeComponent(index)}
                      className="ml-2 text-destructive"
                    >
                      ×
                    </Button>
                  </div>
                </div>
              ))}
              <Button variant="outline" onClick={addComponent} className="w-full">
                Add Component
              </Button>
              <div className="pt-3 border-t">
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total Equipment Cost:</span>
                  <span className="text-primary">
                    {formatNaira(calculatedEquipmentCost)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="equipmentCost">Total Equipment Cost (₦) *</Label>
                <Input
                  id="equipmentCost"
                  type="number"
                  step="100000"
                  value={calculatedEquipmentCost}
                  onChange={(e) => setEquipmentCost(e.target.value)}
                  placeholder="Auto-calculated from components"
                  className="mt-1"
                  readOnly
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Auto-calculated from component breakdown above
                </p>
              </div>
              
              <div>
                <Label htmlFor="installationCost">Installation Cost (₦)</Label>
                <Input
                  id="installationCost"
                  type="number"
                  step="50000"
                  value={installationCost}
                  onChange={(e) => setInstallationCost(e.target.value)}
                  placeholder="Enter installation cost"
                  className="mt-1"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Labor, electrical work, commissioning
                </p>
              </div>

              <div>
                <Label htmlFor="softCosts">Soft Costs (₦)</Label>
                <Input
                  id="softCosts"
                  type="number"
                  step="25000"
                  value={softCosts}
                  onChange={(e) => setSoftCosts(e.target.value)}
                  placeholder="Engineering, permits, etc."
                  className="mt-1"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Engineering, permits, inspections, documentation
                </p>
              </div>

              <div>
                <Label htmlFor="annualOMCost">Annual O&M Cost (₦)</Label>
                <Input
                  id="annualOMCost"
                  type="number"
                  step="10000"
                  value={annualOMCost}
                  onChange={(e) => setAnnualOMCost(e.target.value)}
                  placeholder="Annual operations & maintenance"
                  className="mt-1"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Cleaning, monitoring, minor repairs
                </p>
              </div>

              <div>
                <Label htmlFor="electricityRate">Electricity Rate (₦/kWh)</Label>
                <Input
                  id="electricityRate"
                  type="number"
                  step="1"
                  value={electricityRate}
                  onChange={(e) => setElectricityRate(e.target.value)}
                  placeholder="Current electricity rate"
                  className="mt-1"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Current: Residential {formatNaira(NIGERIA_ELECTRICITY_RATES.RESIDENTIAL)}, 
                  Commercial {formatNaira(NIGERIA_ELECTRICITY_RATES.COMMERCIAL)}, 
                  Industrial {formatNaira(NIGERIA_ELECTRICITY_RATES.INDUSTRIAL)} per kWh
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="border rounded-lg p-4 bg-primary/5">
                <h4 className="font-medium mb-3 text-primary">Professional Cost Summary</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="font-medium">Equipment:</span>
                    <span className="text-primary font-semibold">
                      {formatNaira(parseFloat(equipmentCost) || 0)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Installation:</span>
                    <span className="text-primary font-semibold">
                      {formatNaira(parseFloat(installationCost) || 0)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Soft Costs:</span>
                    <span className="text-primary font-semibold">
                      {formatNaira(parseFloat(softCosts) || 0)}
                    </span>
                  </div>
                  <hr className="my-2 border-primary/20" />
                  <div className="flex justify-between text-lg">
                    <span className="font-bold">Total Capital:</span>
                    <span className="text-primary font-bold">
                      {formatNaira(totalCapitalCost)}
                    </span>
                  </div>
                  <hr className="my-2 border-primary/20" />
                  <div className="flex justify-between">
                    <span className="font-medium">Annual O&M:</span>
                    <span className="text-orange-600 font-semibold">
                      {formatNaira(parseFloat(annualOMCost) || 0)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Electricity Rate:</span>
                    <span className="text-green-600 font-semibold">
                      {formatNaira(parseFloat(electricityRate) || NIGERIA_ELECTRICITY_RATES.COMMERCIAL)}/kWh
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-muted/50 rounded-lg">
                <h5 className="font-medium mb-2">Cost Benchmarks (Nigeria)</h5>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>• Typical solar cost: ₦800-1,200 per watt installed</p>
                  <p>• O&M costs: 1-2% of capital cost annually</p>
                  <p>• Soft costs: 15-25% of total project cost</p>
                  <p>• Grid electricity costs rising ~10% annually</p>
                </div>
              </div>
            </div>
          </div>
                </div>
              </TabsContent>
              
              <TabsContent value="visual" className="mt-6">
                <VisualCostAnalysis 
                  data={data} 
                  onUpdate={onUpdate}
                  components={components}
                  onComponentsUpdate={setComponents}
                  isCoordinator={true}
                  userRole="coordinator"
                />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrevious} className="flex items-center gap-2">
          <ChevronLeft className="h-4 w-4" />
          Back to Energy Model
        </Button>
        <Button 
          onClick={handleNext} 
          disabled={!canProceed}
          className="flex items-center gap-2"
        >
          Continue to Emissions
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}