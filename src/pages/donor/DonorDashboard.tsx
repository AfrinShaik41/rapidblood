// Donor dashboard page - displays donor information and donation history
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Heart, Droplet, Calendar, Bell, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { updateUser } from '@/lib/storage';
import { useToast } from '@/hooks/use-toast';
import DonorRequestForm from '@/components/DonorRequestForm';

const DonorDashboard: React.FC = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const donorProfile = user?.donorProfile;

  const handleAvailabilityToggle = (checked: boolean) => {
    if (user && user.donorProfile) {
      updateUser(user.id, {
        donorProfile: { ...user.donorProfile, isAvailable: checked }
      });
      toast({
        title: checked ? 'You are now available' : 'You are now unavailable',
        description: checked ? 'Blood banks can contact you for donations' : 'You will not receive donation requests',
      });
    }
  };

  return (
    <div className="space-y-4 mt-[-900px]">
      <div>
        <h1 className="text-3xl font-bold">Donor Dashboard</h1>
        <p className="text-muted-foreground mt-0.5">Welcome back, {user?.name}</p>
      </div>

      {/* Profile Card */}
      <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="h-24 w-24 rounded-full bg-primary/20 flex items-center justify-center">
              <Heart className="h-12 w-12 text-primary" />
            </div>
            <div className="text-center sm:text-left flex-1">
              <h2 className="text-2xl font-bold">{user?.name}</h2>
              <p className="text-muted-foreground">{user?.email}</p>
              <div className="flex items-center justify-center sm:justify-start gap-3 mt-2">
                <Badge className="bg-primary text-primary-foreground text-lg px-3 py-1">
                  <Droplet className="h-4 w-4 mr-1" />
                  {donorProfile?.bloodGroup || 'O+'}
                </Badge>
                <Badge variant={donorProfile?.isAvailable ? 'default' : 'secondary'}>
                  {donorProfile?.isAvailable ? 'Available' : 'Unavailable'}
                </Badge>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm">Available to donate</span>
              <Switch 
                checked={donorProfile?.isAvailable ?? true}
                onCheckedChange={handleAvailabilityToggle}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Donations</CardTitle>
            <Droplet className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{donorProfile?.donations?.length || 0}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Lives Saved</CardTitle>
            <Heart className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{(donorProfile?.donations?.length || 0) * 3}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Status</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold text-success">Eligible</div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Donation History
          </CardTitle>
        </CardHeader>
        <CardContent>
          {(!donorProfile?.donations || donorProfile.donations.length === 0) ? (
            <div className="text-center py-8">
              <Droplet className="h-12 w-12 mx-auto text-muted-foreground/50 mb-2" />
              <p className="text-muted-foreground">No donations yet</p>
              <p className="text-sm text-muted-foreground">Your donation history will appear here</p>
            </div>
          ) : (
            <div className="space-y-3">
              {donorProfile.donations.map(donation => (
                <div key={donation.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="font-medium">{donation.bloodBankName}</p>
                    <p className="text-sm text-muted-foreground">{new Date(donation.date).toLocaleDateString()}</p>
                  </div>
                  <Badge>{donation.units} unit(s)</Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Donation Request Form */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Schedule a Donation</h2>
        <DonorRequestForm />
      </div>
    </div>
  );
};

export default DonorDashboard;
