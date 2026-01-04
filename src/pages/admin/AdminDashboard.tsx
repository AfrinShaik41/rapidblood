// Admin dashboard page - displays overview statistics and management options
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Building2, 
  Users, 
  Droplet, 
  Activity,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { getStats, getAllBloodBanks, getActivityLogs, BloodBank, ActivityLog, getAllUsers } from '@/lib/storage';
import { AnalyticsChart, generateDonationTrends, generateBloodGroupDistribution } from '@/components/AnalyticsChart';

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalDonors: 0,
    totalSeekers: 0,
    totalBloodBanks: 0,
    activeBloodBanks: 0,
    totalUnitsAvailable: 0,
    openRequests: 0,
    fulfilledRequests: 0,
  });
  const [recentBloodBanks, setRecentBloodBanks] = useState<BloodBank[]>([]);
  const [recentLogs, setRecentLogs] = useState<ActivityLog[]>([]);

  useEffect(() => {
    const statsData = getStats();
    const allUsers = getAllUsers();
    setStats({
      totalUsers: allUsers.length,
      totalDonors: statsData.totalDonors,
      totalSeekers: statsData.totalSeekers,
      totalBloodBanks: statsData.totalBloodBanks,
      activeBloodBanks: statsData.totalBloodBanks,
      totalUnitsAvailable: statsData.totalUnits,
      openRequests: statsData.openRequests,
      fulfilledRequests: 0,
    });
    setRecentBloodBanks(getAllBloodBanks().slice(-5).reverse());
    setRecentLogs(getActivityLogs().slice(0, 10));
  }, []);

  const statCards = [
    {
      title: 'Total Blood Banks',
      value: stats.totalBloodBanks,
      description: `${stats.activeBloodBanks} active`,
      icon: Building2,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Total Users',
      value: stats.totalUsers,
      description: 'Registered users',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      title: 'Total Donors',
      value: stats.totalDonors,
      description: 'Active donors',
      icon: Droplet,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      title: 'Units Available',
      value: stats.totalUnitsAvailable,
      description: 'Across all banks',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
  ];

  return (
    <div className="mt-[-900px] space-y-4">
      <div>
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-0.5">
          Monitor and manage the RapidBlood platform
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <Card key={stat.title} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Blood Banks */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Blood Banks</CardTitle>
              <CardDescription>Latest registered blood banks</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link to="/admin/blood-banks">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentBloodBanks.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No blood banks registered yet
                </p>
              ) : (
                recentBloodBanks.map((bank) => (
                  <div
                    key={bank.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-blue-100">
                        <Building2 className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{bank.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {bank.city}, {bank.state}
                        </p>
                      </div>
                    </div>
                    <Badge variant={bank.isActive ? 'default' : 'secondary'}>
                      {bank.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Activity Log */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Activity Log</CardTitle>
              <CardDescription>Recent platform activities</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link to="/admin/logs">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentLogs.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No activity recorded yet
                </p>
              ) : (
                recentLogs.slice(0, 5).map((log) => (
                  <div
                    key={log.id}
                    className="flex items-start gap-3 p-3 rounded-lg bg-muted/50"
                  >
                    <div className="p-1.5 rounded-full bg-primary/10 mt-0.5">
                      <Activity className="h-3 w-3 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{log.action}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {log.details}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(log.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-gradient-to-br from-green-50 to-green-100/50 border-green-200">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-green-500">
              <CheckCircle2 className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-green-700">{stats.fulfilledRequests}</p>
              <p className="text-sm text-green-600">Requests Fulfilled</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100/50 border-orange-200">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-orange-500">
              <AlertCircle className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-orange-700">{stats.openRequests}</p>
              <p className="text-sm text-orange-600">Open Requests</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        <AnalyticsChart
          type="area"
          title="Monthly Donation Trends"
          data={generateDonationTrends()}
          dataKey="donations"
        />
        <AnalyticsChart
          type="pie"
          title="Blood Group Distribution"
          data={generateBloodGroupDistribution()}
          dataKey="value"
        />
      </div>
    </div>
  );
};

export default AdminDashboard;
