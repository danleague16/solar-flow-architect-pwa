import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Zap, ChevronLeft, ChevronRight, Battery, Sun, TrendingUp, Calculator, Sparkles, Edit3, DollarSign, Cpu, Settings, Bot, Search, Globe, RefreshCw, AlertCircle } from 'lucide-react';
import { simulateRealTimePriceSearch } from '@/api/search-prices';

interface EnergyModelStepProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function EnergyModelStep({ data, onUpdate, onNext, onPrevious }: EnergyModelStepProps) {
  const [systemCapacity, setSystemCapacity] = useState(data.energyModel?.systemCapacityKw || '');
  const [systemEfficiency, setSystemEfficiency] = useState(data.energyModel?.systemEfficiency || '85');
  const [backupBatteryCapacity, setBackupBatteryCapacity] = useState(data.energyModel?.backupBatteryCapacity || '');
  const [batteryType, setBatteryType] = useState(data.energyModel?.batteryType || 'lithium-ion');
  
  // AI-powered cost estimation states
  const [totalCost, setTotalCost] = useState(data.energyModel?.totalCost || 0);
  const [isCalculating, setIsCalculating] = useState(false);
  
  // Real-time pricing states
  const [realTimePrices, setRealTimePrices] = useState(data.energyModel?.realTimePrices || {
    solarPanels: { price: 450, source: 'Default', lastUpdated: null, searching: false },
    inverter: { price: 180000, source: 'Default', lastUpdated: null, searching: false },
    battery: {
      'lithium-ion': { price: 250000, source: 'Default', lastUpdated: null, searching: false },
      'lead-acid': { price: 120000, source: 'Default', lastUpdated: null, searching: false },
      'gel': { price: 180000, source: 'Default', lastUpdated: null, searching: false }
    },
    installation: { price: 85000, source: 'Default', lastUpdated: null, searching: false },
    miscellaneous: { price: 45000, source: 'Default', lastUpdated: null, searching: false }
  });
  const [lastPriceUpdate, setLastPriceUpdate] = useState(data.energyModel?.lastPriceUpdate || null);
  const [priceSearchError, setPriceSearchError] = useState(null);
  
  // Component recommendations
  const [recommendations, setRecommendations] = useState(data.energyModel?.recommendations || {
    solarPanels: { count: 0, wattage: 0, cost: 0 },
    inverter: { size: 0, type: '', cost: 0 },
    battery: { capacity: 0, type: '', cost: 0 },
    installation: { cost: 0 },
    miscellaneous: { cost: 0 }
  });
  
  // Editable cost states
  const [editableCosts, setEditableCosts] = useState({
    solarPanels: data.energyModel?.editableCosts?.solarPanels || 0,
    inverter: data.energyModel?.editableCosts?.inverter || 0,
    battery: data.energyModel?.editableCosts?.battery || 0,
    installation: data.energyModel?.editableCosts?.installation || 0,
    miscellaneous: data.energyModel?.editableCosts?.miscellaneous || 0
  });

  // Real-time price search functionality
  const searchComponentPrice = async (component: string, searchQuery: string) => {
    try {
      // Update searching state
      setRealTimePrices(prev => ({
        ...prev,
        [component]: component === 'battery' ? prev[component] : {
          ...prev[component],
          searching: true
        }
      }));
      
      setPriceSearchError(null);
      
      // Use mock API for price search
      const priceData = await simulateRealTimePriceSearch({ 
        query: `${searchQuery} Nigeria price 2024 solar energy`,
        component 
      });
      
      // Update real-time prices with search results
      setRealTimePrices(prev => ({
        ...prev,
        [component]: component === 'battery' ? prev[component] : {
          price: priceData.price,
          source: priceData.source || 'Online Database',
          lastUpdated: priceData.lastUpdated,
          searching: false
        }
      }));
      
      setLastPriceUpdate(priceData.lastUpdated);
      
    } catch (error) {
      console.error('Price search error:', error);
      setPriceSearchError(`Failed to fetch ${component} pricing`);
      
      // Reset searching state
      setRealTimePrices(prev => ({
        ...prev,
        [component]: component === 'battery' ? prev[component] : {
          ...prev[component],
          searching: false
        }
      }));
    }
  };
  
