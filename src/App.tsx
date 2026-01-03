import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import DashboardLayout from "@/components/DashboardLayout";

// Pages
import AuthPage from "./pages/AuthPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminBloodBanks from "./pages/admin/AdminBloodBanks";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminLogs from "./pages/admin/AdminLogs";
import BloodBankDashboard from "./pages/bloodbank/BloodBankDashboard";
import BloodBankInventory from "./pages/bloodbank/BloodBankInventory";
import BloodBankDonors from "./pages/bloodbank/BloodBankDonors";
import BloodBankAlerts from "./pages/bloodbank/BloodBankAlerts";
import BloodBankEvents from "./pages/bloodbank/BloodBankEvents";
import BloodBankProfile from "./pages/bloodbank/BloodBankProfile";
import SeekerDashboard from "./pages/seeker/SeekerDashboard";
import BecomeDonor from "./pages/seeker/BecomeDonor";
import DonorDashboard from "./pages/donor/DonorDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Navigate to="/auth" replace />} />
            <Route path="/auth" element={<AuthPage />} />

            {/* Admin routes */}
            <Route path="/admin" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <DashboardLayout />
              </ProtectedRoute>
            }>
              <Route index element={<AdminDashboard />} />
              <Route path="blood-banks" element={<AdminBloodBanks />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="logs" element={<AdminLogs />} />
            </Route>

            {/* Blood Bank routes */}
            <Route path="/blood-bank" element={
              <ProtectedRoute allowedRoles={['bloodbank']}>
                <DashboardLayout />
              </ProtectedRoute>
            }>
              <Route index element={<BloodBankDashboard />} />
              <Route path="inventory" element={<BloodBankInventory />} />
              <Route path="donors" element={<BloodBankDonors />} />
              <Route path="alerts" element={<BloodBankAlerts />} />
              <Route path="events" element={<BloodBankEvents />} />
              <Route path="profile" element={<BloodBankProfile />} />
            </Route>

            {/* Seeker routes */}
            <Route path="/seeker" element={
              <ProtectedRoute allowedRoles={['seeker']}>
                <DashboardLayout />
              </ProtectedRoute>
            }>
              <Route index element={<SeekerDashboard />} />
              <Route path="search" element={<SeekerDashboard />} />
              <Route path="blood-banks" element={<SeekerDashboard />} />
              <Route path="become-donor" element={<BecomeDonor />} />
              <Route path="events" element={<SeekerDashboard />} />
            </Route>

            {/* Donor routes */}
            <Route path="/donor" element={
              <ProtectedRoute allowedRoles={['donor']}>
                <DashboardLayout />
              </ProtectedRoute>
            }>
              <Route index element={<DonorDashboard />} />
              <Route path="profile" element={<DonorDashboard />} />
              <Route path="history" element={<DonorDashboard />} />
              <Route path="requests" element={<DonorDashboard />} />
              <Route path="events" element={<DonorDashboard />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
