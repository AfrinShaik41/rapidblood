// Main App component - handles routing and global providers
import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Bot } from "lucide-react";

// Public Pages
import HomePage from "./pages/HomePage";
import BloodBanksPage from "./pages/BloodBanksPage";
import EventsPage from "./pages/EventsPage";
import AboutPage from "./pages/AboutPage";
import AuthPage from "./pages/AuthPage";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminBloodBanks from "./pages/admin/AdminBloodBanks";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminLogs from "./pages/admin/AdminLogs";
import AdminProfile from "./pages/admin/AdminProfile";

// Blood Bank Pages
import BloodBankDashboard from "./pages/bloodbank/BloodBankDashboard";
import BloodBankInventory from "./pages/bloodbank/BloodBankInventory";
import BloodBankDonors from "./pages/bloodbank/BloodBankDonors";
import BloodBankAlerts from "./pages/bloodbank/BloodBankAlerts";
import BloodBankEvents from "./pages/bloodbank/BloodBankEvents";
import BloodBankProfile from "./pages/bloodbank/BloodBankProfile";

// Seeker & Donor Pages
import SeekerDashboard from "./pages/seeker/SeekerDashboard";
import SeekerProfile from "./pages/seeker/SeekerProfile";
import BecomeDonor from "./pages/seeker/BecomeDonor";
import DonorDashboard from "./pages/donor/DonorDashboard";
import DonorProfile from "./pages/donor/DonorProfile";

import NotFound from "./pages/NotFound";

import AIChatbot from "./components/AIChatbot";

const queryClient = new QueryClient();

const App = () => {
  const [isChatbotOpen, setIsChatbotOpen] = React.useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <AuthProvider>
            <Routes>
            {/* Public routes - accessible to everyone */}
            <Route path="/" element={<HomePage />} />
            <Route path="/blood-banks" element={<BloodBanksPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/auth" element={<AuthPage />} />

            {/* Admin routes - protected */}
            <Route path="/admin" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <DashboardLayout />
              </ProtectedRoute>
            }>
              <Route index element={<AdminDashboard />} />
              <Route path="blood-banks" element={<AdminBloodBanks />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="logs" element={<AdminLogs />} />
              <Route path="profile" element={<AdminProfile />} />
            </Route>

            {/* Blood Bank routes - protected */}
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

            {/* Seeker routes - protected */}
            <Route path="/seeker" element={
              <ProtectedRoute allowedRoles={['seeker']}>
                <DashboardLayout />
              </ProtectedRoute>
            }>
              <Route index element={<SeekerDashboard />} />
              <Route path="search" element={<SeekerDashboard />} />
              <Route path="blood-banks" element={<SeekerDashboard />} />
              <Route path="become-donor" element={<BecomeDonor />} />
              <Route path="profile" element={<SeekerProfile />} />
              <Route path="events" element={<SeekerDashboard />} />
            </Route>

            {/* Donor routes - protected */}
            <Route path="/donor" element={
              <ProtectedRoute allowedRoles={['donor']}>
                <DashboardLayout />
              </ProtectedRoute>
            }>
              <Route index element={<DonorDashboard />} />
              <Route path="profile" element={<DonorProfile />} />
              <Route path="history" element={<DonorDashboard />} />
              <Route path="requests" element={<DonorDashboard />} />
              <Route path="events" element={<DonorDashboard />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>

          {/* AI Chatbot */}
          <AIChatbot
            isOpen={isChatbotOpen}
            onClose={() => setIsChatbotOpen(false)}
          />

          {/* Chatbot toggle button */}
          {!isChatbotOpen && (
            <Button
              onClick={() => setIsChatbotOpen(true)}
              className="fixed bottom-4 right-4 rounded-full w-12 h-12 p-0 z-40 shadow-lg hover:shadow-xl transition-shadow"
              size="icon"
            >
              <Bot className="h-6 w-6" />
              <span className="sr-only">Open chat assistant</span>
            </Button>
          )}
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  );
};

export default App;