  // Search battery prices for specific type
  const searchBatteryPrice = async (batteryType: string) => {
    try {
      setRealTimePrices(prev => ({
        ...prev,
        battery: {
          ...prev.battery,
          [batteryType]: {
            ...prev.battery[batteryType],
            searching: true
          }
        }
      }));
      
      const searchQuery = `${batteryType} battery solar system Nigeria price per kWh`;
      const priceData = await simulateRealTimePriceSearch({ 
        query: searchQuery,
        component: 'battery',
        batteryType 
      });
      
      setRealTimePrices(prev => ({
        ...prev,
        battery: {
          ...prev.battery,
          [batteryType]: {
            price: priceData.price,
            source: priceData.source || 'Online Database',
            lastUpdated: priceData.lastUpdated,
            searching: false
          }
        }
      }));
      
      setLastPriceUpdate(priceData.lastUpdated);
      
    } catch (error) {
      console.error('Battery price search error:', error);
      setPriceSearchError(`Failed to fetch ${batteryType} battery pricing`);
      
      setRealTimePrices(prev => ({
        ...prev,
        battery: {
          ...prev.battery,
          [batteryType]: {
            ...prev.battery[batteryType],
            searching: false
          }
        }
      }));
    }
  };
  
  // AI-powered cost estimation algorithm with real-time pricing
  const calculateSystemCosts = async () => {
    if (!systemCapacity) return;
    
    setIsCalculating(true);
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const capacity = parseFloat(systemCapacity);
    const batteryCapacity = parseFloat(backupBatteryCapacity) || 0;
    
    // Use real-time pricing data
    const solarPanelCostPerWatt = realTimePrices.solarPanels.price;
    const inverterCostPerKw = realTimePrices.inverter.price;
    const batteryCostPerKwh = realTimePrices.battery[batteryType as keyof typeof realTimePrices.battery].price;
    
    // Component recommendations based on capacity
    const panelWattage = capacity <= 5 ? 300 : capacity <= 15 ? 400 : 500;
    const panelCount = Math.ceil((capacity * 1000) / panelWattage);
    const inverterSize = Math.ceil(capacity * 1.2); // 20% oversizing
    
    const newRecommendations = {
      solarPanels: {
        count: panelCount,
        wattage: panelWattage,
        cost: capacity * 1000 * solarPanelCostPerWatt
      },
      inverter: {
        size: inverterSize,
        type: capacity <= 5 ? 'String Inverter' : capacity <= 15 ? 'Power Optimizer' : 'Central Inverter',
        cost: inverterSize * inverterCostPerKw
      },
      battery: {
        capacity: batteryCapacity,
        type: batteryType,
        cost: batteryCapacity * batteryCostPerKwh
      },
      installation: {
        cost: capacity * realTimePrices.installation.price
      },
      miscellaneous: {
        cost: capacity * realTimePrices.miscellaneous.price
      }
    };
    
    setRecommendations(newRecommendations);
    
    // Calculate total cost
    const calculatedTotal = Object.values(newRecommendations).reduce((sum, item) => sum + item.cost, 0);
    setTotalCost(calculatedTotal);
    
    // Initialize editable costs with calculated values
    setEditableCosts({
      solarPanels: newRecommendations.solarPanels.cost,
      inverter: newRecommendations.inverter.cost,
      battery: newRecommendations.battery.cost,
      installation: newRecommendations.installation.cost,
      miscellaneous: newRecommendations.miscellaneous.cost
    });
    
    setIsCalculating(false);
  };
  
  // Update total cost when editable costs change
  useEffect(() => {
    const newTotal = Object.values(editableCosts).reduce((sum, cost) => sum + cost, 0);
    setTotalCost(newTotal);
  }, [editableCosts]);
  
  // Trigger calculation when inputs change
  useEffect(() => {
    if (systemCapacity) {
      calculateSystemCosts();
    }
  }, [systemCapacity, backupBatteryCapacity, batteryType]);
  
  const handleCostEdit = (component: string, value: string) => {
    const numValue = parseFloat(value) || 0;
    setEditableCosts(prev => ({
      ...prev,
      [component]: numValue
    }));
  };

