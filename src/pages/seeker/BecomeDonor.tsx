// Become donor page - allows seekers to register as blood donors
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Heart, Droplet, Building2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { getAllBloodBanks, createDonorRequest, BloodGroup } from '@/lib/storage';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

const BecomeDonor: React.FC = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const bloodBanks = getAllBloodBanks().filter(bb => bb.isActive);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    
    createDonorRequest({
      donorId: user?.id || '',
      donorName: user?.name || formData.get('name') as string,
      donorEmail: user?.email || '',
      bloodGroup: formData.get('bloodGroup') as BloodGroup,
      bloodBankId: formData.get('bloodBank') as string,
      status: 'pending',
    });

    toast({
      title: 'Application submitted!',
      description: 'Your donor application is pending approval.',
    });
    
    setTimeout(() => navigate('/seeker'), 1000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4 mt-[-900px]">
      <div className="text-center">
        <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
          <Heart className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-3xl font-bold">Become a Blood Donor</h1>
        <p className="text-muted-foreground mt-2">Your donation can save up to 3 lives</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Donor Registration</CardTitle>
          <CardDescription>Fill in your details to register as a blood donor</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" defaultValue={user?.name} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bloodGroup">Blood Group</Label>
                <Select name="bloodGroup" required>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                      <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="bloodBank">Preferred Blood Bank</Label>
                <Select name="bloodBank" required>
                  <SelectTrigger><SelectValue placeholder="Select blood bank" /></SelectTrigger>
                  <SelectContent>
                    {bloodBanks.map(bb => (
                      <SelectItem key={bb.id} value={bb.id}>
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4" />
                          {bb.name} - {bb.city}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              <Droplet className="mr-2 h-4 w-4" />
              {isSubmitting ? 'Submitting...' : 'Submit Application'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default BecomeDonor;
