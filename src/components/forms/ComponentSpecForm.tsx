import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ComponentType, ComponentSubType, ComponentFormData } from '@/types/solar-components';

interface ComponentSpecFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: ComponentFormData) => void;
  componentType: ComponentType;
  initialData?: Partial<ComponentFormData>;
}

const ComponentSpecForm: React.FC<ComponentSpecFormProps> = ({
  isOpen,
  onClose,
  onSave,
  componentType,
  initialData
}) => {
  const [formData, setFormData] = useState<ComponentFormData>({
    manufacturer: initialData?.manufacturer || '',
    model: initialData?.model || '',
    specifications: {
      power: 0,
      voltage: 0,
      current: 0,
      efficiency: 0,
      ...initialData?.specifications
    },
    customFields: initialData?.customFields || {}
  });

  const getSubTypes = (type: ComponentType): ComponentSubType[] => {
    switch (type) {
      case 'inverter':
        return ['pure-sine-wave-inverter', 'modified-sine-wave-inverter', 'grid-tied-inverter', 'off-grid-inverter', 'hybrid-inverter', 'microinverter'];
      case 'battery':
        return ['lead-acid-flooded', 'agm-battery', 'gel-battery', 'lithium-ion', 'tubular-battery'];
      case 'solar-panel':
        return ['monocrystalline', 'polycrystalline', 'thin-film', 'bifacial', 'perc'];
      case 'charge-controller':
        return ['pwm-controller', 'mppt-controller', 'hybrid-controller'];
      case 'wire':
        return ['pv-wire', 'battery-cable', 'ac-cable', 'ground-wire', 'mc4-connector'];
      default:
        return [];
    }
  };

  const renderSpecificFields = () => {
    switch (componentType) {
      case 'inverter':
        return (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="kva">KVA Rating</Label>
                <Input
                  id="kva"
                  type="number"
                  value={formData.specifications.kva || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    specifications: { ...prev.specifications, kva: Number(e.target.value) }
                  }))}
                  placeholder="3.0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="powerFactor">Power Factor</Label>
                <Input
                  id="powerFactor"
                  type="number"
                  step="0.01"
                  max="1"
                  value={formData.specifications.powerFactor || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    specifications: { ...prev.specifications, powerFactor: Number(e.target.value) }
                  }))}
                  placeholder="0.95"
                />
              </div>
            </div>
          </>
        );
      
      case 'battery':
        return (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="capacity">Capacity (Ah)</Label>
                <Input
                  id="capacity"
                  type="number"
                  value={formData.specifications.capacity || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    specifications: { ...prev.specifications, capacity: Number(e.target.value) }
                  }))}
                  placeholder="100"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cycleLife">Cycle Life</Label>
                <Input
                  id="cycleLife"
                  type="number"
                  value={formData.specifications.cycleLife || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    specifications: { ...prev.specifications, cycleLife: Number(e.target.value) }
                  }))}
                  placeholder="2000"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="depthOfDischarge">Depth of Discharge (%)</Label>
              <Input
                id="depthOfDischarge"
                type="number"
                max="100"
                value={formData.specifications.depthOfDischarge || ''}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  specifications: { ...prev.specifications, depthOfDischarge: Number(e.target.value) }
                }))}
                placeholder="80"
              />
            </div>
          </>
        );
      
      case 'solar-panel':
        return (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="openCircuitVoltage">Open Circuit Voltage (Voc)</Label>
                <Input
                  id="openCircuitVoltage"
                  type="number"
                  value={formData.specifications.openCircuitVoltage || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    specifications: { ...prev.specifications, openCircuitVoltage: Number(e.target.value) }
                  }))}
                  placeholder="38.5"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="shortCircuitCurrent">Short Circuit Current (Isc)</Label>
                <Input
                  id="shortCircuitCurrent"
                  type="number"
                  value={formData.specifications.shortCircuitCurrent || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    specifications: { ...prev.specifications, shortCircuitCurrent: Number(e.target.value) }
                  }))}
                  placeholder="9.8"
                />
              </div>
            </div>
          </>
        );
      
      case 'charge-controller':
        return (
          <div className="space-y-2">
            <Label htmlFor="mpptRange">MPPT Voltage Range (V)</Label>
            <div className="grid grid-cols-2 gap-2">
              <Input
                placeholder="Min: 12"
                type="number"
                value={formData.specifications.mpptVoltageRange?.min || ''}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  specifications: {
                    ...prev.specifications,
                    mpptVoltageRange: {
                      ...prev.specifications.mpptVoltageRange,
                      min: Number(e.target.value)
                    }
                  }
                }))}
              />
              <Input
                placeholder="Max: 100"
                type="number"
                value={formData.specifications.mpptVoltageRange?.max || ''}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  specifications: {
                    ...prev.specifications,
                    mpptVoltageRange: {
                      ...prev.specifications.mpptVoltageRange,
                      max: Number(e.target.value)
                    }
                  }
                }))}
              />
            </div>
          </div>
        );
      
      case 'wire':
        return (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="wireGauge">Wire Gauge (AWG)</Label>
                <Select
                  value={formData.specifications.wireGauge || ''}
                  onValueChange={(value) => setFormData(prev => ({
                    ...prev,
                    specifications: { ...prev.specifications, wireGauge: value }
                  }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select gauge" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="14">14 AWG</SelectItem>
                    <SelectItem value="12">12 AWG</SelectItem>
                    <SelectItem value="10">10 AWG</SelectItem>
                    <SelectItem value="8">8 AWG</SelectItem>
                    <SelectItem value="6">6 AWG</SelectItem>
                    <SelectItem value="4">4 AWG</SelectItem>
                    <SelectItem value="2">2 AWG</SelectItem>
                    <SelectItem value="1/0">1/0 AWG</SelectItem>
                    <SelectItem value="2/0">2/0 AWG</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="currentRating">Current Rating (A)</Label>
                <Input
                  id="currentRating"
                  type="number"
                  value={formData.specifications.currentRating || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    specifications: { ...prev.specifications, currentRating: Number(e.target.value) }
                  }))}
                  placeholder="30"
                />
              </div>
            </div>
          </>
        );
      
      default:
        return null;
    }
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            Configure {componentType.replace('-', ' ')} Component
            <Badge variant="outline">{componentType}</Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="font-semibold">Basic Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="manufacturer">Manufacturer</Label>
                <Input
                  id="manufacturer"
                  value={formData.manufacturer}
                  onChange={(e) => setFormData(prev => ({ ...prev, manufacturer: e.target.value }))}
                  placeholder="e.g., Tesla, Victron, Canadian Solar"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="model">Model</Label>
                <Input
                  id="model"
                  value={formData.model}
                  onChange={(e) => setFormData(prev => ({ ...prev, model: e.target.value }))}
                  placeholder="e.g., Model S, SmartSolar 100/30"
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Common Specifications */}
          <div className="space-y-4">
            <h3 className="font-semibold">Electrical Specifications</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="power">Power (W)</Label>
                <Input
                  id="power"
                  type="number"
                  value={formData.specifications.power || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    specifications: { ...prev.specifications, power: Number(e.target.value) }
                  }))}
                  placeholder="300"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="voltage">Voltage (V)</Label>
                <Input
                  id="voltage"
                  type="number"
                  value={formData.specifications.voltage || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    specifications: { ...prev.specifications, voltage: Number(e.target.value) }
                  }))}
                  placeholder="12"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="current">Current (A)</Label>
                <Input
                  id="current"
                  type="number"
                  value={formData.specifications.current || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    specifications: { ...prev.specifications, current: Number(e.target.value) }
                  }))}
                  placeholder="25"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="efficiency">Efficiency (%)</Label>
              <Input
                id="efficiency"
                type="number"
                max="100"
                value={formData.specifications.efficiency || ''}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  specifications: { ...prev.specifications, efficiency: Number(e.target.value) }
                }))}
                placeholder="95"
              />
            </div>
          </div>

          <Separator />

          {/* Component Specific Fields */}
          {getSubTypes(componentType).length > 0 && (
            <>
              <div className="space-y-4">
                <h3 className="font-semibold">Component Specific</h3>
                {renderSpecificFields()}
              </div>
              <Separator />
            </>
          )}

          {/* Physical Specifications */}
          <div className="space-y-4">
            <h3 className="font-semibold">Physical Specifications</h3>
            <div className="grid grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="width">Width (mm)</Label>
                <Input
                  id="width"
                  type="number"
                  value={formData.specifications.dimensions?.width || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    specifications: {
                      ...prev.specifications,
                      dimensions: {
                        ...prev.specifications.dimensions,
                        width: Number(e.target.value)
                      }
                    }
                  }))}
                  placeholder="1650"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="height">Height (mm)</Label>
                <Input
                  id="height"
                  type="number"
                  value={formData.specifications.dimensions?.height || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    specifications: {
                      ...prev.specifications,
                      dimensions: {
                        ...prev.specifications.dimensions,
                        height: Number(e.target.value)
                      }
                    }
                  }))}
                  placeholder="990"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="depth">Depth (mm)</Label>
                <Input
                  id="depth"
                  type="number"
                  value={formData.specifications.dimensions?.depth || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    specifications: {
                      ...prev.specifications,
                      dimensions: {
                        ...prev.specifications.dimensions,
                        depth: Number(e.target.value)
                      }
                    }
                  }))}
                  placeholder="35"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  value={formData.specifications.weight || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    specifications: { ...prev.specifications, weight: Number(e.target.value) }
                  }))}
                  placeholder="18.5"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Component
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ComponentSpecForm;