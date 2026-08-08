import { useState, useEffect } from 'react';
import { User } from '../types';
import { profileService } from '../services/profileService';
import { useAuth } from '../contexts/AuthContext';

export const useProfile = () => {
  const { updateUser: setAuthUser } = useAuth();
  const [profile, setProfile] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await profileService.getProfile();
        setProfile(data);
        setAuthUser(data);
      } catch (error) {
        console.error('Failed to load profile', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadProfile();
  }, [setAuthUser]);

  const updateProfile = async (updates: Partial<User>) => {
    try {
      const updated = await profileService.updateProfile(updates);
      setProfile(updated);
      setAuthUser(updated);
    } catch (error) {
      console.error('Failed to update profile', error);
      throw error;
    }
  };

  return { profile, isLoading, updateProfile };
};
