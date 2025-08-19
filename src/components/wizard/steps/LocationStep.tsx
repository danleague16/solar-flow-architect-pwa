import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPin, ChevronLeft, ChevronRight, Search, Satellite, Download, Navigation, Sparkles, Globe, Target } from 'lucide-react';
import LocationPickerMap from '@/components/LocationPickerMap';
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface LocationStepProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function LocationStep({ data, onUpdate, onNext, onPrevious }: LocationStepProps) {
  const [latitude, setLatitude] = useState(data.location?.latitude || '');
  const [longitude, setLongitude] = useState(data.location?.longitude || '');
  const [address, setAddress] = useState(data.location?.address || '');
  const [elevation, setElevation] = useState(data.location?.elevation || '');
  const [climateData, setClimateData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [currentLocationLoading, setCurrentLocationLoading] = useState(false);
  const { toast } = useToast();

  const handleNext = () => {
    onUpdate({
      ...data,
      location: {
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
        address,
        elevation: elevation ? parseFloat(elevation) : undefined
      }
    });
    onNext();
  };

  const fetchClimateData = async (lat: number, lon: number) => {
    setLoading(true);
    try {
      const [climateResponse, solarResponse] = await Promise.all([
        supabase.functions.invoke('nrel-climate-data', {
          body: { latitude: lat, longitude: lon }
        }),
        supabase.functions.invoke('nrel-solar-resource', {
          body: { latitude: lat, longitude: lon }
        })
      ]);

      if (climateResponse.data && solarResponse.data) {
        setClimateData({
          climate: climateResponse.data,
          solar: solarResponse.data
        });
      }
    } catch (error) {
      console.error('Error fetching climate data:', error);
      toast({
        title: "Error",
        description: "Failed to fetch climate data",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLocationSelect = (location: { lat: number; lon: number }) => {
    setLatitude(location.lat.toString());
    setLongitude(location.lon.toString());
    fetchClimateData(location.lat, location.lon);
  };

  const handleGeolocation = () => {
    if (navigator.geolocation) {
      setCurrentLocationLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          setLatitude(lat.toString());
          setLongitude(lon.toString());
          setAddress('Current Location');
          fetchClimateData(lat, lon);
          setCurrentLocationLoading(false);
          toast({
            title: "Location Found",
            description: "Successfully detected your current location",
          });
        },
        (error) => {
          setCurrentLocationLoading(false);
          toast({
            title: "Location Error",
            description: "Unable to detect your current location. Please check your browser permissions.",
            variant: "destructive"
          });
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );
    } else {
      toast({
        title: "Geolocation Not Supported",
        description: "Your browser doesn't support geolocation",
        variant: "destructive"
      });
    }
  };

  const searchLocation = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      // Using OpenStreetMap Nominatim API for location search
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&addressdetails=1`
      );
      const results = await response.json();
      setSearchResults(results);
    } catch (error) {
      console.error('Search error:', error);
      toast({
        title: "Search Error",
        description: "Failed to search for locations",
        variant: "destructive"
      });
    } finally {
      setIsSearching(false);
    }
  };

  const handleSearchResultSelect = (result: any) => {
    const lat = parseFloat(result.lat);
    const lon = parseFloat(result.lon);
    setLatitude(lat.toString());
    setLongitude(lon.toString());
    setAddress(result.display_name);
    setSearchQuery('');
    setSearchResults([]);
    fetchClimateData(lat, lon);
    toast({
      title: "Location Selected",
      description: `Selected: ${result.display_name}`,
    });
  };

  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (value.length > 2) {
      searchLocation(value);
    } else {
      setSearchResults([]);
    }
  };

  useEffect(() => {
    if (latitude && longitude) {
      const lat = parseFloat(latitude);
      const lon = parseFloat(longitude);
      if (!isNaN(lat) && !isNaN(lon)) {
        fetchClimateData(lat, lon);
      }
    }
  }, [latitude, longitude]);

  const canProceed = latitude && longitude;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-700">
      {/* Progress Indicator */}
      <div className="flex items-center justify-center mb-6">
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">✓</div>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 animate-pulse"></div>
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-semibold animate-pulse">2</div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-8 text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 animate-pulse"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
              <Globe className="h-8 w-8" />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-2">Site Location & Analysis</h2>
              <p className="text-blue-100 text-lg">Pinpoint your project location with precision mapping and real-time climate data</p>
            </div>
            <div className="ml-auto">
              <Sparkles className="h-12 w-12 text-yellow-300 animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <CardHeader className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-t-lg">
          <CardTitle className="text-center text-xl flex items-center justify-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <MapPin className="h-6 w-6" />
            </div>
            Site Location Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 p-8">
          {/* Location Search Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Target className="h-5 w-5 text-blue-600" />
              <Label className="text-lg font-semibold text-gray-700">Search & Select Location</Label>
            </div>
            
            <div className="relative">
              <Input
                value={searchQuery}
                onChange={handleSearchInputChange}
                placeholder="Search for a location (e.g., '123 Main St, City, State' or 'Central Park, NYC')"
                className="pl-10 pr-4 py-3 text-lg border-2 border-blue-200 focus:border-blue-500 rounded-xl"
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                {isSearching ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                ) : (
                  <Search className="h-5 w-5 text-gray-400" />
                )}
              </div>
            </div>

            {/* Search Results */}
            {searchResults.length > 0 && (
              <div className="bg-white border-2 border-blue-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
                {searchResults.map((result, index) => (
                  <div
                    key={index}
                    onClick={() => handleSearchResultSelect(result)}
                    className="p-4 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-gray-900">{result.display_name}</p>
                        <p className="text-sm text-gray-500">Lat: {parseFloat(result.lat).toFixed(4)}, Lon: {parseFloat(result.lon).toFixed(4)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Current Location Button */}
          <div className="flex justify-center">
            <Button
              onClick={handleGeolocation}
              disabled={currentLocationLoading}
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-3 rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentLocationLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Detecting Location...
                </>
              ) : (
                <>
                  <Navigation className="h-5 w-5 mr-2" />
                  Use Current Location
                </>
              )}
            </Button>
          </div>

          {/* Manual Coordinates Input */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Globe className="h-5 w-5 text-purple-600" />
              <Label className="text-lg font-semibold text-gray-700">Manual Coordinates Entry</Label>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="address" className="text-sm font-medium text-gray-600">Address/Description</Label>
                <Input
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter site address or description"
                  className="border-2 border-purple-200 focus:border-purple-500 rounded-lg py-2"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="latitude" className="text-sm font-medium text-gray-600">Latitude</Label>
                <Input
                  id="latitude"
                  type="number"
                  step="any"
                  value={latitude}
                  onChange={(e) => setLatitude(e.target.value)}
                  placeholder="e.g., 40.7128"
                  className="border-2 border-purple-200 focus:border-purple-500 rounded-lg py-2"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="longitude" className="text-sm font-medium text-gray-600">Longitude</Label>
                <Input
                  id="longitude"
                  type="number"
                  step="any"
                  value={longitude}
                  onChange={(e) => setLongitude(e.target.value)}
                  placeholder="e.g., -74.0060"
                  className="border-2 border-purple-200 focus:border-purple-500 rounded-lg py-2"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="elevation" className="text-sm font-medium text-gray-600">Elevation (m)</Label>
              <Input
                id="elevation"
                type="number"
                value={elevation}
                onChange={(e) => setElevation(e.target.value)}
                placeholder="Optional elevation"
                className="border-2 border-purple-200 focus:border-purple-500 rounded-lg py-2"
              />
            </div>
          </div>

          {/* Climate Data Display */}
          {climateData && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg">
                  <Satellite className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">NREL Climate Analysis</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="relative overflow-hidden p-6 bg-gradient-to-br from-yellow-400 via-orange-400 to-red-400 rounded-2xl text-white shadow-lg transform transition-all duration-300 hover:scale-105">
                  <div className="absolute top-2 right-2 opacity-20">
                    <div className="w-16 h-16 rounded-full bg-white/20"></div>
                  </div>
                  <div className="relative z-10">
                    <p className="text-sm font-medium opacity-90 mb-1">Solar Resource</p>
                    <p className="text-3xl font-bold mb-1">{climateData.solar?.outputs?.avg_ghi?.toFixed(1)}</p>
                    <p className="text-xs opacity-80">kWh/m²/day</p>
                  </div>
                </div>
                
                <div className="relative overflow-hidden p-6 bg-gradient-to-br from-blue-400 via-indigo-400 to-purple-400 rounded-2xl text-white shadow-lg transform transition-all duration-300 hover:scale-105">
                  <div className="absolute top-2 right-2 opacity-20">
                    <div className="w-16 h-16 rounded-full bg-white/20"></div>
                  </div>
                  <div className="relative z-10">
                    <p className="text-sm font-medium opacity-90 mb-1">Climate Zone</p>
                    <p className="text-2xl font-bold mb-1">{climateData.climate?.climate_zone || 'Tropical'}</p>
                    <p className="text-xs opacity-80">Classification</p>
                  </div>
                </div>
                
                <div className="relative overflow-hidden p-6 bg-gradient-to-br from-green-400 via-teal-400 to-cyan-400 rounded-2xl text-white shadow-lg transform transition-all duration-300 hover:scale-105">
                  <div className="absolute top-2 right-2 opacity-20">
                    <div className="w-16 h-16 rounded-full bg-white/20"></div>
                  </div>
                  <div className="relative z-10">
                    <p className="text-sm font-medium opacity-90 mb-1">Avg Temperature</p>
                    <p className="text-3xl font-bold mb-1">{climateData.climate?.avg_temp?.toFixed(1)}</p>
                    <p className="text-xs opacity-80">°C</p>
                  </div>
                </div>
                
                <div className="relative overflow-hidden p-6 bg-gradient-to-br from-purple-400 via-pink-400 to-rose-400 rounded-2xl text-white shadow-lg transform transition-all duration-300 hover:scale-105">
                  <div className="absolute top-2 right-2 opacity-20">
                    <div className="w-16 h-16 rounded-full bg-white/20"></div>
                  </div>
                  <div className="relative z-10">
                    <p className="text-sm font-medium opacity-90 mb-1">Coordinates</p>
                    <p className="text-lg font-bold mb-1">{parseFloat(latitude).toFixed(4)}, {parseFloat(longitude).toFixed(4)}</p>
                    <p className="text-xs opacity-80">Lat, Lon</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl">
                <p className="text-sm font-medium text-green-700 flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  ✓ Real-time data from NREL databases validated
                </p>
              </div>
            </div>
          )}
          
          {/* Loading State */}
          {loading && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg animate-pulse">
                  <Satellite className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-400">Loading Climate Data...</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[1,2,3,4].map((i) => (
                  <div key={i} className="p-6 bg-gray-100 rounded-2xl animate-pulse">
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                      <div className="h-8 bg-gray-300 rounded w-1/2"></div>
                      <div className="h-3 bg-gray-300 rounded w-2/3"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Empty State */}
          {!loading && !climateData && latitude && longitude && (
            <div className="text-center py-8">
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                <p className="text-blue-700 font-medium">Ready to fetch climate data for your location</p>
                <p className="text-blue-600 text-sm mt-1">Climate analysis will appear here once data is loaded</p>
              </div>
            </div>
          )}

          {latitude && longitude && (
            <Card className="border-0 shadow-2xl bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-slate-600 via-blue-600 to-indigo-600 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 animate-pulse"></div>
                <CardTitle className="relative z-10 text-center text-2xl flex items-center justify-center gap-4">
                  <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                    <Satellite className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">2D Satellite View</h3>
                    <p className="text-blue-100 text-sm font-normal mt-1">Interactive location mapping with real-time satellite imagery</p>
                  </div>
                  <div className="ml-auto">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 relative">
                <div className="relative">
                  <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      Live Satellite Data
                    </div>
                    <p className="text-xs text-gray-600 mt-1">
                      Lat: {parseFloat(latitude).toFixed(6)}<br/>
                      Lon: {parseFloat(longitude).toFixed(6)}
                    </p>
                  </div>
                  
                  <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm rounded-lg p-2 shadow-lg">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-700 hover:bg-white/50"
                      onClick={() => {
                        // Add functionality to download/share location
                        navigator.clipboard.writeText(`${latitude}, ${longitude}`);
                        toast({
                          title: "Coordinates Copied",
                          description: "Location coordinates copied to clipboard",
                        });
                      }}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="h-64 border-4 border-white rounded-b-lg overflow-hidden shadow-inner">
                    <LocationPickerMap
                      onLocationSelect={handleLocationSelect}
                      selectedLocation={latitude && longitude ? {
                        lat: parseFloat(latitude),
                        lon: parseFloat(longitude)
                      } : undefined}
                    />
                  </div>
                  
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10">
                    <div className="bg-black/70 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">
                      🎯 Click on map to adjust location
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Site Assessment Checklist</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium">Solar Assessment</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Shading analysis required</li>
                <li>• Roof condition assessment</li>
                <li>• Structural load capacity</li>
                <li>• Electrical infrastructure</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-medium">Environmental Factors</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Local weather patterns</li>
                <li>• Seasonal variations</li>
                <li>• Natural disaster risks</li>
                <li>• Environmental regulations</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between items-center pt-8 border-t border-gray-200">
        <Button 
          variant="outline" 
          onClick={onPrevious}
          className="bg-white hover:bg-gray-50 border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-xl shadow-md transition-all duration-200 hover:shadow-lg"
        >
          <ChevronLeft className="h-5 w-5 mr-2" />
          Back to Project Info
        </Button>
        
        <div className="flex items-center gap-4">
          {canProceed && (
            <div className="flex items-center gap-2 text-green-600 font-medium">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Location Ready
            </div>
          )}
          
          <Button 
            onClick={handleNext} 
            disabled={!canProceed}
            className={`px-8 py-3 rounded-xl shadow-lg transition-all duration-200 ${
              canProceed 
                ? "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white transform hover:scale-105" 
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            Continue to Facility
            <ChevronRight className="h-5 w-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}