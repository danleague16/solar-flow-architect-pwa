import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { LocationPicker } from '@/components/LocationPicker';
import { Facility } from '@/types/portfolio';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface FacilityLocationData {
  lat: number;
  lon: number;
  address?: string;
  elevation?: number;
  timezone?: string;
}

interface FacilityFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (facility: Facility) => void;
  portfolioId: string;
  editingFacility?: Facility | null;
}

export const FacilityForm: React.FC<FacilityFormProps> = ({
  isOpen,
  onClose,
  onSuccess,
  portfolioId,
  editingFacility
}) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: editingFacility?.name || '',
    facility_type: editingFacility?.facility_type || '',
    status: editingFacility?.status || 'planning',
    capacity_kw: editingFacility?.capacity_kw?.toString() || '',
    annual_consumption_kwh: editingFacility?.annual_consumption_kwh?.toString() || '',
    benchmark_score: editingFacility?.benchmark_score?.toString() || '',
    address: editingFacility?.address || '',
  });
  
  const [selectedLocation, setSelectedLocation] = useState<FacilityLocationData | null>(
    editingFacility?.location_lat && editingFacility?.location_lon
      ? {
          lat: editingFacility.location_lat as number,
          lon: editingFacility.location_lon as number,
          address: editingFacility.address || undefined
        }
      : null
  );

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLocationSelect = (location: any) => {
    const facilityLocation: FacilityLocationData = {
      lat: location.lat,
      lon: location.lon,
      address: location.address,
      elevation: location.elevation,
      timezone: location.timezone
    };
    setSelectedLocation(facilityLocation);
    if (facilityLocation.address && !formData.address) {
      setFormData(prev => ({ ...prev, address: facilityLocation.address || '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      toast.error('Facility name is required');
      return;
    }
    
    if (!formData.facility_type) {
      toast.error('Facility type is required');
      return;
    }

    setLoading(true);
    
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast.error('You must be logged in');
        return;
      }

      const facilityData = {
        portfolio_id: portfolioId,
        user_id: user.id,
        name: formData.name.trim(),
        facility_type: formData.facility_type,
        status: formData.status,
        capacity_kw: formData.capacity_kw ? parseFloat(formData.capacity_kw) : null,
        annual_consumption_kwh: formData.annual_consumption_kwh ? parseFloat(formData.annual_consumption_kwh) : null,
        benchmark_score: formData.benchmark_score ? parseInt(formData.benchmark_score) : null,
        address: formData.address.trim() || null,
        location_lat: selectedLocation?.lat || null,
        location_lon: selectedLocation?.lon || null,
      };

      let result;
      if (editingFacility) {
        // Update existing facility
        result = await supabase
          .from('facilities')
          .update(facilityData)
          .eq('id', editingFacility.id)
          .select()
          .single();
      } else {
        // Create new facility
        result = await supabase
          .from('facilities')
          .insert([facilityData])
          .select()
          .single();
      }

      if (result.error) throw result.error;

      toast.success(editingFacility ? 'Facility updated successfully' : 'Facility created successfully');
      onSuccess(result.data as Facility);
      onClose();
      
      // Reset form
      setFormData({
        name: '',
        facility_type: '',
        status: 'planning',
        capacity_kw: '',
        annual_consumption_kwh: '',
        benchmark_score: '',
        address: '',
      });
      setSelectedLocation(null);
      
    } catch (error) {
      console.error('Error saving facility:', error);
      toast.error(editingFacility ? 'Failed to update facility' : 'Failed to create facility');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {editingFacility ? 'Edit Facility' : 'Add New Facility'}
          </DialogTitle>
          <DialogDescription>
            {editingFacility 
              ? 'Update the facility information below.'
              : 'Create a new energy facility in your portfolio.'
            }
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Basic Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Facility Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="e.g., Solar Farm Alpha"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="facility_type">Facility Type *</Label>
                <Select value={formData.facility_type} onValueChange={(value) => handleInputChange('facility_type', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="solar">Solar</SelectItem>
                    <SelectItem value="wind">Wind</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                    <SelectItem value="residential">Residential</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div>
              <Label htmlFor="status">Status</Label>
              <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="planning">Planning</SelectItem>
                  <SelectItem value="design">Design</SelectItem>
                  <SelectItem value="construction">Construction</SelectItem>
                  <SelectItem value="operational">Operational</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Technical Specifications */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Technical Specifications</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="capacity_kw">Capacity (kW)</Label>
                <Input
                  id="capacity_kw"
                  type="number"
                  step="0.1"
                  min="0"
                  value={formData.capacity_kw}
                  onChange={(e) => handleInputChange('capacity_kw', e.target.value)}
                  placeholder="e.g., 1000"
                />
              </div>
              
              <div>
                <Label htmlFor="annual_consumption_kwh">Annual Consumption (kWh)</Label>
                <Input
                  id="annual_consumption_kwh"
                  type="number"
                  step="1"
                  min="0"
                  value={formData.annual_consumption_kwh}
                  onChange={(e) => handleInputChange('annual_consumption_kwh', e.target.value)}
                  placeholder="e.g., 1500000"
                />
              </div>
            </div>
            
            <div className="w-full md:w-1/2">
              <Label htmlFor="benchmark_score">Performance Rating (1-5 stars)</Label>
              <Select value={formData.benchmark_score} onValueChange={(value) => handleInputChange('benchmark_score', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select rating" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Star</SelectItem>
                  <SelectItem value="2">2 Stars</SelectItem>
                  <SelectItem value="3">3 Stars</SelectItem>
                  <SelectItem value="4">4 Stars</SelectItem>
                  <SelectItem value="5">5 Stars</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Location */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Location</h3>
            
            <div>
              <Label htmlFor="address">Address</Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="Enter facility address..."
                rows={2}
              />
            </div>
            
            <div>
              <Label>Coordinates</Label>
              <LocationPicker
                onLocationSelect={handleLocationSelect}
                selectedLocation={selectedLocation ? {
                  lat: selectedLocation.lat,
                  lon: selectedLocation.lon,
                  address: selectedLocation.address,
                  elevation: selectedLocation.elevation,
                  timezone: selectedLocation.timezone ? Number(selectedLocation.timezone) : undefined
                } : null}
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end space-x-2 pt-4 border-t">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Saving...' : (editingFacility ? 'Update Facility' : 'Create Facility')}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};