  const handleNext = () => {
    onUpdate({
      ...data,
      energyModel: {
        systemCapacityKw: systemCapacity ? parseFloat(systemCapacity) : undefined,
        systemEfficiency: systemEfficiency ? parseFloat(systemEfficiency) : undefined,
        backupBatteryCapacity: backupBatteryCapacity ? parseFloat(backupBatteryCapacity) : undefined,
        batteryType,
        totalCost,
        recommendations,
        editableCosts,
        realTimePrices,
        lastPriceUpdate
      }
    });
    onNext();
  };

  const canProceed = systemCapacity && backupBatteryCapacity;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-700">
      {/* Progress Indicator */}
      <div className="flex items-center justify-center mb-6">
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">✓</div>
          <div className="w-16 h-1 bg-green-500"></div>
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">✓</div>
          <div className="w-16 h-1 bg-green-500"></div>
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-semibold animate-pulse">3</div>
        </div>
      </div>

      <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-gray-50/50">
        <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-t-lg">
          <CardTitle className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg">AI-Powered Energy Model</span>
              <p className="text-white/90 text-sm font-normal mt-1">Dynamic cost estimation and component recommendations</p>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8 space-y-8">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Input Fields Section */}
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="systemCapacity" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Sun className="h-4 w-4 text-yellow-500" />
                  System Capacity (kW) *
                </Label>
                <Input
                  id="systemCapacity"
                  type="number"
                  step="0.1"
                  value={systemCapacity}
                  onChange={(e) => setSystemCapacity(e.target.value)}
                  placeholder="Enter system capacity"
                  className="h-12 border-2 border-gray-200 focus:border-purple-400 focus:ring-purple-400/20 transition-all duration-200 bg-white/80 backdrop-blur-sm"
                />
                <p className="text-xs text-gray-500 mt-1">Recommended: 5-50 kW for commercial, 1-10 kW for residential</p>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="backupBatteryCapacity" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Battery className="h-4 w-4 text-green-500" />
                  Backup Battery Capacity (kWh) *
                </Label>
                <Input
                  id="backupBatteryCapacity"
                  type="number"
                  step="0.1"
                  value={backupBatteryCapacity}
                  onChange={(e) => setBackupBatteryCapacity(e.target.value)}
                  placeholder="Enter battery capacity"
                  className="h-12 border-2 border-gray-200 focus:border-purple-400 focus:ring-purple-400/20 transition-all duration-200 bg-white/80 backdrop-blur-sm"
                />
                <p className="text-xs text-gray-500 mt-1">Typical range: 10-100 kWh for backup power</p>
              </div>
              
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-blue-500" />
                  Battery Type
                </Label>
                <Select value={batteryType} onValueChange={setBatteryType}>
                  <SelectTrigger className="h-12 border-2 border-gray-200 focus:border-purple-400 bg-white/80 backdrop-blur-sm">
                    <SelectValue placeholder="Select battery type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lithium-ion">Lithium-Ion (Premium)</SelectItem>
                    <SelectItem value="lead-acid">Lead-Acid (Budget)</SelectItem>
                    <SelectItem value="gel">Gel Battery (Mid-range)</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-gray-500 mt-1">Lithium-Ion offers best performance and lifespan</p>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="systemEfficiency" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  System Efficiency (%)
                </Label>
                <Input
                  id="systemEfficiency"
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  value={systemEfficiency}
                  onChange={(e) => setSystemEfficiency(e.target.value)}
                  placeholder="System efficiency"
                  className="h-12 border-2 border-gray-200 focus:border-purple-400 focus:ring-purple-400/20 transition-all duration-200 bg-white/80 backdrop-blur-sm"
                />
                <p className="text-xs text-gray-500 mt-1">Typical range: 80-95% for modern solar systems</p>
              </div>
            </div>

            {/* Real-Time Pricing Section */}
            <div className="space-y-6">
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 p-6 border border-blue-200/50">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-indigo-400/10"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg text-white">
                        <Globe className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">Real-Time Market Prices</h4>
                        <p className="text-xs text-gray-600">Live pricing from online databases</p>
                      </div>
                    </div>
                    <Button
                      onClick={() => {
                        searchComponentPrice('solarPanels', 'solar panel price per watt');
                        searchComponentPrice('inverter', 'solar inverter price per kW');
                        searchBatteryPrice(batteryType);
                        searchComponentPrice('installation', 'solar installation cost per kW');
                        searchComponentPrice('miscellaneous', 'solar system accessories cables mounting');
                      }}
                      variant="outline"
                      size="sm"
                      className="text-xs"
                      disabled={Object.values(realTimePrices).some(price => 
                        price.searching || (price.battery && Object.values(price.battery).some(bp => bp.searching))
                      )}
                    >
                      <RefreshCw className={`h-3 w-3 mr-1 ${
                        Object.values(realTimePrices).some(price => 
                          price.searching || (price.battery && Object.values(price.battery).some(bp => bp.searching))
                        ) ? 'animate-spin' : ''
                      }`} />
                      Update Prices
                    </Button>
                  </div>
                  
