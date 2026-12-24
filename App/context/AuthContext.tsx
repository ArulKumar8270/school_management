import React, { createContext, useState, useContext, useEffect } from 'react';
import { router, useSegments } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { AppState } from 'react-native';

interface AuthContextType {
  isAuthenticated: boolean;
  userRole: string | null;
  login: (token: string, role: string, user: any) => Promise<void>;
  logout: () => Promise<void>;
  userDetails: any;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [userDetails, setUserDetails] = useState(null);
  const segments = useSegments();

  // ✅ Move logout above so it's available in effects
  const logout = async () => {
    await SecureStore.deleteItemAsync('userToken');
    await SecureStore.deleteItemAsync('userRole');
    setIsAuthenticated(false);
    setUserRole(null);
    setUserDetails(null);
  };

  const login = async (token: string, role: string, user: any) => {
    await SecureStore.setItemAsync('userToken', token);
    await SecureStore.setItemAsync('userRole', role);
    setIsAuthenticated(true);
    setUserRole(role);
    setUserDetails(user);
  };

  // ✅ Call logout when app goes background/inactive
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (nextAppState === 'background' || nextAppState === 'inactive') {
        logout();
      }
    });

    return () => subscription.remove();
  }, []);

  // Check auth on app start
  useEffect(() => {
    const checkAuthStatus = async () => {
      const token = await SecureStore.getItemAsync('userToken');
      const role = await SecureStore.getItemAsync('userRole');
      if (token && role) {
        setIsAuthenticated(true);
        setUserRole(role);
      } else {
        setIsAuthenticated(false);
        setUserRole(null);
      }
    };
    checkAuthStatus();
  }, []);

  // Handle redirects
  useEffect(() => {
    const inAuthGroup = segments[0] === 'login';

    if (!isAuthenticated && !inAuthGroup) {
      router.replace('/(tabs)');
    } else if (isAuthenticated && inAuthGroup) {
      if (userRole === 'Admin' || userRole === 'SuperAdmin') {
        router.replace('/admin/pages/AdminMenu');
      } else if (userRole === 'Student') {
        router.replace('/student/pages/StudentMenu');
      } else if (userRole === 'Teacher') {
        router.replace('/teacher/pages/TeacherMenu');
      } else if (userRole === 'Parent') {
        router.replace('/parent/pages/ParentMenu');
      } else {
        router.replace('/(tabs)');
      }
    }
  }, [isAuthenticated, userRole, segments]);

  return (
    <AuthContext.Provider value={{ isAuthenticated, userRole, login, logout, userDetails }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
