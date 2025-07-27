import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  CheckSquare, 
  Square, 
  MoreHorizontal, 
  Trash2, 
  Edit3, 
  Download,
  Upload,
  RefreshCw
} from 'lucide-react';
import { Facility } from '@/types/portfolio';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface BulkActionsProps {
  facilities: Facility[];
  selectedFacilities: string[];
  onSelectionChange: (selectedIds: string[]) => void;
  onFacilitiesUpdate: () => void;
}

export const BulkActions: React.FC<BulkActionsProps> = ({
  facilities,
  selectedFacilities,
  onSelectionChange,
  onFacilitiesUpdate
}) => {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isBulkUpdateDialogOpen, setIsBulkUpdateDialogOpen] = useState(false);
  const [bulkUpdateField, setBulkUpdateField] = useState<string>('');
  const [bulkUpdateValue, setBulkUpdateValue] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const selectedCount = selectedFacilities.length;
  const allSelected = selectedCount === facilities.length && facilities.length > 0;
  const someSelected = selectedCount > 0 && selectedCount < facilities.length;

  const handleSelectAll = () => {
    if (allSelected) {
      onSelectionChange([]);
    } else {
      onSelectionChange(facilities.map(f => f.id));
    }
  };

  const handleBulkDelete = async () => {
    setLoading(true);
    try {
      const { error } = await supabase
        .from('facilities')
        .delete()
        .in('id', selectedFacilities);

      if (error) throw error;

      toast.success(`Successfully deleted ${selectedCount} facilities`);
      onSelectionChange([]);
      onFacilitiesUpdate();
    } catch (error) {
      console.error('Error deleting facilities:', error);
      toast.error('Failed to delete facilities');
    } finally {
      setLoading(false);
      setIsDeleteDialogOpen(false);
    }
  };

  const handleBulkUpdate = async () => {
    if (!bulkUpdateField || !bulkUpdateValue) {
      toast.error('Please select a field and value to update');
      return;
    }

    setLoading(true);
    try {
      let updateData: any = {};
      
      switch (bulkUpdateField) {
        case 'status':
          updateData.status = bulkUpdateValue;
          break;
        case 'facility_type':
          updateData.facility_type = bulkUpdateValue;
          break;
        case 'benchmark_score':
          updateData.benchmark_score = parseInt(bulkUpdateValue);
          break;
        default:
          toast.error('Invalid field selected');
          return;
      }

      const { error } = await supabase
        .from('facilities')
        .update(updateData)
        .in('id', selectedFacilities);

      if (error) throw error;

      toast.success(`Successfully updated ${selectedCount} facilities`);
      onSelectionChange([]);
      onFacilitiesUpdate();
    } catch (error) {
      console.error('Error updating facilities:', error);
      toast.error('Failed to update facilities');
    } finally {
      setLoading(false);
      setIsBulkUpdateDialogOpen(false);
      setBulkUpdateField('');
      setBulkUpdateValue('');
    }
  };

  const exportFacilities = () => {
    const selectedFacilitiesData = facilities.filter(f => 
      selectedFacilities.length > 0 ? selectedFacilities.includes(f.id) : true
    );
    
    const csvData = selectedFacilitiesData.map(facility => ({
      name: facility.name,
      type: facility.facility_type,
      status: facility.status,
      capacity_kw: facility.capacity_kw,
      annual_consumption_kwh: facility.annual_consumption_kwh,
      benchmark_score: facility.benchmark_score,
      address: facility.address,
      location_lat: facility.location_lat,
      location_lon: facility.location_lon,
      created_at: facility.created_at
    }));

    const csv = [
      Object.keys(csvData[0]).join(','),
      ...csvData.map(row => Object.values(row).map(val => `"${val || ''}"`).join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `facilities-export-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    toast.success(`Exported ${selectedFacilitiesData.length} facilities`);
  };

  return (
    <>
      <div className="flex items-center justify-between py-2">
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSelectAll}
            className="flex items-center space-x-2"
          >
            {allSelected ? (
              <CheckSquare className="h-4 w-4" />
            ) : someSelected ? (
              <div className="h-4 w-4 border border-primary bg-primary/20 rounded" />
            ) : (
              <Square className="h-4 w-4" />
            )}
            <span>Select All</span>
          </Button>
          
          {selectedCount > 0 && (
            <Badge variant="secondary">
              {selectedCount} selected
            </Badge>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={exportFacilities}
            className="flex items-center space-x-1"
          >
            <Download className="h-4 w-4" />
            <span>Export</span>
          </Button>

          {selectedCount > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <MoreHorizontal className="h-4 w-4 mr-2" />
                  Bulk Actions
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setIsBulkUpdateDialogOpen(true)}>
                  <Edit3 className="mr-2 h-4 w-4" />
                  Update Selected
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => setIsDeleteDialogOpen(true)}
                  className="text-red-600"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Selected
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Facilities</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete {selectedCount} selected facilities? 
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleBulkDelete}
              disabled={loading}
              className="bg-red-600 hover:bg-red-700"
            >
              {loading ? 'Deleting...' : 'Delete Facilities'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Bulk Update Dialog */}
      <AlertDialog open={isBulkUpdateDialogOpen} onOpenChange={setIsBulkUpdateDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Bulk Update Facilities</AlertDialogTitle>
            <AlertDialogDescription>
              Update the selected field for {selectedCount} facilities.
            </AlertDialogDescription>
          </AlertDialogHeader>
          
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium">Field to Update</label>
              <Select value={bulkUpdateField} onValueChange={setBulkUpdateField}>
                <SelectTrigger>
                  <SelectValue placeholder="Select field" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="status">Status</SelectItem>
                  <SelectItem value="facility_type">Facility Type</SelectItem>
                  <SelectItem value="benchmark_score">Performance Rating</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="text-sm font-medium">New Value</label>
              {bulkUpdateField === 'status' && (
                <Select value={bulkUpdateValue} onValueChange={setBulkUpdateValue}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="planning">Planning</SelectItem>
                    <SelectItem value="design">Design</SelectItem>
                    <SelectItem value="construction">Construction</SelectItem>
                    <SelectItem value="operational">Operational</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                  </SelectContent>
                </Select>
              )}
              
              {bulkUpdateField === 'facility_type' && (
                <Select value={bulkUpdateValue} onValueChange={setBulkUpdateValue}>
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
              )}
              
              {bulkUpdateField === 'benchmark_score' && (
                <Select value={bulkUpdateValue} onValueChange={setBulkUpdateValue}>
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
              )}
            </div>
          </div>
          
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleBulkUpdate}
              disabled={loading || !bulkUpdateField || !bulkUpdateValue}
            >
              {loading ? 'Updating...' : 'Update Facilities'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};