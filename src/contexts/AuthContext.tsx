'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// Types
interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
}

// Create context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo accounts for testing
const DEMO_ACCOUNTS = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123',
  },
  {
    id: '3',
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
  },
];

// JWT Simulation - Generate a simple token (in production, use proper JWT)
const generateToken = (user: User): string => {
  const payload = {
    id: user.id,
    email: user.email,
    exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
  };
  return btoa(JSON.stringify(payload));
};

// Verify token (simple simulation)
const verifyToken = (token: string): User | null => {
  try {
    const payload = JSON.parse(atob(token));
    if (payload.exp > Date.now()) {
      return {
        id: payload.id,
        email: payload.email,
        name: payload.name || 'User',
      };
    }
    return null;
  } catch {
    return null;
  }
};

// Provider component
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Check for existing token on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('auth_token');
    if (storedToken) {
      const verifiedUser = verifyToken(storedToken);
      if (verifiedUser) {
        setUser(verifiedUser);
        setToken(storedToken);
      } else {
        // Token expired or invalid
        localStorage.removeItem('auth_token');
      }
    }
    setIsLoading(false);
  }, []);

  // Login function
  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Find demo account
      const account = DEMO_ACCOUNTS.find(acc => acc.email === email && acc.password === password);
      
      if (!account) {
        return { success: false, error: 'Invalid email or password' };
      }

      const userObj: User = {
        id: account.id,
        name: account.name,
        email: account.email,
      };

      const token = generateToken(userObj);
      
      setUser(userObj);
      setToken(token);
      localStorage.setItem('auth_token', token);

      return { success: true };
    } catch (error) {
      return { success: false, error: 'Login failed. Please try again.' };
    }
  };

  // Register function
  const register = async (name: string, email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Check if email already exists in demo accounts
      const existingAccount = DEMO_ACCOUNTS.find(acc => acc.email === email);
      if (existingAccount) {
        return { success: false, error: 'Email already exists' };
      }

      // Create new user (in production, this would be sent to backend)
      const newUser: User = {
        id: Date.now().toString(),
        name,
        email,
      };

      const token = generateToken(newUser);
      
      setUser(newUser);
      setToken(token);
      localStorage.setItem('auth_token', token);

      return { success: true };
    } catch (error) {
      return { success: false, error: 'Registration failed. Please try again.' };
    }
  };

  // Logout function
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('auth_token');
    router.push('/auth/login');
  };

  const value: AuthContextType = {
    user,
    token,
    isLoading,
    login,
    register,
    logout,
    isAuthenticated: !!user && !!token,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Hook to use auth context
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
