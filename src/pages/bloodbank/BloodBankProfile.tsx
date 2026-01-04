// Blood bank profile page - manages blood bank information and settings
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Building2, MapPin, Phone, Mail, Clock, Save } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { 
  getBloodBank, 
  updateBloodBank,
  BloodBank,
  logActivity
} from '@/lib/storage';
import { useToast } from '@/hooks/use-toast';

const BloodBankProfile: React.FC = () => {
  const { user } = useAuth();
  const [bloodBank, setBloodBank] = useState<BloodBank | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const { toast } = useToast();

  const bloodBankId = user?.bloodBankId || 'bb-1';

  useEffect(() => {
    const bb = getBloodBank(bloodBankId);
    if (bb) setBloodBank(bb);
  }, [bloodBankId]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!bloodBank) return;

    const formData = new FormData(e.currentTarget);
    
    const updated = updateBloodBank(bloodBank.id, {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      address: formData.get('address') as string,
      city: formData.get('city') as string,
      state: formData.get('state') as string,
      pincode: formData.get('pincode') as string,
      operatingHours: formData.get('operatingHours') as string,
    });

    if (updated) {
      setBloodBank(updated);
      if (user) {
        logActivity(user.id, user.email, 'PROFILE_UPDATED', 'Updated blood bank profile');
      }
    }

    setIsEditing(false);
    toast({
      title: 'Profile updated',
      description: 'Your changes have been saved.',
    });
  };

  if (!bloodBank) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Blood bank not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 mt-[-900px]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Blood Bank Profile</h1>
          <p className="text-muted-foreground mt-0.5">
            Manage your blood bank information
          </p>
        </div>
        {!isEditing && (
          <Button onClick={() => setIsEditing(true)}>
            Edit Profile
          </Button>
        )}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-xl bg-blue-100">
              <Building2 className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-2xl">{bloodBank.name}</CardTitle>
              <CardDescription>
                Registered since {new Date(bloodBank.createdAt).toLocaleDateString()}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isEditing ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Blood Bank Name</Label>
                  <Input id="name" name="name" defaultValue={bloodBank.name} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" defaultValue={bloodBank.email} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" name="phone" defaultValue={bloodBank.phone} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="operatingHours">Operating Hours</Label>
                  <Input id="operatingHours" name="operatingHours" defaultValue={bloodBank.operatingHours} required />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" name="address" defaultValue={bloodBank.address} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" name="city" defaultValue={bloodBank.city} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Input id="state" name="state" defaultValue={bloodBank.state} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pincode">Pincode</Label>
                  <Input id="pincode" name="pincode" defaultValue={bloodBank.pincode} required />
                </div>
              </div>
              <div className="flex gap-2">
                <Button type="submit">
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </Button>
                <Button type="button" variant="outline" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{bloodBank.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium">{bloodBank.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Operating Hours</p>
                    <p className="font-medium">{bloodBank.operatingHours}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Address</p>
                    <p className="font-medium">{bloodBank.address}</p>
                    <p className="text-muted-foreground">
                      {bloodBank.city}, {bloodBank.state} - {bloodBank.pincode}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default BloodBankProfile;
