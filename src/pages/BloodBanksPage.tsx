// Blood banks directory page - displays available blood banks and their information
import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Droplet, 
  MapPin, 
  Phone, 
  Clock, 
  Search,
  Building2,
  ArrowLeft,
  Filter
} from 'lucide-react';
import { getAllBloodBanks, getInventoryByBloodBank, BloodBank, BloodInventory, BloodGroup } from '@/lib/storage';

const BloodBanksPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [bloodBanks, setBloodBanks] = useState<(BloodBank & { inventory: BloodInventory[] })[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [selectedBloodGroup, setSelectedBloodGroup] = useState<string>(searchParams.get('group') || 'all');
  const [cities, setCities] = useState<string[]>([]);

  const bloodGroups: BloodGroup[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  useEffect(() => {
    const banks = getAllBloodBanks().filter(bb => bb.isActive);
    const banksWithInventory = banks.map(bb => ({
      ...bb,
      inventory: getInventoryByBloodBank(bb.id)
    }));
    setBloodBanks(banksWithInventory);

    // Get unique cities
    const uniqueCities = [...new Set(banks.map(bb => bb.city))].sort();
    setCities(uniqueCities);
  }, []);

  const filteredBanks = bloodBanks.filter(bank => {
    const matchesSearch = bank.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bank.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bank.address.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCity = selectedCity === 'all' || bank.city === selectedCity;
    
    const matchesBloodGroup = selectedBloodGroup === 'all' || 
      bank.inventory.some(inv => inv.bloodGroup === selectedBloodGroup && inv.unitsAvailable > 0);

    return matchesSearch && matchesCity && matchesBloodGroup;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-success text-success-foreground';
      case 'low': return 'bg-warning text-warning-foreground';
      case 'unavailable': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted';
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4 }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" asChild>
                <Link to="/">
                  <ArrowLeft className="h-5 w-5" />
                </Link>
              </Button>
              <div className="flex items-center gap-2">
                <Droplet className="h-6 w-6 text-primary fill-primary" />
                <span className="text-lg font-bold">RapidBlood</span>
              </div>
            </div>
            <Button asChild>
              <Link to="/auth">Login</Link>
            </Button>
          </div>
        </div>
      </motion.header>

      <main className="container mx-auto px-4 py-8">
        {/* Page Title */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Blood Banks in Andhra Pradesh
          </h1>
          <p className="text-muted-foreground">
            Find blood availability across {bloodBanks.length} verified blood banks
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search blood banks..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-4">
                  <Select value={selectedCity} onValueChange={setSelectedCity}>
                    <SelectTrigger className="w-[180px]">
                      <MapPin className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Select city" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Cities</SelectItem>
                      {cities.map(city => (
                        <SelectItem key={city} value={city}>{city}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={selectedBloodGroup} onValueChange={setSelectedBloodGroup}>
                    <SelectTrigger className="w-[150px]">
                      <Droplet className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Blood Group" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Groups</SelectItem>
                      {bloodGroups.map(group => (
                        <SelectItem key={group} value={group}>{group}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Results Count */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground mb-4"
        >
          Showing {filteredBanks.length} of {bloodBanks.length} blood banks
        </motion.p>

        {/* Blood Banks Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBanks.map((bank, index) => (
            <motion.div
              key={bank.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              whileHover={{ y: -5 }}
            >
              <Card className="h-full hover:shadow-lg transition-all">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Building2 className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{bank.name}</CardTitle>
                        <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                          <MapPin className="h-3 w-3" />
                          {bank.city}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Blood Group Availability */}
                  <div>
                    <p className="text-sm font-medium mb-2">Blood Availability</p>
                    <div className="grid grid-cols-4 gap-2">
                      {bank.inventory.map(inv => (
                        <motion.div
                          key={inv.id}
                          whileHover={{ scale: 1.1 }}
                          className={`text-center p-2 rounded-lg ${getStatusColor(inv.status)}`}
                        >
                          <p className="text-xs font-bold">{inv.bloodGroup}</p>
                          <p className="text-xs">{inv.unitsAvailable}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-2 text-sm">
                    <p className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      {bank.phone}
                    </p>
                    <p className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      {bank.operatingHours}
                    </p>
                    <p className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {bank.address}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2">
                    <Button size="sm" className="flex-1" asChild>
                      <a href={`tel:${bank.phone}`}>
                        <Phone className="h-4 w-4 mr-1" />
                        Call Now
                      </a>
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1" asChild>
                      <a 
                        href={`https://maps.google.com/?q=${bank.latitude},${bank.longitude}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MapPin className="h-4 w-4 mr-1" />
                        Directions
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredBanks.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Building2 className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
            <h3 className="text-xl font-semibold mb-2">No blood banks found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search filters
            </p>
            <Button variant="outline" onClick={() => {
              setSearchQuery('');
              setSelectedCity('all');
              setSelectedBloodGroup('all');
            }}>
              Clear Filters
            </Button>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default BloodBanksPage;
