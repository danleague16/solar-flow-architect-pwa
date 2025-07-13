
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus, Trash2, Calculator, Lightbulb, AirVent, Tv, Refrigerator } from 'lucide-react';

interface Appliance {
  id: string;
  name: string;
  power: number;
  hours: number;
  quantity: number;
}

interface LoadCalculatorProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoadCalculator: React.FC<LoadCalculatorProps> = ({ isOpen, onClose }) => {
  const [appliances, setAppliances] = useState<Appliance[]>([
    { id: '1', name: 'LED Bulb', power: 9, hours: 6, quantity: 8 },
    { id: '2', name: 'Ceiling Fan', power: 75, hours: 8, quantity: 3 },
    { id: '3', name: 'LED TV', power: 120, hours: 5, quantity: 1 },
    { id: '4', name: 'Refrigerator', power: 150, hours: 24, quantity: 1 },
  ]);

  const [newAppliance, setNewAppliance] = useState({
    name: '',
    power: 0,
    hours: 0,
    quantity: 1,
  });

  const addAppliance = () => {
    if (newAppliance.name && newAppliance.power > 0) {
      const appliance: Appliance = {
        id: Date.now().toString(),
        ...newAppliance,
      };
      setAppliances(prev => [...prev, appliance]);
      setNewAppliance({ name: '', power: 0, hours: 0, quantity: 1 });
    }
  };

  const removeAppliance = (id: string) => {
    setAppliances(prev => prev.filter(app => app.id !== id));
  };

  const updateAppliance = (id: string, field: keyof Appliance, value: string | number) => {
    setAppliances(prev => prev.map(app => 
      app.id === id ? { ...app, [field]: value } : app
    ));
  };

  const totalPower = appliances.reduce((sum, app) => sum + (app.power * app.quantity), 0);
  const totalEnergy = appliances.reduce((sum, app) => sum + (app.power * app.hours * app.quantity / 1000), 0);

  const getApplianceIcon = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes('bulb') || lower.includes('light')) return <Lightbulb className="h-4 w-4" />;
    if (lower.includes('fan')) return <AirVent className="h-4 w-4" />;
    if (lower.includes('tv')) return <Tv className="h-4 w-4" />;
    if (lower.includes('refrigerator') || lower.includes('fridge')) return <Refrigerator className="h-4 w-4" />;
    return <Calculator className="h-4 w-4" />;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            Load Calculator - AB Tech Multisystem LTD
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Appliances List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Appliances</h3>
              <Badge variant="outline">{appliances.length} items</Badge>
            </div>

            <div className="space-y-2 max-h-60 overflow-y-auto">
              {appliances.map(appliance => (
                <Card key={appliance.id} className="p-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      {getApplianceIcon(appliance.name)}
                    </div>
                    <div className="flex-1 grid grid-cols-4 gap-2">
                      <Input
                        value={appliance.name}
                        onChange={(e) => updateAppliance(appliance.id, 'name', e.target.value)}
                        placeholder="Appliance name"
                      />
                      <Input
                        type="number"
                        value={appliance.power}
                        onChange={(e) => updateAppliance(appliance.id, 'power', parseInt(e.target.value) || 0)}
                        placeholder="Power (W)"
                      />
                      <Input
                        type="number"
                        value={appliance.hours}
                        onChange={(e) => updateAppliance(appliance.id, 'hours', parseInt(e.target.value) || 0)}
                        placeholder="Hours/day"
                      />
                      <Input
                        type="number"
                        value={appliance.quantity}
                        onChange={(e) => updateAppliance(appliance.id, 'quantity', parseInt(e.target.value) || 1)}
                        placeholder="Qty"
                      />
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeAppliance(appliance.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="mt-2 flex gap-2 text-xs text-muted-foreground">
                    <span>Total Power: {appliance.power * appliance.quantity}W</span>
                    <span>Daily Energy: {(appliance.power * appliance.hours * appliance.quantity / 1000).toFixed(2)} kWh</span>
                  </div>
                </Card>
              ))}
            </div>

            {/* Add New Appliance */}
            <Card className="p-4 border-dashed">
              <h4 className="font-medium mb-3">Add New Appliance</h4>
              <div className="grid grid-cols-4 gap-2 mb-3">
                <Input
                  value={newAppliance.name}
                  onChange={(e) => setNewAppliance(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Name"
                />
                <Input
                  type="number"
                  value={newAppliance.power || ''}
                  onChange={(e) => setNewAppliance(prev => ({ ...prev, power: parseInt(e.target.value) || 0 }))}
                  placeholder="Power (W)"
                />
                <Input
                  type="number"
                  value={newAppliance.hours || ''}
                  onChange={(e) => setNewAppliance(prev => ({ ...prev, hours: parseInt(e.target.value) || 0 }))}
                  placeholder="Hours/day"
                />
                <Input
                  type="number"
                  value={newAppliance.quantity || ''}
                  onChange={(e) => setNewAppliance(prev => ({ ...prev, quantity: parseInt(e.target.value) || 1 }))}
                  placeholder="Quantity"
                />
              </div>
              <Button onClick={addAppliance} className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Add Appliance
              </Button>
            </Card>
          </div>

          {/* Summary and Recommendations */}
          <div className="space-y-4">
            <Card className="p-4 bg-gradient-to-br from-primary/5 to-orange-500/5">
              <h3 className="font-semibold mb-3">Load Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Total Power:</span>
                  <span className="font-medium">{totalPower}W</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Daily Energy:</span>
                  <span className="font-medium">{totalEnergy.toFixed(2)} kWh</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Peak Load:</span>
                  <span className="font-medium">{Math.max(...appliances.map(a => a.power * a.quantity))}W</span>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="font-semibold mb-3">Recommended System</h3>
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Calculator className="h-4 w-4 text-blue-600" />
                    <span className="font-medium text-blue-900">Inverter</span>
                  </div>
                  <p className="text-sm text-blue-800">{Math.ceil(totalPower * 1.25 / 1000)}KVA Pure Sine Wave</p>
                </div>

                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Calculator className="h-4 w-4 text-green-600" />
                    <span className="font-medium text-green-900">Battery Bank</span>
                  </div>
                  <p className="text-sm text-green-800">{Math.ceil(totalEnergy * 2 / 12 * 100)}Ah @ 12V</p>
                  <p className="text-xs text-green-700 mt-1">2 days backup</p>
                </div>

                <div className="p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Calculator className="h-4 w-4 text-yellow-600" />
                    <span className="font-medium text-yellow-900">Solar Panels</span>
                  </div>
                  <p className="text-sm text-yellow-800">{Math.ceil(totalEnergy * 1.3 / 5)}x 300W panels</p>
                  <p className="text-xs text-yellow-700 mt-1">Assuming 5 peak sun hours</p>
                </div>
              </div>
            </Card>

            <div className="flex gap-2">
              <Button onClick={onClose} variant="outline" className="flex-1">
                Close
              </Button>
              <Button className="flex-1">
                Apply to Design
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LoadCalculator;
