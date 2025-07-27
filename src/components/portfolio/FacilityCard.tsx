import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Star, 
  MapPin, 
  Zap, 
  TrendingUp, 
  Calendar,
  Edit,
  Trash2,
  Eye,
  MoreHorizontal
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Facility } from '@/types/portfolio';

interface FacilityCardProps {
  facility: Facility;
  onSelect: (facility: Facility) => void;
  onEdit: (facility: Facility) => void;
  onDelete: (facility: Facility) => void;
  onView: (facility: Facility) => void;
  isSelected?: boolean;
}

export const FacilityCard: React.FC<FacilityCardProps> = ({
  facility,
  onSelect,
  onEdit,
  onDelete,
  onView,
  isSelected = false
}) => {
  const getStarRating = (score?: number) => {
    if (!score) return null;
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-3 w-3 ${i < score ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational': return 'bg-green-100 text-green-800 border-green-200';
      case 'construction': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'design': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'planning': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'maintenance': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getFacilityTypeIcon = (type: string) => {
    switch (type) {
      case 'solar': return '☀️';
      case 'wind': return '💨';
      case 'hybrid': return '⚡';
      case 'commercial': return '🏢';
      case 'residential': return '🏠';
      default: return '⚡';
    }
  };

  return (
    <Card 
      className={`cursor-pointer hover:shadow-md transition-all duration-200 ${
        isSelected ? 'ring-2 ring-primary shadow-md' : ''
      }`}
      onClick={() => onSelect(facility)}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-lg">{getFacilityTypeIcon(facility.facility_type)}</span>
            <div>
              <CardTitle className="text-base">{facility.name}</CardTitle>
              <CardDescription className="text-sm">{facility.facility_type}</CardDescription>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Badge className={getStatusColor(facility.status)}>
              {facility.status}
            </Badge>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onView(facility); }}>
                  <Eye className="mr-2 h-4 w-4" />
                  View Details
                </DropdownMenuItem>
                <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onEdit(facility); }}>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={(e) => { e.stopPropagation(); onDelete(facility); }}
                  className="text-red-600"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-3">
          {facility.capacity_kw && (
            <div className="flex items-center space-x-2">
              <Zap className="h-4 w-4 text-blue-500" />
              <div>
                <div className="text-sm font-medium">{facility.capacity_kw} kW</div>
                <div className="text-xs text-muted-foreground">Capacity</div>
              </div>
            </div>
          )}
          
          {facility.annual_consumption_kwh && (
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-green-500" />
              <div>
                <div className="text-sm font-medium">
                  {(facility.annual_consumption_kwh / 1000).toFixed(1)}k kWh
                </div>
                <div className="text-xs text-muted-foreground">Annual</div>
              </div>
            </div>
          )}
        </div>

        {/* Performance Rating */}
        {facility.benchmark_score && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Performance:</span>
            <div className="flex items-center space-x-1">
              {getStarRating(facility.benchmark_score)}
              <span className="text-xs ml-1">({facility.benchmark_score}/5)</span>
            </div>
          </div>
        )}

        {/* Location */}
        {facility.address && (
          <div className="flex items-start space-x-2">
            <MapPin className="h-4 w-4 text-gray-500 mt-0.5 flex-shrink-0" />
            <div className="text-xs text-muted-foreground truncate">{facility.address}</div>
          </div>
        )}

        {/* Coordinates */}
        {facility.location_lat && facility.location_lon && (
          <div className="text-xs text-muted-foreground">
            Coordinates: {facility.location_lat.toFixed(4)}, {facility.location_lon.toFixed(4)}
          </div>
        )}

        {/* Created Date */}
        <div className="flex items-center space-x-2 pt-2 border-t border-border">
          <Calendar className="h-3 w-3 text-gray-400" />
          <span className="text-xs text-muted-foreground">
            Created {new Date(facility.created_at).toLocaleDateString()}
          </span>
        </div>
      </CardContent>
    </Card>
  );
};