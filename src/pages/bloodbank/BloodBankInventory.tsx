// Blood bank inventory page - manages blood stock levels and availability
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Droplet, Save } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { 
  getInventoryByBloodBank, 
  updateInventory,
  BloodInventory,
  logActivity
} from '@/lib/storage';
import { useToast } from '@/hooks/use-toast';

const BloodBankInventory: React.FC = () => {
  const { user } = useAuth();
  const [inventory, setInventory] = useState<BloodInventory[]>([]);
  const [editingValues, setEditingValues] = useState<Record<string, number>>({});
  const { toast } = useToast();

  const bloodBankId = user?.bloodBankId || 'bb-1';

  useEffect(() => {
    loadInventory();
  }, [bloodBankId]);

  const loadInventory = () => {
    const inv = getInventoryByBloodBank(bloodBankId);
    setInventory(inv);
    const values: Record<string, number> = {};
    inv.forEach(i => {
      values[i.id] = i.unitsAvailable;
    });
    setEditingValues(values);
  };

  const handleValueChange = (id: string, value: string) => {
    const numValue = parseInt(value) || 0;
    setEditingValues(prev => ({
      ...prev,
      [id]: Math.max(0, numValue)
    }));
  };

  const handleSave = (inv: BloodInventory) => {
    const newValue = editingValues[inv.id];
    if (newValue === inv.unitsAvailable) return;

    updateInventory(inv.id, newValue);
    
    if (user) {
      logActivity(user.id, user.email, 'INVENTORY_UPDATED', 
        `Updated ${inv.bloodGroup} units from ${inv.unitsAvailable} to ${newValue}`);
    }

    loadInventory();
    toast({
      title: 'Inventory updated',
      description: `${inv.bloodGroup} units updated to ${newValue}`,
    });
  };

  const handleSaveAll = () => {
    let updated = 0;
    inventory.forEach(inv => {
      const newValue = editingValues[inv.id];
      if (newValue !== inv.unitsAvailable) {
        updateInventory(inv.id, newValue);
        updated++;
      }
    });

    if (updated > 0 && user) {
      logActivity(user.id, user.email, 'INVENTORY_BULK_UPDATE', 
        `Updated ${updated} blood group(s)`);
    }

    loadInventory();
    toast({
      title: 'All changes saved',
      description: `${updated} blood group(s) updated`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-success text-success-foreground';
      case 'low':
        return 'bg-warning text-warning-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const hasChanges = inventory.some(inv => editingValues[inv.id] !== inv.unitsAvailable);

  return (
    <div className="space-y-4 mt-[-900px]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Blood Inventory</h1>
          <p className="text-muted-foreground mt-0.5.5">
            Manage blood units by group
          </p>
        </div>
        {hasChanges && (
          <Button onClick={handleSaveAll}>
            <Save className="mr-2 h-4 w-4" />
            Save All Changes
          </Button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {inventory.map((inv) => {
          const currentValue = editingValues[inv.id] ?? inv.unitsAvailable;
          const hasChanged = currentValue !== inv.unitsAvailable;
          const status = currentValue === 0 ? 'unavailable' : currentValue < 5 ? 'low' : 'available';

          return (
            <Card 
              key={inv.id} 
              className={`hover:shadow-md transition-all ${hasChanged ? 'ring-2 ring-primary' : ''}`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Droplet className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-2xl">{inv.bloodGroup}</CardTitle>
                  </div>
                  <Badge className={getStatusColor(status)}>
                    {status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Units Available
                  </label>
                  <div className="flex items-center gap-2 mt-1">
                    <Input
                      type="number"
                      min="0"
                      value={currentValue}
                      onChange={(e) => handleValueChange(inv.id, e.target.value)}
                      className="text-center text-lg font-bold"
                    />
                    {hasChanged && (
                      <Button size="sm" onClick={() => handleSave(inv)}>
                        <Save className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  Last updated: {new Date(inv.lastUpdated).toLocaleString()}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Bulk inventory operations</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Button 
            variant="outline" 
            onClick={() => {
              inventory.forEach(inv => {
                setEditingValues(prev => ({
                  ...prev,
                  [inv.id]: Math.max(0, (prev[inv.id] || 0) + 5)
                }));
              });
            }}
          >
            +5 All Groups
          </Button>
          <Button 
            variant="outline" 
            onClick={() => {
              inventory.forEach(inv => {
                setEditingValues(prev => ({
                  ...prev,
                  [inv.id]: Math.max(0, (prev[inv.id] || 0) - 1)
                }));
              });
            }}
          >
            -1 All Groups
          </Button>
          <Button 
            variant="outline"
            onClick={() => {
              inventory.forEach(inv => {
                setEditingValues(prev => ({
                  ...prev,
                  [inv.id]: inv.unitsAvailable
                }));
              });
            }}
          >
            Reset Changes
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default BloodBankInventory;
