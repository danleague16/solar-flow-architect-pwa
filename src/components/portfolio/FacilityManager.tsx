import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Building, 
  Zap, 
  TrendingUp, 
  AlertTriangle,
  BarChart3,
  Grid,
  List,
  CheckSquare
} from 'lucide-react';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Facility } from '@/types/portfolio';
import { FacilityCard } from './FacilityCard';
import { FacilityFiltersComponent, FacilityFilters } from './FacilityFilters';
import { FacilityForm } from './FacilityForm';
import { BulkActions } from './BulkActions';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface FacilityManagerProps {
  portfolioId: string;
  portfolioName: string;
  onSelectFacility: (facility: Facility) => void;
}

export const FacilityManager: React.FC<FacilityManagerProps> = ({
  portfolioId,
  portfolioName,
  onSelectFacility
}) => {
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingFacility, setEditingFacility] = useState<Facility | null>(null);
  const [facilityToDelete, setFacilityToDelete] = useState<Facility | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  const [filters, setFilters] = useState<FacilityFilters>({
    searchQuery: '',
    facilityType: '',
    status: '',
    capacityRange: [0, 10000],
    performanceRange: [1, 5],
    hasLocation: null,
  });

  useEffect(() => {
    fetchFacilities();
  }, [portfolioId]);

  useEffect(() => {
    // Update capacity range when facilities change
    const maxCapacity = Math.max(...facilities.map(f => f.capacity_kw || 0), 10000);
    setFilters(prev => ({
      ...prev,
      capacityRange: [0, maxCapacity]
    }));
  }, [facilities]);

  const fetchFacilities = async () => {
    try {
      const { data, error } = await supabase
        .from('facilities')
        .select('*')
        .eq('portfolio_id', portfolioId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setFacilities(data as Facility[] || []);
    } catch (error) {
      console.error('Error fetching facilities:', error);
      toast.error('Failed to load facilities');
    } finally {
      setLoading(false);
    }
  };

  // Filter facilities based on current filters
  const filteredFacilities = useMemo(() => {
    return facilities.filter(facility => {
      // Search query
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchesName = facility.name.toLowerCase().includes(query);
        const matchesAddress = facility.address?.toLowerCase().includes(query);
        if (!matchesName && !matchesAddress) return false;
      }

      // Facility type
      if (filters.facilityType && facility.facility_type !== filters.facilityType) {
        return false;
      }

      // Status
      if (filters.status && facility.status !== filters.status) {
        return false;
      }

      // Capacity range
      const capacity = facility.capacity_kw || 0;
      if (capacity < filters.capacityRange[0] || capacity > filters.capacityRange[1]) {
        return false;
      }

      // Performance range
      const performance = facility.benchmark_score || 0;
      if (performance > 0 && (performance < filters.performanceRange[0] || performance > filters.performanceRange[1])) {
        return false;
      }

      // Location filter
      if (filters.hasLocation !== null) {
        const hasLocation = !!(facility.location_lat && facility.location_lon);
        if (filters.hasLocation !== hasLocation) return false;
      }

      return true;
    });
  }, [facilities, filters]);

  const handleCreateFacility = () => {
    setEditingFacility(null);
    setIsFormOpen(true);
  };

  const handleEditFacility = (facility: Facility) => {
    setEditingFacility(facility);
    setIsFormOpen(true);
  };

  const handleDeleteFacility = async () => {
    if (!facilityToDelete) return;

    try {
      const { error } = await supabase
        .from('facilities')
        .delete()
        .eq('id', facilityToDelete.id);

      if (error) throw error;

      toast.success('Facility deleted successfully');
      fetchFacilities();
      setSelectedFacilities(prev => prev.filter(id => id !== facilityToDelete.id));
    } catch (error) {
      console.error('Error deleting facility:', error);
      toast.error('Failed to delete facility');
    } finally {
      setFacilityToDelete(null);
    }
  };

  const handleFacilitySuccess = () => {
    fetchFacilities();
    setIsFormOpen(false);
    setEditingFacility(null);
  };

  const handleClearFilters = () => {
    const maxCapacity = Math.max(...facilities.map(f => f.capacity_kw || 0), 10000);
    setFilters({
      searchQuery: '',
      facilityType: '',
      status: '',
      capacityRange: [0, maxCapacity],
      performanceRange: [1, 5],
      hasLocation: null,
    });
  };

  const getStats = () => {
    const totalCapacity = filteredFacilities.reduce((sum, f) => sum + (f.capacity_kw || 0), 0);
    const avgPerformance = filteredFacilities.filter(f => f.benchmark_score).length > 0
      ? filteredFacilities.reduce((sum, f) => sum + (f.benchmark_score || 0), 0) / 
        filteredFacilities.filter(f => f.benchmark_score).length
      : 0;
    const activeProjects = filteredFacilities.filter(f => f.status !== 'operational').length;
    const facilitiesWithLocation = filteredFacilities.filter(f => f.location_lat && f.location_lon).length;

    return { totalCapacity, avgPerformance, activeProjects, facilitiesWithLocation };
  };

  const stats = getStats();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-sm text-muted-foreground">Loading facilities...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Facility Management</h2>
          <p className="text-muted-foreground">
            Managing {filteredFacilities.length} facilities in "{portfolioName}"
          </p>
        </div>
        <Button onClick={handleCreateFacility}>
          <Plus className="h-4 w-4 mr-2" />
          Add Facility
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Building className="h-4 w-4 mr-2" />
              Total Facilities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{filteredFacilities.length}</div>
            <p className="text-xs text-muted-foreground">
              {stats.facilitiesWithLocation} with location data
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Zap className="h-4 w-4 mr-2" />
              Total Capacity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.totalCapacity.toFixed(1)}
              <span className="text-sm font-normal text-muted-foreground ml-1">kW</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <TrendingUp className="h-4 w-4 mr-2" />
              Avg Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.avgPerformance.toFixed(1)}
              <span className="text-sm font-normal text-muted-foreground ml-1">/ 5</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <AlertTriangle className="h-4 w-4 mr-2" />
              Active Projects
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeProjects}</div>
            <p className="text-xs text-muted-foreground">Non-operational</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <FacilityFiltersComponent
        facilities={facilities}
        filters={filters}
        onFiltersChange={setFilters}
        onClearFilters={handleClearFilters}
      />

      {/* Bulk Actions */}
      <BulkActions
        facilities={filteredFacilities}
        selectedFacilities={selectedFacilities}
        onSelectionChange={setSelectedFacilities}
        onFacilitiesUpdate={fetchFacilities}
      />

      {/* View Mode Toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('grid')}
          >
            <Grid className="h-4 w-4 mr-2" />
            Grid
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('list')}
          >
            <List className="h-4 w-4 mr-2" />
            List
          </Button>
        </div>
        
        {filteredFacilities.length !== facilities.length && (
          <Badge variant="secondary">
            Showing {filteredFacilities.length} of {facilities.length} facilities
          </Badge>
        )}
      </div>

      {/* Facilities Grid/List */}
      {filteredFacilities.length === 0 ? (
        <Card>
          <CardContent className="flex items-center justify-center h-64">
            <div className="text-center">
              <Building className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No facilities found</h3>
              <p className="text-muted-foreground mb-4">
                {facilities.length === 0 
                  ? "Get started by adding your first facility"
                  : "Try adjusting your filters or search criteria"
                }
              </p>
              {facilities.length === 0 && (
                <Button onClick={handleCreateFacility}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add First Facility
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className={viewMode === 'grid' 
          ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" 
          : "space-y-4"
        }>
          {filteredFacilities.map((facility) => (
            <div key={facility.id} className="relative">
              {/* Selection checkbox for bulk actions */}
              <div className="absolute top-3 left-3 z-10">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedFacilities(prev => 
                      prev.includes(facility.id)
                        ? prev.filter(id => id !== facility.id)
                        : [...prev, facility.id]
                    );
                  }}
                >
                  <CheckSquare 
                    className={`h-4 w-4 ${
                      selectedFacilities.includes(facility.id) 
                        ? 'fill-primary text-primary' 
                        : 'text-muted-foreground'
                    }`} 
                  />
                </Button>
              </div>
              
              <FacilityCard
                facility={facility}
                onSelect={onSelectFacility}
                onEdit={handleEditFacility}
                onDelete={setFacilityToDelete}
                onView={onSelectFacility}
                isSelected={selectedFacilities.includes(facility.id)}
              />
            </div>
          ))}
        </div>
      )}

      {/* Facility Form Dialog */}
      <FacilityForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingFacility(null);
        }}
        onSuccess={handleFacilitySuccess}
        portfolioId={portfolioId}
        editingFacility={editingFacility}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!facilityToDelete} onOpenChange={() => setFacilityToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Facility</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{facilityToDelete?.name}"? 
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteFacility}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete Facility
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};