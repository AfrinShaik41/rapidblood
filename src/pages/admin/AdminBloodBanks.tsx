// Admin blood banks management page - manages blood bank registrations and data
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  Building2, 
  Plus, 
  Search,
  Trash2,
  Edit,
  MapPin,
  Phone,
  Mail,
  Clock
} from 'lucide-react';
import { 
  getAllBloodBanks, 
  createBloodBank, 
  updateBloodBank, 
  deleteBloodBank,
  BloodBank,
  logActivity
} from '@/lib/storage';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';

const AdminBloodBanks: React.FC = () => {
  const [bloodBanks, setBloodBanks] = useState<BloodBank[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingBank, setEditingBank] = useState<BloodBank | null>(null);
  const { toast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    loadBloodBanks();
  }, []);

  const loadBloodBanks = () => {
    setBloodBanks(getAllBloodBanks());
  };

  const filteredBanks = bloodBanks.filter(bank =>
    bank.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    bank.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    bank.state.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddBank = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newBank = createBloodBank({
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      address: formData.get('address') as string,
      city: formData.get('city') as string,
      state: formData.get('state') as string,
      pincode: formData.get('pincode') as string,
      operatingHours: formData.get('operatingHours') as string,
      isActive: true,
    });

    if (user) {
      logActivity(user.id, user.email, 'BLOOD_BANK_ADDED', `Added blood bank: ${newBank.name}`);
    }

    loadBloodBanks();
    setIsAddDialogOpen(false);
    toast({
      title: 'Blood bank added',
      description: `${newBank.name} has been registered successfully.`,
    });
  };

  const handleEditBank = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingBank) return;

    const formData = new FormData(e.currentTarget);
    
    const updated = updateBloodBank(editingBank.id, {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      address: formData.get('address') as string,
      city: formData.get('city') as string,
      state: formData.get('state') as string,
      pincode: formData.get('pincode') as string,
      operatingHours: formData.get('operatingHours') as string,
    });

    if (updated && user) {
      logActivity(user.id, user.email, 'BLOOD_BANK_UPDATED', `Updated blood bank: ${updated.name}`);
    }

    loadBloodBanks();
    setEditingBank(null);
    toast({
      title: 'Blood bank updated',
      description: 'Changes have been saved successfully.',
    });
  };

  const handleDeleteBank = (bank: BloodBank) => {
    deleteBloodBank(bank.id);
    
    if (user) {
      logActivity(user.id, user.email, 'BLOOD_BANK_DELETED', `Deleted blood bank: ${bank.name}`);
    }

    loadBloodBanks();
    toast({
      title: 'Blood bank removed',
      description: `${bank.name} has been removed from the system.`,
    });
  };

  const handleToggleStatus = (bank: BloodBank) => {
    updateBloodBank(bank.id, { isActive: !bank.isActive });
    
    if (user) {
      logActivity(user.id, user.email, 'BLOOD_BANK_STATUS_CHANGED', 
        `${bank.isActive ? 'Deactivated' : 'Activated'} blood bank: ${bank.name}`);
    }

    loadBloodBanks();
    toast({
      title: bank.isActive ? 'Blood bank deactivated' : 'Blood bank activated',
      description: `${bank.name} status has been updated.`,
    });
  };

  const BloodBankForm = ({ bank, onSubmit }: { bank?: BloodBank; onSubmit: (e: React.FormEvent<HTMLFormElement>) => void }) => (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Blood Bank Name</Label>
          <Input id="name" name="name" defaultValue={bank?.name} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" defaultValue={bank?.email} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" defaultValue={bank?.phone} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="operatingHours">Operating Hours</Label>
          <Input id="operatingHours" name="operatingHours" placeholder="9:00 AM - 6:00 PM" defaultValue={bank?.operatingHours} required />
        </div>
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="address">Address</Label>
          <Input id="address" name="address" defaultValue={bank?.address} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <Input id="city" name="city" defaultValue={bank?.city} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="state">State</Label>
          <Input id="state" name="state" defaultValue={bank?.state} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="pincode">Pincode</Label>
          <Input id="pincode" name="pincode" defaultValue={bank?.pincode} required />
        </div>
      </div>
      <DialogFooter>
        <Button type="submit">{bank ? 'Save Changes' : 'Add Blood Bank'}</Button>
      </DialogFooter>
    </form>
  );

  return (
    <div className="space-y-4 mt-[-900px]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Blood Banks</h1>
          <p className="text-muted-foreground mt-0.5">
            Manage registered blood banks
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Blood Bank
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Blood Bank</DialogTitle>
              <DialogDescription>
                Register a new blood bank to the platform
              </DialogDescription>
            </DialogHeader>
            <BloodBankForm onSubmit={handleAddBank} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, city, or state..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Blood Banks Table */}
      <Card>
        <CardHeader>
          <CardTitle>Registered Blood Banks</CardTitle>
          <CardDescription>
            {filteredBanks.length} blood bank{filteredBanks.length !== 1 ? 's' : ''} found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Blood Bank</TableHead>
                  <TableHead className="hidden md:table-cell">Contact</TableHead>
                  <TableHead className="hidden lg:table-cell">Location</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBanks.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8">
                      <Building2 className="h-12 w-12 mx-auto text-muted-foreground/50 mb-2" />
                      <p className="text-muted-foreground">No blood banks found</p>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredBanks.map((bank) => (
                    <TableRow key={bank.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-blue-100">
                            <Building2 className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium">{bank.name}</p>
                            <p className="text-sm text-muted-foreground md:hidden">
                              {bank.city}, {bank.state}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1 text-sm">
                            <Mail className="h-3 w-3" />
                            {bank.email}
                          </div>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Phone className="h-3 w-3" />
                            {bank.phone}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="hidden lg:table-cell">
                        <div className="flex items-center gap-1 text-sm">
                          <MapPin className="h-3 w-3" />
                          {bank.city}, {bank.state}
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {bank.operatingHours}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={bank.isActive ? 'default' : 'secondary'}
                          className="cursor-pointer"
                          onClick={() => handleToggleStatus(bank)}
                        >
                          {bank.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Dialog open={editingBank?.id === bank.id} onOpenChange={(open) => !open && setEditingBank(null)}>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="icon" onClick={() => setEditingBank(bank)}>
                                <Edit className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>Edit Blood Bank</DialogTitle>
                                <DialogDescription>
                                  Update blood bank information
                                </DialogDescription>
                              </DialogHeader>
                              <BloodBankForm bank={bank} onSubmit={handleEditBank} />
                            </DialogContent>
                          </Dialog>
                          
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Blood Bank?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  This will permanently remove {bank.name} and all associated data. This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                  onClick={() => handleDeleteBank(bank)}
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminBloodBanks;
