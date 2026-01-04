// Donor profile page - manages donor account information and settings
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { User, Mail, Droplet, Calendar, Heart } from 'lucide-react';
import { BloodGroup } from '@/lib/storage';

const DonorProfile: React.FC = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    bloodGroup: user?.donorProfile?.bloodGroup || 'O+',
  });

  const donorProfile = user?.donorProfile;

  const handleSave = () => {
    toast({
      title: 'Profile updated',
      description: 'Your profile has been updated successfully.',
    });
    setIsEditing(false);
  };

  if (!user) return null;

  return (
    <div className="space-y-4 mt-[-900px]">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Donor Profile</h1>
        <p className="text-muted-foreground mt-0.5">
          Manage your donor account information and donation history.
        </p>
      </div>

      <div className="grid gap-6">
        <Card className="bg-gradient-to-r from-red-50 to-red-50 border-red-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-red-600" />
              Donor Information
            </CardTitle>
            <CardDescription>
              Your blood donation profile information.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bloodGroup">Blood Group</Label>
                <Select
                  value={formData.bloodGroup}
                  onValueChange={(val) => setFormData({ ...formData, bloodGroup: val as BloodGroup })}
                  disabled={!isEditing}
                >
                  <SelectTrigger id="bloodGroup">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                      <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  disabled={!isEditing}
                  placeholder="Enter your phone number"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              {isEditing ? (
                <>
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSave}>Save Changes</Button>
                </>
              ) : (
                <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Droplet className="h-5 w-5" />
              Donation Statistics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">
                  {donorProfile?.donations?.length || 0}
                </div>
                <p className="text-sm text-muted-foreground">Total Donations</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">
                  {(donorProfile?.donations?.length || 0) * 3}
                </div>
                <p className="text-sm text-muted-foreground">Lives Saved</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">
                  {donorProfile?.donations?.reduce((sum, d) => sum + d.units, 0) || 0}
                </div>
                <p className="text-sm text-muted-foreground">Units Donated</p>
              </div>
              <div className="text-center">
                <Badge className={donorProfile?.isAvailable ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}>
                  {donorProfile?.isAvailable ? 'Available' : 'Unavailable'}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Account Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Account Type</span>
                <span className="font-medium">Blood Donor</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Status</span>
                <span className="font-medium text-green-600">Active</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Member Since</span>
                <span className="font-medium">
                  {new Date(user.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Last Donation</span>
                <span className="font-medium">
                  {donorProfile?.lastDonation 
                    ? new Date(donorProfile.lastDonation).toLocaleDateString()
                    : 'Never'
                  }
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DonorProfile;
