import React, { createContext } from 'react';
import { User } from '../types';
import { useAuth } from './AuthContext';

export interface UserContextType {
  userProfile: User | null;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  isLoadingProfile: boolean;
}

export const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, updateUser, isLoading } = useAuth();
  
  const updateProfile = async (updates: Partial<User>) => {
    // Mock API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (user) {
      updateUser(updates);
    }
  };

  return (
    <UserContext.Provider value={{ 
      userProfile: user, 
      updateProfile, 
      isLoadingProfile: isLoading 
    }}>
      {children}
    </UserContext.Provider>
  );
};

