// Blood bank donors page - manages donor information and donation history
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { UserPlus, Check, X, Mail, Droplet } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { 
  getDonorRequests, 
  updateDonorRequest,
  DonorRequest,
  logActivity
} from '@/lib/storage';
import { useToast } from '@/hooks/use-toast';

const BloodBankDonors: React.FC = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState<DonorRequest[]>([]);
  const { toast } = useToast();

  const bloodBankId = user?.bloodBankId || 'bb-1';

  useEffect(() => {
    loadRequests();
  }, [bloodBankId]);

  const loadRequests = () => {
    setRequests(getDonorRequests(bloodBankId));
  };

  const handleApprove = (request: DonorRequest) => {
    updateDonorRequest(request.id, 'approved');
    
    if (user) {
      logActivity(user.id, user.email, 'DONOR_APPROVED', 
        `Approved donor: ${request.donorName} (${request.bloodGroup})`);
    }

    loadRequests();
    toast({
      title: 'Donor approved',
      description: `${request.donorName} has been approved as a donor.`,
    });
  };

  const handleReject = (request: DonorRequest) => {
    updateDonorRequest(request.id, 'rejected');
    
    if (user) {
      logActivity(user.id, user.email, 'DONOR_REJECTED', 
        `Rejected donor: ${request.donorName}`);
    }

    loadRequests();
    toast({
      title: 'Request rejected',
      description: `${request.donorName}'s application has been rejected.`,
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-success text-success-foreground">Approved</Badge>;
      case 'rejected':
        return <Badge variant="destructive">Rejected</Badge>;
      default:
        return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">Pending</Badge>;
    }
  };

  const pendingRequests = requests.filter(r => r.status === 'pending');
  const processedRequests = requests.filter(r => r.status !== 'pending');

  return (
    <div className="space-y-4 mt-[-900px]">
      <div>
        <h1 className="text-3xl font-bold">Donor Management</h1>
        <p className="text-muted-foreground mt-0.5">
          Review and manage donor applications
        </p>
      </div>

      {/* Pending Requests */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5 text-blue-600" />
            Pending Applications
          </CardTitle>
          <CardDescription>
            {pendingRequests.length} application{pendingRequests.length !== 1 ? 's' : ''} awaiting review
          </CardDescription>
        </CardHeader>
        <CardContent>
          {pendingRequests.length === 0 ? (
            <div className="text-center py-8">
              <UserPlus className="h-12 w-12 mx-auto text-muted-foreground/50 mb-2" />
              <p className="text-muted-foreground">No pending applications</p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {pendingRequests.map((request) => (
                <Card key={request.id} className="border-2 border-yellow-200 bg-yellow-50/30">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                          <span className="text-blue-600 font-bold text-lg">
                            {request.donorName.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold">{request.donorName}</p>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Mail className="h-3 w-3" />
                            {request.donorEmail}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Droplet className="h-4 w-4 text-primary" />
                        <span className="font-bold text-primary">{request.bloodGroup}</span>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button 
                        className="flex-1 bg-success hover:bg-success/90"
                        onClick={() => handleApprove(request)}
                      >
                        <Check className="mr-2 h-4 w-4" />
                        Approve
                      </Button>
                      <Button 
                        variant="destructive" 
                        className="flex-1"
                        onClick={() => handleReject(request)}
                      >
                        <X className="mr-2 h-4 w-4" />
                        Reject
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-3 text-center">
                      Applied: {new Date(request.createdAt).toLocaleDateString()}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Processed Requests */}
      <Card>
        <CardHeader>
          <CardTitle>Application History</CardTitle>
          <CardDescription>
            Previously processed applications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Donor</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Blood Group</TableHead>
                  <TableHead>Applied</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {processedRequests.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8">
                      <p className="text-muted-foreground">No processed applications</p>
                    </TableCell>
                  </TableRow>
                ) : (
                  processedRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell className="font-medium">{request.donorName}</TableCell>
                      <TableCell className="text-muted-foreground">{request.donorEmail}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{request.bloodGroup}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(request.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>{getStatusBadge(request.status)}</TableCell>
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

export default BloodBankDonors;