                  {priceSearchError && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 text-red-500" />
                      <span className="text-sm text-red-700">{priceSearchError}</span>
                    </div>
                  )}
                  
                  <div className="grid grid-cols-1 gap-3">
                    <div className="flex items-center justify-between p-3 bg-white/80 rounded-lg backdrop-blur-sm border border-blue-100">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 flex items-center justify-center">
                          <img src="/images/solar-panel.svg" alt="Solar Panel" className="w-6 h-6" />
                        </div>
                        <span className="text-sm font-medium text-gray-700">Solar Panels</span>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2">
                          {realTimePrices.solarPanels.searching ? (
                            <div className="flex items-center gap-1">
                              <RefreshCw className="h-3 w-3 animate-spin text-blue-500" />
                              <span className="text-xs text-blue-600">Searching...</span>
                            </div>
                          ) : (
                            <>
                              <span className="text-sm font-bold text-green-600">₦{realTimePrices.solarPanels.price}/W</span>
                              <Button
                                onClick={() => searchComponentPrice('solarPanels', 'solar panel price per watt')}
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0"
                              >
                                <Search className="h-3 w-3" />
                              </Button>
                            </>
                          )}
                        </div>
                        <p className="text-xs text-gray-500">{realTimePrices.solarPanels.source}</p>
                        {realTimePrices.solarPanels.lastUpdated && (
                          <p className="text-xs text-gray-400">
                            Updated: {new Date(realTimePrices.solarPanels.lastUpdated).toLocaleTimeString()}
                          </p>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-white/80 rounded-lg backdrop-blur-sm border border-blue-100">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 flex items-center justify-center">
                          <img src="/images/inverter.svg" alt="Inverter" className="w-6 h-6" />
                        </div>
                        <span className="text-sm font-medium text-gray-700">Inverter</span>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2">
                          {realTimePrices.inverter.searching ? (
                            <div className="flex items-center gap-1">
                              <RefreshCw className="h-3 w-3 animate-spin text-blue-500" />
                              <span className="text-xs text-blue-600">Searching...</span>
                            </div>
                          ) : (
                            <>
                              <span className="text-sm font-bold text-green-600">₦{realTimePrices.inverter.price.toLocaleString()}/kW</span>
                              <Button
                                onClick={() => searchComponentPrice('inverter', 'solar inverter price per kW')}
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0"
                              >
                                <Search className="h-3 w-3" />
                              </Button>
                            </>
                          )}
                        </div>
                        <p className="text-xs text-gray-500">{realTimePrices.inverter.source}</p>
                        {realTimePrices.inverter.lastUpdated && (
                          <p className="text-xs text-gray-400">
                            Updated: {new Date(realTimePrices.inverter.lastUpdated).toLocaleTimeString()}
                          </p>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-white/80 rounded-lg backdrop-blur-sm border border-blue-100">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 flex items-center justify-center">
                          <img src="/images/battery.svg" alt="Battery" className="w-6 h-6" />
                        </div>
                        <span className="text-sm font-medium text-gray-700">Battery ({batteryType})</span>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2">
                          {realTimePrices.battery[batteryType as keyof typeof realTimePrices.battery].searching ? (
                            <div className="flex items-center gap-1">
                              <RefreshCw className="h-3 w-3 animate-spin text-blue-500" />
                              <span className="text-xs text-blue-600">Searching...</span>
                            </div>
                          ) : (
                            <>
                              <span className="text-sm font-bold text-green-600">
                                ₦{realTimePrices.battery[batteryType as keyof typeof realTimePrices.battery].price.toLocaleString()}/kWh
                              </span>
                              <Button
                                onClick={() => searchBatteryPrice(batteryType)}
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0"
                              >
                                <Search className="h-3 w-3" />
                              </Button>
                            </>
                          )}
                        </div>
                        <p className="text-xs text-gray-500">{realTimePrices.battery[batteryType as keyof typeof realTimePrices.battery].source}</p>
                        {realTimePrices.battery[batteryType as keyof typeof realTimePrices.battery].lastUpdated && (
                          <p className="text-xs text-gray-400">
                            Updated: {new Date(realTimePrices.battery[batteryType as keyof typeof realTimePrices.battery].lastUpdated).toLocaleTimeString()}
                          </p>
                        )}
                      </div>
                    </div>
                    
                    {lastPriceUpdate && (
                      <div className="mt-3 p-2 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-xs text-green-700 text-center">
                          <Globe className="h-3 w-3 inline mr-1" />
                          Last price update: {new Date(lastPriceUpdate).toLocaleString()}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* AI Cost Estimation Section */}
            <div className="space-y-6">
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 p-6 border border-green-200/50">
                <div className="absolute inset-0 bg-gradient-to-r from-green-400/10 to-emerald-400/10 animate-pulse"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg text-white">
                      <DollarSign className="h-5 w-5" />
                    </div>
                    <h4 className="font-semibold text-gray-800">AI Cost Estimation</h4>
                    {isCalculating && <Badge variant="secondary" className="animate-pulse">Calculating...</Badge>}
                  </div>
                  
                  {systemCapacity && backupBatteryCapacity ? (
                    <div className="space-y-4">
                      <div className="p-4 bg-white/80 rounded-lg backdrop-blur-sm border border-green-200">
                        <div className="text-center">
                          <p className="text-sm text-gray-600 mb-2">Total System Cost</p>
                          <p className="text-3xl font-bold text-green-600">₦{totalCost.toLocaleString()}</p>
                          <p className="text-xs text-gray-500 mt-1">Nigerian Naira (NGN)</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 gap-3">
                        <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg backdrop-blur-sm">
                          <span className="text-sm font-medium text-gray-600">Solar Panels:</span>
                          <div className="flex items-center gap-2">
                            <Input
                              type="number"
                              value={editableCosts.solarPanels}
                              onChange={(e) => handleCostEdit('solarPanels', e.target.value)}
                              className="w-24 h-8 text-xs text-right"
                            />
                            <Edit3 className="h-3 w-3 text-gray-400" />
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg backdrop-blur-sm">
                          <span className="text-sm font-medium text-gray-600">Inverter:</span>
                          <div className="flex items-center gap-2">
                            <Input
                              type="number"
                              value={editableCosts.inverter}
                              onChange={(e) => handleCostEdit('inverter', e.target.value)}
                              className="w-24 h-8 text-xs text-right"
                            />
                            <Edit3 className="h-3 w-3 text-gray-400" />
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg backdrop-blur-sm">
                          <span className="text-sm font-medium text-gray-600">Battery:</span>
                          <div className="flex items-center gap-2">
                            <Input
                              type="number"
                              value={editableCosts.battery}
                              onChange={(e) => handleCostEdit('battery', e.target.value)}
                              className="w-24 h-8 text-xs text-right"
                            />
                            <Edit3 className="h-3 w-3 text-gray-400" />
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg backdrop-blur-sm">
                          <span className="text-sm font-medium text-gray-600">Installation:</span>
                          <div className="flex items-center gap-2">
                            <Input
                              type="number"
                              value={editableCosts.installation}
                              onChange={(e) => handleCostEdit('installation', e.target.value)}
                              className="w-24 h-8 text-xs text-right"
                            />
                            <Edit3 className="h-3 w-3 text-gray-400" />
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg backdrop-blur-sm">
                          <span className="text-sm font-medium text-gray-600">Miscellaneous:</span>
                          <div className="flex items-center gap-2">
                            <Input
                              type="number"
                              value={editableCosts.miscellaneous}
                              onChange={(e) => handleCostEdit('miscellaneous', e.target.value)}
                              className="w-24 h-8 text-xs text-right"
                            />
                            <Edit3 className="h-3 w-3 text-gray-400" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Bot className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-sm text-gray-500">Enter system capacity and battery capacity for AI cost estimation</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            {/* Component Overview Section */}
            <div className="space-y-6">
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-50 to-gray-50 p-6 border border-slate-200/50">
                <div className="absolute inset-0 bg-gradient-to-r from-slate-400/5 to-gray-400/5"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-gradient-to-br from-slate-600 to-gray-600 rounded-lg text-white">
                      <Settings className="h-5 w-5" />
                    </div>
                    <h4 className="font-semibold text-gray-800">Solar System Components</h4>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-6">
                    <div className="p-4 bg-white/90 rounded-xl backdrop-blur-sm border border-slate-200 text-center hover:shadow-lg transition-all duration-300 hover:scale-105">
                      <div className="w-20 h-20 mx-auto mb-3 flex items-center justify-center bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl border-2 border-yellow-200 shadow-sm">
                        <img src="/images/solar-panel.svg" alt="Solar Panel" className="w-14 h-14" />
                      </div>
                      <p className="text-sm font-semibold text-gray-800">Solar Panels</p>
                      <p className="text-xs text-gray-600 mt-1">Energy Generation</p>
                    </div>
                    
                    <div className="p-4 bg-white/90 rounded-xl backdrop-blur-sm border border-slate-200 text-center hover:shadow-lg transition-all duration-300 hover:scale-105">
                      <div className="w-20 h-20 mx-auto mb-3 flex items-center justify-center bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl border-2 border-purple-200 shadow-sm">
                        <img src="/images/inverter.svg" alt="Inverter" className="w-14 h-14" />
                      </div>
                      <p className="text-sm font-semibold text-gray-800">Inverter</p>
                      <p className="text-xs text-gray-600 mt-1">DC to AC Conversion</p>
                    </div>
                    
                    <div className="p-4 bg-white/90 rounded-xl backdrop-blur-sm border border-slate-200 text-center hover:shadow-lg transition-all duration-300 hover:scale-105">
                      <div className="w-20 h-20 mx-auto mb-3 flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-200 shadow-sm">
                        <img src="/images/battery.svg" alt="Battery" className="w-14 h-14" />
                      </div>
                      <p className="text-sm font-semibold text-gray-800">Battery</p>
                      <p className="text-xs text-gray-600 mt-1">Energy Storage</p>
                    </div>
                    
                    <div className="p-4 bg-white/90 rounded-xl backdrop-blur-sm border border-slate-200 text-center hover:shadow-lg transition-all duration-300 hover:scale-105">
                      <div className="w-20 h-20 mx-auto mb-3 flex items-center justify-center bg-gradient-to-br from-orange-50 to-red-50 rounded-xl border-2 border-orange-200 shadow-sm">
                        <img src="/images/charge-controller.svg" alt="Charge Controller" className="w-14 h-14" />
                      </div>
                      <p className="text-sm font-semibold text-gray-800">Charge Controller</p>
                      <p className="text-xs text-gray-600 mt-1">Battery Management</p>
                    </div>
                    
                    <div className="p-4 bg-white/90 rounded-xl backdrop-blur-sm border border-slate-200 text-center hover:shadow-lg transition-all duration-300 hover:scale-105">
                      <div className="w-20 h-20 mx-auto mb-3 flex items-center justify-center bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200 shadow-sm">
                        <img src="/images/mounting-system.svg" alt="Mounting System" className="w-14 h-14" />
                      </div>
                      <p className="text-sm font-semibold text-gray-800">Mounting</p>
                      <p className="text-xs text-gray-600 mt-1">Panel Installation</p>
                    </div>
                    
                    <div className="p-4 bg-white/90 rounded-xl backdrop-blur-sm border border-slate-200 text-center hover:shadow-lg transition-all duration-300 hover:scale-105">
                      <div className="w-20 h-20 mx-auto mb-3 flex items-center justify-center bg-gradient-to-br from-red-50 to-pink-50 rounded-xl border-2 border-red-200 shadow-sm">
                        <img src="/images/protection-system.svg" alt="Protection System" className="w-14 h-14" />
                      </div>
                      <p className="text-sm font-semibold text-gray-800">Protection</p>
                      <p className="text-xs text-gray-600 mt-1">Safety Systems</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Component Recommendations Section */}
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 p-6 border border-blue-200/50">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-indigo-400/10 animate-pulse"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg text-white">
                      <Calculator className="h-5 w-5" />
                    </div>
                    <h4 className="font-semibold text-gray-800">Component Recommendations</h4>
                  </div>
                  
                  {systemCapacity && backupBatteryCapacity ? (
                    <div className="space-y-4">
                      <div className="p-5 bg-white/90 rounded-xl backdrop-blur-sm border border-blue-200 hover:shadow-lg transition-all duration-300">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl border-2 border-yellow-200 shadow-sm">
                            <img src="/images/solar-panel.svg" alt="Solar Panel" className="w-12 h-12" />
                          </div>
                          <span className="font-semibold text-lg text-gray-800">Solar Panels</span>
                        </div>
                        <div className="text-sm text-gray-600 space-y-2 ml-20">
                          <p>• Quantity: {recommendations.solarPanels.count} panels</p>
                          <p>• Wattage: {recommendations.solarPanels.wattage}W each</p>
                          <p>• Total Power: {(recommendations.solarPanels.count * recommendations.solarPanels.wattage / 1000).toFixed(1)} kW</p>
                        </div>
                      </div>
                      
                      <div className="p-5 bg-white/90 rounded-xl backdrop-blur-sm border border-blue-200 hover:shadow-lg transition-all duration-300">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl border-2 border-purple-200 shadow-sm">
                            <img src="/images/inverter.svg" alt="Inverter" className="w-12 h-12" />
                          </div>
                          <span className="font-semibold text-lg text-gray-800">Inverter</span>
                        </div>
                        <div className="text-sm text-gray-600 space-y-2 ml-20">
                          <p>• Size: {recommendations.inverter.size} kW</p>
                          <p>• Type: {recommendations.inverter.type}</p>
                          <p>• Efficiency: 95-98%</p>
                        </div>
                      </div>
                      
                      <div className="p-5 bg-white/90 rounded-xl backdrop-blur-sm border border-blue-200 hover:shadow-lg transition-all duration-300">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-200 shadow-sm">
                            <img src="/images/battery.svg" alt="Battery" className="w-12 h-12" />
                          </div>
                          <span className="font-semibold text-lg text-gray-800">Battery System</span>
                        </div>
                        <div className="text-sm text-gray-600 space-y-2 ml-20">
                          <p>• Capacity: {recommendations.battery.capacity} kWh</p>
                          <p>• Type: {recommendations.battery.type}</p>
                          <p>• Backup Duration: {Math.round(recommendations.battery.capacity / (parseFloat(systemCapacity) * 0.3))} hours</p>
                        </div>
                      </div>
                      
                      <div className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                        <h5 className="font-medium text-gray-800 mb-2 flex items-center gap-2">
                          <Calculator className="h-4 w-4 text-purple-500" />
                          Energy Production Estimates
                        </h5>
                        <div className="space-y-1 text-sm text-gray-600">
                          <p>• Annual Generation: {Math.round(parseFloat(systemCapacity) * 1200).toLocaleString()} kWh</p>
                          <p>• Monthly Average: {Math.round(parseFloat(systemCapacity) * 100).toLocaleString()} kWh</p>
                          <p>• Daily Average: {Math.round(parseFloat(systemCapacity) * 3.3)} kWh</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Settings className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-sm text-gray-500">Enter system specifications for component recommendations</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-4">
        <Button 
          variant="outline" 
          onClick={onPrevious} 
          className="group px-6 py-3 border-2 border-gray-300 hover:border-purple-400 hover:bg-purple-50 transition-all duration-300 rounded-xl"
        >
          <ChevronLeft className="h-4 w-4 mr-2 transition-transform duration-300 group-hover:-translate-x-1" />
          Back to Location
        </Button>
        
        <div className="flex items-center gap-4">
          {canProceed && (
            <div className="flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-green-700">Energy Model Ready</span>
              <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded">₦{totalCost.toLocaleString()}</span>
            </div>
          )}
          
          <Button 
            onClick={handleNext} 
            disabled={!canProceed || isCalculating}
            className={`
              group relative overflow-hidden px-8 py-3 text-lg font-semibold rounded-xl transition-all duration-300 transform
              ${canProceed && !isCalculating
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg hover:shadow-xl hover:scale-105' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }
            `}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative z-10 flex items-center gap-3">
              {isCalculating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Calculating...
                </>
              ) : (
                <>
                  Continue to Analysis
                  <ChevronRight className={`h-5 w-5 transition-transform duration-300 ${
                    canProceed ? 'group-hover:translate-x-1' : ''
                  }`} />
                </>
              )}
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}