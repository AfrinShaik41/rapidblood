// Seeker dashboard page - displays blood request options and status
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Droplet, Building2, MapPin, Phone, Heart, Calendar, Bell } from 'lucide-react';
import { searchBloodAvailability, getAlerts, getEvents, BloodGroup } from '@/lib/storage';
import BloodRequestForm from '@/components/BloodRequestForm';

const SeekerDashboard: React.FC = () => {
  const [bloodGroup, setBloodGroup] = useState<BloodGroup | ''>('');
  const [city, setCity] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const alerts = getAlerts().slice(0, 3);
  const events = getEvents().slice(0, 3);

  const handleSearch = () => {
    const results = searchBloodAvailability(bloodGroup || undefined, city || undefined);
    setSearchResults(results);
    setHasSearched(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-success text-success-foreground';
      case 'low': return 'bg-warning text-warning-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-4 mt-[-900px]">
      <div>
        <h1 className="text-3xl font-bold">Find Blood</h1>
        <p className="text-muted-foreground mt-0.5">Search for blood availability near you</p>
      </div>

      {/* Search */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5 text-primary" />
            Quick Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={bloodGroup} onValueChange={(v) => setBloodGroup(v as BloodGroup)}>
              <SelectTrigger className="sm:w-40">
                <SelectValue placeholder="Blood Group" />
              </SelectTrigger>
              <SelectContent>
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                  <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} className="sm:w-48" />
            <Button onClick={handleSearch}>
              <Search className="mr-2 h-4 w-4" />
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {hasSearched && (
        <Card>
          <CardHeader>
            <CardTitle>Search Results</CardTitle>
            <CardDescription>{searchResults.length} result(s) found</CardDescription>
          </CardHeader>
          <CardContent>
            {searchResults.length === 0 ? (
              <p className="text-center py-8 text-muted-foreground">No blood available matching your criteria</p>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {searchResults.map((result) => (
                  <Card key={result.id} className="border-2">
                    <CardContent className="pt-6">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-blue-100">
                            <Building2 className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-semibold">{result.bloodBank.name}</p>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <MapPin className="h-3 w-3" />
                              {result.bloodBank.city}
                            </div>
                          </div>
                        </div>
                        <div className="text-center">
                          <span className="text-2xl font-bold text-primary">{result.bloodGroup}</span>
                          <Badge className={`block mt-1 ${getStatusColor(result.status)}`}>{result.unitsAvailable} units</Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <Phone className="h-3 w-3" />
                        {result.bloodBank.phone}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              Urgent Requirements
            </CardTitle>
          </CardHeader>
          <CardContent>
            {alerts.length === 0 ? (
              <p className="text-center py-4 text-muted-foreground">No urgent alerts</p>
            ) : (
              <div className="space-y-3">
                {alerts.map(alert => (
                  <div key={alert.id} className="p-3 rounded-lg bg-red-50 border border-red-200">
                    <div className="flex items-center gap-2 mb-1">
                      <Droplet className="h-4 w-4 text-primary" />
                      <span className="font-bold text-primary">{alert.bloodGroup}</span>
                      <Badge variant="destructive">{alert.urgency}</Badge>
                    </div>
                    <p className="text-sm">{alert.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{alert.bloodBankName}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Emergency Blood Request */}
        <div className="mt-6">
          <h2 className="text-2xl font-bold mb-4">Emergency Blood Request</h2>
          <BloodRequestForm />
        </div>

        {/* Become Donor CTA */}
        <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
          <CardContent className="pt-6 text-center">
            <Heart className="h-12 w-12 mx-auto text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Become a Donor</h3>
            <p className="text-muted-foreground mb-4">Save lives by donating blood. Register as a donor today.</p>
            <Button asChild>
              <Link to="/seeker/become-donor">Register Now</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SeekerDashboard;
