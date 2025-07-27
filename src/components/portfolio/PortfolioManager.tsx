import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Star, Plus, Building, Zap, TrendingUp, AlertTriangle, Map } from 'lucide-react';
import { PortfolioGeographicMap } from './PortfolioGeographicMap';
import { FacilityManager } from './FacilityManager';
import { supabase } from '@/integrations/supabase/client';
import { Portfolio, Facility } from '@/types/portfolio';
import { toast } from 'sonner';

interface PortfolioManagerProps {
  onSelectFacility: (facility: Facility) => void;
}

export const PortfolioManager: React.FC<PortfolioManagerProps> = ({ onSelectFacility }) => {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [selectedPortfolio, setSelectedPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newPortfolioName, setNewPortfolioName] = useState('');
  const [newPortfolioDescription, setNewPortfolioDescription] = useState('');

  useEffect(() => {
    fetchPortfolios();
  }, []);

  useEffect(() => {
    if (selectedPortfolio) {
      fetchFacilities(selectedPortfolio.id);
    }
  }, [selectedPortfolio]);

  const fetchPortfolios = async () => {
    try {
      const { data, error } = await supabase
        .from('portfolios')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPortfolios(data || []);
      if (data && data.length > 0 && !selectedPortfolio) {
        setSelectedPortfolio(data[0]);
      }
    } catch (error) {
      console.error('Error fetching portfolios:', error);
      toast.error('Failed to load portfolios');
    } finally {
      setLoading(false);
    }
  };

  const fetchFacilities = async (portfolioId: string) => {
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
    }
  };

  const createPortfolio = async () => {
    if (!newPortfolioName.trim()) {
      toast.error('Portfolio name is required');
      return;
    }

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast.error('You must be logged in to create a portfolio');
        return;
      }

      const { data, error } = await supabase
        .from('portfolios')
        .insert([
          {
            user_id: user.id,
            name: newPortfolioName.trim(),
            description: newPortfolioDescription.trim() || null,
          },
        ])
        .select()
        .single();

      if (error) throw error;

      setPortfolios([data, ...portfolios]);
      setSelectedPortfolio(data);
      setNewPortfolioName('');
      setNewPortfolioDescription('');
      setIsCreateDialogOpen(false);
      toast.success('Portfolio created successfully');
    } catch (error) {
      console.error('Error creating portfolio:', error);
      toast.error('Failed to create portfolio');
    }
  };

  const getStarRating = (score?: number) => {
    if (!score) return null;
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < score ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational': return 'bg-green-100 text-green-800';
      case 'construction': return 'bg-blue-100 text-blue-800';
      case 'design': return 'bg-orange-100 text-orange-800';
      case 'planning': return 'bg-gray-100 text-gray-800';
      case 'maintenance': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-sm text-muted-foreground">Loading portfolios...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Portfolio Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Energy Portfolio Manager</h2>
          <p className="text-muted-foreground">Manage your clean energy facilities and projects</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Portfolio
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Portfolio</DialogTitle>
              <DialogDescription>
                Create a new portfolio to organize your energy facilities and projects.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Portfolio Name</Label>
                <Input
                  id="name"
                  value={newPortfolioName}
                  onChange={(e) => setNewPortfolioName(e.target.value)}
                  placeholder="e.g., Commercial Solar Portfolio"
                />
              </div>
              <div>
                <Label htmlFor="description">Description (Optional)</Label>
                <Input
                  id="description"
                  value={newPortfolioDescription}
                  onChange={(e) => setNewPortfolioDescription(e.target.value)}
                  placeholder="Describe your portfolio..."
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={createPortfolio}>
                  Create Portfolio
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Portfolio Tabs */}
      <Tabs value={selectedPortfolio?.id || ''} onValueChange={(value) => {
        const portfolio = portfolios.find(p => p.id === value);
        if (portfolio) setSelectedPortfolio(portfolio);
      }}>
        <TabsList className="grid w-full grid-cols-3">
          {portfolios.map((portfolio) => (
            <TabsTrigger key={portfolio.id} value={portfolio.id}>
              {portfolio.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {portfolios.map((portfolio) => (
          <TabsContent key={portfolio.id} value={portfolio.id} className="space-y-6">
            
            {/* Enhanced Facility Management */}
            <Tabs defaultValue="manage" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="manage">Manage Facilities</TabsTrigger>
                <TabsTrigger value="map">Geographic View</TabsTrigger>
              </TabsList>
              
              <TabsContent value="manage" className="space-y-4">
                <FacilityManager
                  portfolioId={portfolio.id}
                  portfolioName={portfolio.name}
                  onSelectFacility={onSelectFacility}
                />
              </TabsContent>
              
              <TabsContent value="map" className="space-y-4">
                <PortfolioGeographicMap
                  facilities={facilities}
                  onFacilitySelect={onSelectFacility}
                  selectedFacility={null}
                />
              </TabsContent>
            </Tabs>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};