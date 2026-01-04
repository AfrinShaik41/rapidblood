// Sidebar navigation component - displays menu items based on user role
import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Building2, 
  Users, 
  Activity,
  Droplet,
  UserPlus,
  Bell,
  Calendar,
  Search,
  Heart,
  FileText,
  Settings,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { UserRole } from '@/lib/storage';

interface SidebarProps {
  role: UserRole;
  isOpen: boolean;
  onClose: () => void;
}

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
}

const adminNavItems: NavItem[] = [
  { title: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { title: 'Blood Banks', href: '/admin/blood-banks', icon: Building2 },
  { title: 'Users', href: '/admin/users', icon: Users },
  { title: 'Activity Logs', href: '/admin/logs', icon: Activity },
];

const bloodBankNavItems: NavItem[] = [
  { title: 'Dashboard', href: '/blood-bank', icon: LayoutDashboard },
  { title: 'Inventory', href: '/blood-bank/inventory', icon: Droplet },
  { title: 'Donor Requests', href: '/blood-bank/donors', icon: UserPlus },
  { title: 'Alerts', href: '/blood-bank/alerts', icon: Bell },
  { title: 'Events', href: '/blood-bank/events', icon: Calendar },
  { title: 'Profile', href: '/blood-bank/profile', icon: Settings },
];

const seekerNavItems: NavItem[] = [
  { title: 'Dashboard', href: '/seeker', icon: LayoutDashboard },
  { title: 'Search Blood', href: '/seeker/search', icon: Search },
  { title: 'Blood Banks', href: '/seeker/blood-banks', icon: Building2 },
  { title: 'Become Donor', href: '/seeker/become-donor', icon: Heart },
  { title: 'Events', href: '/seeker/events', icon: Calendar },
];

const donorNavItems: NavItem[] = [
  { title: 'Dashboard', href: '/donor', icon: LayoutDashboard },
  { title: 'My Profile', href: '/donor/profile', icon: Users },
  { title: 'Donation History', href: '/donor/history', icon: FileText },
  { title: 'Blood Requests', href: '/donor/requests', icon: Bell },
  { title: 'Events', href: '/donor/events', icon: Calendar },
];

const getNavItems = (role: UserRole): NavItem[] => {
  switch (role) {
    case 'admin':
      return adminNavItems;
    case 'bloodbank':
      return bloodBankNavItems;
    case 'donor':
      return donorNavItems;
    default:
      return seekerNavItems;
  }
};

const Sidebar: React.FC<SidebarProps> = ({ role, isOpen, onClose }) => {
  const location = useLocation();
  const navItems = getNavItems(role);

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside
        className={cn(
          'fixed md:sticky top-0 left-0 z-50 md:z-0 h-screen w-64 bg-sidebar text-sidebar-foreground transition-transform duration-300',
          'md:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-16 items-center justify-between px-4 border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-sidebar-primary rounded-lg">
              <Droplet className="h-5 w-5 text-sidebar-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-sidebar-primary-foreground">RapidBlood</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <ScrollArea className="h-[calc(100vh-4rem)] py-4">
          <nav className="space-y-1 px-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.href || 
                (item.href !== '/' && location.pathname.startsWith(item.href) && item.href.split('/').length > 2 ? false : location.pathname === item.href);
              
              return (
                <NavLink
                  key={item.href}
                  to={item.href}
                  onClick={onClose}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  {item.title}
                </NavLink>
              );
            })}
          </nav>
        </ScrollArea>
      </aside>
    </>
  );
};

export default Sidebar;
