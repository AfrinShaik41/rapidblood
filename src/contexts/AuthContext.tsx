import React, { createContext, useContext, useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { auth, onAuthChange, loginWithEmail, registerWithEmail, logout as firebaseLogout } from '@/lib/firebase';
import { StoredUser, UserRole, getUser, createUser, initializeDemoData } from '@/lib/storage';
import { useToast } from '@/hooks/use-toast';

interface AuthContextType {
  firebaseUser: User | null;
  user: StoredUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string, role?: UserRole) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [user, setUser] = useState<StoredUser | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // Initialize demo data
    initializeDemoData();

    // Set up auth state listener
    const unsubscribe = onAuthChange((fbUser) => {
      setFirebaseUser(fbUser);
      
      if (fbUser) {
        // Get user from local storage
        const storedUser = getUser(fbUser.email || '');
        setUser(storedUser || null);
      } else {
        setUser(null);
      }
      
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      
      // For demo purposes, allow login with demo credentials
      if (email === 'admin@rapidblood.com' && password === 'admin123') {
        const storedUser = getUser(email);
        if (storedUser) {
          setUser(storedUser);
          setFirebaseUser({ email } as User);
          toast({
            title: 'Welcome back!',
            description: `Logged in as ${storedUser.name}`,
          });
          return;
        }
      }
      
      if (email === 'staff@bloodbank.com' && password === 'staff123') {
        const storedUser = getUser(email);
        if (storedUser) {
          setUser(storedUser);
          setFirebaseUser({ email } as User);
          toast({
            title: 'Welcome back!',
            description: `Logged in as ${storedUser.name}`,
          });
          return;
        }
      }

      // Try Firebase authentication
      try {
        const result = await loginWithEmail(email, password);
        const storedUser = getUser(result.user.email || '');
        if (!storedUser) {
          // Create user profile if doesn't exist
          const newUser = createUser({
            email: result.user.email || email,
            name: result.user.displayName || email.split('@')[0],
            role: 'seeker',
          });
          setUser(newUser);
        } else {
          setUser(storedUser);
        }
        
        toast({
          title: 'Welcome back!',
          description: 'Successfully logged in',
        });
      } catch (firebaseError: any) {
        // If Firebase fails (demo mode), check local storage
        const storedUser = getUser(email);
        if (storedUser && password === 'demo123') {
          setUser(storedUser);
          setFirebaseUser({ email } as User);
          toast({
            title: 'Welcome back!',
            description: `Logged in as ${storedUser.name}`,
          });
          return;
        }
        throw new Error('Invalid email or password');
      }
    } catch (error: any) {
      toast({
        title: 'Login failed',
        description: error.message || 'Please check your credentials',
        variant: 'destructive',
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, password: string, name: string, role: UserRole = 'seeker') => {
    try {
      setLoading(true);
      
      // Check if user already exists
      const existingUser = getUser(email);
      if (existingUser) {
        throw new Error('User with this email already exists');
      }

      // Try Firebase registration
      try {
        const result = await registerWithEmail(email, password);
        
        // Create user in local storage
        const newUser = createUser({
          email: result.user.email || email,
          name,
          role,
        });
        setUser(newUser);
        
        toast({
          title: 'Account created!',
          description: 'Welcome to RapidBlood',
        });
      } catch (firebaseError: any) {
        // If Firebase fails (demo mode), create local user
        if (firebaseError.code === 'auth/network-request-failed' || 
            firebaseError.code === 'auth/api-key-not-valid') {
          const newUser = createUser({
            email,
            name,
            role,
          });
          setUser(newUser);
          setFirebaseUser({ email } as User);
          
          toast({
            title: 'Account created!',
            description: 'Welcome to RapidBlood (Demo Mode)',
          });
          return;
        }
        throw firebaseError;
      }
    } catch (error: any) {
      let message = 'Registration failed. Please try again.';
      
      if (error.code === 'auth/email-already-in-use') {
        message = 'Email is already registered';
      } else if (error.code === 'auth/weak-password') {
        message = 'Password should be at least 6 characters';
      } else if (error.message) {
        message = error.message;
      }
      
      toast({
        title: 'Registration failed',
        description: message,
        variant: 'destructive',
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await firebaseLogout();
    } catch (error) {
      // Continue with local logout even if Firebase fails
    }
    setFirebaseUser(null);
    setUser(null);
    toast({
      title: 'Logged out',
      description: 'See you next time!',
    });
  };

  return (
    <AuthContext.Provider
      value={{
        firebaseUser,
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
