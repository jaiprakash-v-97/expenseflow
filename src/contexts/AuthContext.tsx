import React, { createContext, useContext, useState, useEffect } from 'react';
import { AuthState, User } from '../types';
import { getLocalStorageItem, setLocalStorageItem } from '../utils/localStorage';
import { authService } from '../services/auth.service';

interface AuthContextType extends AuthState {
  login: (token: string, user: User) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = 'expenseflow_token';
const USER_KEY = 'expenseflow_user';
const REMEMBERED_EMAIL_KEY = 'expenseflow_remembered_email';
const REMEMBER_ME_FLAG_KEY = 'expenseflow_remember_me';

const OBSOLETE_KEYS = [
  'token',
  'auth_token',
  'user',
  'auth_user',
  'expenseflow_user_profile',
  'demo_user',
  'guest_user',
  'expenseflow_remembered_password',
  'password',
  'credentials',
];

const purgeObsoleteKeys = () => {
  OBSOLETE_KEYS.forEach(key => {
    try {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    } catch (e) {
      console.error(`Failed to remove key: ${key}`, e);
    }
  });
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true
  });

  useEffect(() => {
    const initAuth = async () => {
      const token = getLocalStorageItem<string | null>(TOKEN_KEY, null) ||
                    getLocalStorageItem<string | null>('auth_token', null) ||
                    getLocalStorageItem<string | null>('token', null);
      
      let user = getLocalStorageItem<User | null>(USER_KEY, null) ||
                 getLocalStorageItem<User | null>('auth_user', null) ||
                 getLocalStorageItem<User | null>('user', null);

      purgeObsoleteKeys();

      if (token) {
        setLocalStorageItem(TOKEN_KEY, token);
        if (user) {
          setLocalStorageItem(USER_KEY, user);
        }

        try {
          const profile = await authService.getProfile();
          if (profile) {
            user = profile;
            setLocalStorageItem(USER_KEY, user);
          }
        } catch (e) {
          console.warn('Unable to refresh profile from backend, using cached session:', e);
        }

        if (!user) {
          user = {
            id: 'user_authenticated',
            name: 'Authenticated User',
            email: 'user@expenseflow.com',
            role: 'Member',
            createdAt: new Date().toISOString()
          };
          setLocalStorageItem(USER_KEY, user);
        }

        setAuthState({
          user,
          token,
          isAuthenticated: true,
          isLoading: false
        });
      } else {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        setAuthState({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false
        });
      }
    };

    initAuth();
  }, []);

  const login = (token: string, user: User) => {
    purgeObsoleteKeys();
    setLocalStorageItem(TOKEN_KEY, token);
    setLocalStorageItem(USER_KEY, user);
    setAuthState({ user, token, isAuthenticated: true, isLoading: false });
  };

  const logout = () => {
    purgeObsoleteKeys();
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);

    // If remember me is not enabled, remove remembered email
    const isRemembered = localStorage.getItem(REMEMBER_ME_FLAG_KEY) === 'true';
    if (!isRemembered) {
      localStorage.removeItem(REMEMBERED_EMAIL_KEY);
      localStorage.removeItem(REMEMBER_ME_FLAG_KEY);
    }

    try {
      sessionStorage.clear();
    } catch (e) {
      console.error('Failed to clear sessionStorage on logout:', e);
    }

    setAuthState({ user: null, token: null, isAuthenticated: false, isLoading: false });
    window.location.href = '/login';
  };

  const updateUser = (updates: Partial<User>) => {
    if (authState.user) {
      const updatedUser = { ...authState.user, ...updates };
      setLocalStorageItem(USER_KEY, updatedUser);
      setAuthState(prev => ({ ...prev, user: updatedUser }));
    }
  };

  return (
    <AuthContext.Provider value={{ ...authState, login, logout, updateUser }}>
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
