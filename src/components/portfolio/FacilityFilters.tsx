import React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Search, 
  Filter, 
  X, 
  SlidersHorizontal,
  Building,
  Zap,
  TrendingUp 
} from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Facility } from '@/types/portfolio';

export interface FacilityFilters {
  searchQuery: string;
  facilityType: string;
  status: string;
  capacityRange: [number, number];
  performanceRange: [number, number];
  hasLocation: boolean | null;
}

interface FacilityFiltersProps {
  facilities: Facility[];
  filters: FacilityFilters;
  onFiltersChange: (filters: FacilityFilters) => void;
  onClearFilters: () => void;
}

export const FacilityFiltersComponent: React.FC<FacilityFiltersProps> = ({
  facilities,
  filters,
  onFiltersChange,
  onClearFilters
}) => {
  const facilityTypes = [...new Set(facilities.map(f => f.facility_type))];
  const statuses = [...new Set(facilities.map(f => f.status))];
  
  const maxCapacity = Math.max(...facilities.map(f => f.capacity_kw || 0));
  const hasActiveFilters = 
    filters.searchQuery ||
    filters.facilityType ||
    filters.status ||
    filters.capacityRange[0] > 0 ||
    filters.capacityRange[1] < maxCapacity ||
    filters.performanceRange[0] > 1 ||
    filters.performanceRange[1] < 5 ||
    filters.hasLocation !== null;

  const updateFilters = (updates: Partial<FacilityFilters>) => {
    onFiltersChange({ ...filters, ...updates });
  };

  return (
    <div className="space-y-4">
      {/* Search and Quick Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search facilities by name or address..."
            value={filters.searchQuery}
            onChange={(e) => updateFilters({ searchQuery: e.target.value })}
            className="pl-10"
          />
        </div>
        
        <div className="flex gap-2">
          <Select value={filters.facilityType || "all"} onValueChange={(value) => updateFilters({ facilityType: value === "all" ? "" : value })}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {facilityTypes.map(type => (
                <SelectItem key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={filters.status || "all"} onValueChange={(value) => updateFilters({ status: value === "all" ? "" : value })}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              {statuses.map(status => (
                <SelectItem key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="default">
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Advanced
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80" align="end">
              <div className="space-y-4">
                <h4 className="font-medium">Advanced Filters</h4>
                
                {/* Capacity Range */}
                <div className="space-y-2">
                  <Label className="flex items-center">
                    <Zap className="h-4 w-4 mr-2" />
                    Capacity Range (kW)
                  </Label>
                  <Slider
                    value={filters.capacityRange}
                    onValueChange={(value) => updateFilters({ capacityRange: value as [number, number] })}
                    max={maxCapacity}
                    min={0}
                    step={10}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{filters.capacityRange[0]} kW</span>
                    <span>{filters.capacityRange[1]} kW</span>
                  </div>
                </div>
                
                {/* Performance Range */}
                <div className="space-y-2">
                  <Label className="flex items-center">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Performance Rating
                  </Label>
                  <Slider
                    value={filters.performanceRange}
                    onValueChange={(value) => updateFilters({ performanceRange: value as [number, number] })}
                    max={5}
                    min={1}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{filters.performanceRange[0]} stars</span>
                    <span>{filters.performanceRange[1]} stars</span>
                  </div>
                </div>
                
                {/* Location Filter */}
                <div className="space-y-2">
                  <Label>Location Data</Label>
                  <Select 
                    value={filters.hasLocation === null ? "any" : filters.hasLocation.toString()} 
                    onValueChange={(value) => updateFilters({ hasLocation: value === "any" ? null : value === "true" })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Any" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any</SelectItem>
                      <SelectItem value="true">Has Coordinates</SelectItem>
                      <SelectItem value="false">Missing Coordinates</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
      
      {/* Active Filters */}
      {hasActiveFilters && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          
          {filters.searchQuery && (
            <Badge variant="secondary" className="flex items-center gap-1">
              Search: "{filters.searchQuery}"
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => updateFilters({ searchQuery: '' })}
              />
            </Badge>
          )}
          
          {filters.facilityType && (
            <Badge variant="secondary" className="flex items-center gap-1">
              Type: {filters.facilityType}
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => updateFilters({ facilityType: '' })}
              />
            </Badge>
          )}
          
          {filters.status && (
            <Badge variant="secondary" className="flex items-center gap-1">
              Status: {filters.status}
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => updateFilters({ status: '' })}
              />
            </Badge>
          )}
          
          {(filters.capacityRange[0] > 0 || filters.capacityRange[1] < maxCapacity) && (
            <Badge variant="secondary" className="flex items-center gap-1">
              Capacity: {filters.capacityRange[0]}-{filters.capacityRange[1]} kW
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => updateFilters({ capacityRange: [0, maxCapacity] })}
              />
            </Badge>
          )}
          
          {(filters.performanceRange[0] > 1 || filters.performanceRange[1] < 5) && (
            <Badge variant="secondary" className="flex items-center gap-1">
              Performance: {filters.performanceRange[0]}-{filters.performanceRange[1]} stars
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => updateFilters({ performanceRange: [1, 5] })}
              />
            </Badge>
          )}
          
          {filters.hasLocation !== null && (
            <Badge variant="secondary" className="flex items-center gap-1">
              {filters.hasLocation ? 'Has Location' : 'Missing Location'}
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => updateFilters({ hasLocation: null })}
              />
            </Badge>
          )}
          
          <Button variant="ghost" size="sm" onClick={onClearFilters}>
            Clear All
          </Button>
        </div>
      )}
    </div>
  );
};