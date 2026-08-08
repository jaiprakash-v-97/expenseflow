import { User } from '../types';

export const profileService = {
  getProfile: async (): Promise<User> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: 'u1',
          email: 'user@example.com',
          name: 'Jane Doe',
          role: 'admin',
          avatar: 'https://ui-avatars.com/api/?name=Jane+Doe',
          createdAt: new Date().toISOString()
        });
      }, 300);
    });
  },

  updateProfile: async (updates: Partial<User>): Promise<User> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: 'u1',
          email: 'user@example.com',
          name: updates.name || 'Jane Doe',
          role: updates.role || 'admin',
          avatar: updates.avatar || 'https://ui-avatars.com/api/?name=Jane+Doe',
          createdAt: new Date().toISOString(),
          ...updates
        });
      }, 300);
    });
  }
};
