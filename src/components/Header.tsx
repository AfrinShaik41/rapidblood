// Header component - displays navigation and user menu
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Droplet, LogOut, User, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HeaderProps {
  onMenuClick?: () => void;
  showMenuButton?: boolean;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick, showMenuButton = false }) => {
  const { user, logout, isAuthenticated } = useAuth();
  const location = useLocation();

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-purple-100 text-purple-700';
      case 'bloodbank':
        return 'bg-blue-100 text-blue-700';
      case 'donor':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-primary/10 text-primary';
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin':
        return 'Admin';
      case 'bloodbank':
        return 'Blood Bank';
      case 'donor':
        return 'Donor';
      default:
        return 'Seeker';
    }
  };

  const getProfileRoute = (role: string) => {
    switch (role) {
      case 'admin':
        return '/admin/profile';
      case 'bloodbank':
        return '/blood-bank/profile';
      case 'donor':
        return '/donor/profile';
      default:
        return '/seeker/profile';
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center px-4 md:px-6">
        {showMenuButton && (
          <Button
            variant="ghost"
            size="icon"
            className="mr-2 md:hidden"
            onClick={onMenuClick}
          >
            <Menu className="h-5 w-5" />
          </Button>
        )}

        <Link to="/" className="flex items-center gap-2 mr-6">
          <div className="p-1.5 bg-primary rounded-lg">
            <Droplet className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold hidden sm:inline-block">RapidBlood</span>
        </Link>

        <div className="flex-1" />

        {isAuthenticated && user ? (
          <div className="flex items-center gap-4">
            <span className={cn(
              'hidden md:inline-flex px-3 py-1 rounded-full text-xs font-medium',
              getRoleColor(user.role)
            )}>
              {getRoleLabel(user.role)}
            </span>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary/10 text-primary font-medium">
                      {user.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="md:hidden">
                  <span className={cn(
                    'px-2 py-0.5 rounded-full text-xs font-medium',
                    getRoleColor(user.role)
                  )}>
                    {getRoleLabel(user.role)}
                  </span>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to={getProfileRoute(user.role)} className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="cursor-pointer text-destructive focus:text-destructive"
                  onClick={logout}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link to="/auth">Sign In</Link>
            </Button>
            <Button asChild>
              <Link to="/auth">Get Started</Link>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
