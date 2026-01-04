// Blood bank alerts page - manages emergency blood requests and notifications
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Bell, Plus, Trash2, AlertTriangle, AlertCircle, Info } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { 
  getAlerts, 
  createAlert,
  deactivateAlert,
  getBloodBank,
  Alert,
  BloodGroup,
  logActivity
} from '@/lib/storage';
import { useToast } from '@/hooks/use-toast';

const BloodBankAlerts: React.FC = () => {
  const { user } = useAuth();
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const { toast } = useToast();

  const bloodBankId = user?.bloodBankId || 'bb-1';
  const bloodBank = getBloodBank(bloodBankId);

  useEffect(() => {
    loadAlerts();
  }, [bloodBankId]);

  const loadAlerts = () => {
    setAlerts(getAlerts(false).filter(a => a.bloodBankId === bloodBankId));
  };

  const handleCreateAlert = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const expiresIn = parseInt(formData.get('expiresIn') as string) || 24;
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + expiresIn);

    createAlert({
      bloodBankId,
      bloodBankName: bloodBank?.name || 'Blood Bank',
      bloodGroup: formData.get('bloodGroup') as BloodGroup,
      message: formData.get('message') as string,
      urgency: formData.get('urgency') as 'normal' | 'urgent' | 'critical',
      expiresAt: expiresAt.toISOString(),
      isActive: true,
    });

    if (user) {
      logActivity(user.id, user.email, 'ALERT_CREATED', 
        `Created urgent blood requirement alert for ${formData.get('bloodGroup')}`);
    }

    loadAlerts();
    setIsAddDialogOpen(false);
    toast({
      title: 'Alert created',
      description: 'Urgent blood requirement has been broadcast.',
    });
  };

  const handleDeactivate = (alert: Alert) => {
    deactivateAlert(alert.id);
    
    if (user) {
      logActivity(user.id, user.email, 'ALERT_DEACTIVATED', 
        `Deactivated alert for ${alert.bloodGroup}`);
    }

    loadAlerts();
    toast({
      title: 'Alert deactivated',
      description: 'The alert has been removed.',
    });
  };

  const getUrgencyIcon = (urgency: string) => {
    switch (urgency) {
      case 'critical':
        return <AlertTriangle className="h-5 w-5 text-destructive" />;
      case 'urgent':
        return <AlertCircle className="h-5 w-5 text-warning" />;
      default:
        return <Info className="h-5 w-5 text-blue-500" />;
    }
  };

  const getUrgencyBadge = (urgency: string) => {
    switch (urgency) {
      case 'critical':
        return <Badge variant="destructive">Critical</Badge>;
      case 'urgent':
        return <Badge className="bg-warning text-warning-foreground">Urgent</Badge>;
      default:
        return <Badge variant="secondary">Normal</Badge>;
    }
  };

  const activeAlerts = alerts.filter(a => a.isActive && new Date(a.expiresAt) > new Date());
  const expiredAlerts = alerts.filter(a => !a.isActive || new Date(a.expiresAt) <= new Date());

  return (
    <div className="space-y-4 mt-[-900px]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Alerts & Announcements</h1>
          <p className="text-muted-foreground mt-0.5">
            Broadcast urgent blood requirements
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Alert
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Urgent Alert</DialogTitle>
              <DialogDescription>
                Broadcast an urgent blood requirement to donors
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreateAlert} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="bloodGroup">Blood Group Required</Label>
                  <Select name="bloodGroup" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select blood group" />
                    </SelectTrigger>
                    <SelectContent>
                      {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                        <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="urgency">Urgency Level</Label>
                  <Select name="urgency" defaultValue="urgent">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea 
                  id="message" 
                  name="message" 
                  placeholder="Describe the requirement..."
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="expiresIn">Alert Duration (hours)</Label>
                <Input 
                  id="expiresIn" 
                  name="expiresIn" 
                  type="number" 
                  defaultValue="24" 
                  min="1" 
                  max="168"
                />
              </div>
              <DialogFooter>
                <Button type="submit">Create Alert</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Active Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            Active Alerts
          </CardTitle>
          <CardDescription>
            Currently broadcasting to donors
          </CardDescription>
        </CardHeader>
        <CardContent>
          {activeAlerts.length === 0 ? (
            <div className="text-center py-8">
              <Bell className="h-12 w-12 mx-auto text-muted-foreground/50 mb-2" />
              <p className="text-muted-foreground">No active alerts</p>
            </div>
          ) : (
            <div className="space-y-4">
              {activeAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-start justify-between p-4 rounded-lg border bg-card"
                >
                  <div className="flex items-start gap-3">
                    {getUrgencyIcon(alert.urgency)}
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-primary">{alert.bloodGroup}</span>
                        {getUrgencyBadge(alert.urgency)}
                      </div>
                      <p className="text-sm">{alert.message}</p>
                      <p className="text-xs text-muted-foreground mt-2">
                        Expires: {new Date(alert.expiresAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    className="text-destructive hover:text-destructive"
                    onClick={() => handleDeactivate(alert)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Past Alerts */}
      {expiredAlerts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Past Alerts</CardTitle>
            <CardDescription>
              Expired or deactivated alerts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {expiredAlerts.slice(0, 5).map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 opacity-60"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-primary">{alert.bloodGroup}</span>
                    <span className="text-sm text-muted-foreground truncate max-w-xs">
                      {alert.message}
                    </span>
                  </div>
                  <Badge variant="outline">Expired</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default BloodBankAlerts;
