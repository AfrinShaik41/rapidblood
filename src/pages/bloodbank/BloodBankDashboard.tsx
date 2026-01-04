// Blood bank dashboard page - displays blood bank overview and quick actions
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Droplet, 
  UserPlus,
  Bell,
  Calendar,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { 
  getInventoryByBloodBank, 
  getDonorRequests, 
  getAlerts,
  getEvents,
  BloodInventory,
  DonorRequest,
  Alert,
  BloodEvent
} from '@/lib/storage';

const BloodBankDashboard: React.FC = () => {
  const { user } = useAuth();
  const [inventory, setInventory] = useState<BloodInventory[]>([]);
  const [pendingRequests, setPendingRequests] = useState<DonorRequest[]>([]);
  const [activeAlerts, setActiveAlerts] = useState<Alert[]>([]);
  const [upcomingEvents, setUpcomingEvents] = useState<BloodEvent[]>([]);

  const bloodBankId = user?.bloodBankId || 'bb-1'; // Default to demo blood bank

  useEffect(() => {
    setInventory(getInventoryByBloodBank(bloodBankId));
    setPendingRequests(getDonorRequests(bloodBankId).filter(r => r.status === 'pending'));
    setActiveAlerts(getAlerts().filter(a => a.bloodBankId === bloodBankId));
    setUpcomingEvents(getEvents(bloodBankId).filter(e => new Date(e.date) >= new Date()));
  }, [bloodBankId]);

  const totalUnits = inventory.reduce((sum, inv) => sum + inv.unitsAvailable, 0);
  const lowStockCount = inventory.filter(inv => inv.status === 'low').length;
  const unavailableCount = inventory.filter(inv => inv.status === 'unavailable').length;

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

  return (
    <div className="space-y-4 mt-[-900px]">
      <div>
        <h1 className="text-3xl font-bold">Blood Bank Dashboard</h1>
        <p className="text-muted-foreground mt-0.5">
          Manage your inventory and donor requests
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Units
            </CardTitle>
            <div className="p-2 rounded-lg bg-primary/10">
              <Droplet className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalUnits}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Available blood units
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pending Requests
            </CardTitle>
            <div className="p-2 rounded-lg bg-blue-100">
              <UserPlus className="h-4 w-4 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{pendingRequests.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Donor applications
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow border-warning/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Low Stock
            </CardTitle>
            <div className="p-2 rounded-lg bg-warning/20">
              <AlertTriangle className="h-4 w-4 text-warning" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-warning">{lowStockCount}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Blood groups running low
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Alerts
            </CardTitle>
            <div className="p-2 rounded-lg bg-primary/10">
              <Bell className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{activeAlerts.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Urgent requirements
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Inventory Overview */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Blood Inventory</CardTitle>
            <CardDescription>Current stock by blood group</CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link to="/blood-bank/inventory">
              Manage
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {inventory.map((inv) => (
              <div
                key={inv.id}
                className="flex flex-col items-center p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <span className="text-2xl font-bold text-primary">{inv.bloodGroup}</span>
                <span className="text-3xl font-bold mt-2">{inv.unitsAvailable}</span>
                <Badge className={`mt-2 ${getStatusColor(inv.status)}`}>
                  {inv.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Pending Donor Requests */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Donor Requests</CardTitle>
              <CardDescription>Pending applications</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link to="/blood-bank/donors">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingRequests.length === 0 ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="h-12 w-12 mx-auto text-success/50 mb-2" />
                  <p className="text-muted-foreground">No pending requests</p>
                </div>
              ) : (
                pendingRequests.slice(0, 3).map((request) => (
                  <div
                    key={request.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <UserPlus className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">{request.donorName}</p>
                        <p className="text-sm text-muted-foreground">
                          Blood Group: {request.bloodGroup}
                        </p>
                      </div>
                    </div>
                    <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                      Pending
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Upcoming Events</CardTitle>
              <CardDescription>Blood donation camps</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link to="/blood-bank/events">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingEvents.length === 0 ? (
                <div className="text-center py-8">
                  <Calendar className="h-12 w-12 mx-auto text-muted-foreground/50 mb-2" />
                  <p className="text-muted-foreground">No upcoming events</p>
                </div>
              ) : (
                upcomingEvents.slice(0, 3).map((event) => (
                  <div
                    key={event.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                        <Calendar className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">{event.title}</p>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {new Date(event.date).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <Badge variant="outline">
                      {event.startTime}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BloodBankDashboard;
