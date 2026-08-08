import { User } from '../types';

const TOKEN_KEY = 'expenseflow_token';
const USER_KEY = 'expenseflow_user';

export const tokenUtils = {
  getToken: (): string | null => {
    return localStorage.getItem(TOKEN_KEY);
  },

  setToken: (token: string): void => {
    localStorage.setItem(TOKEN_KEY, token);
  },

  removeToken: (): void => {
    localStorage.removeItem(TOKEN_KEY);
  },

  getUser: (): User | null => {
    const userStr = localStorage.getItem(USER_KEY);
    if (!userStr) return null;
    try {
      return JSON.parse(userStr) as User;
    } catch (e) {
      return null;
    }
  },

  setUser: (user: User): void => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  removeUser: (): void => {
    localStorage.removeItem(USER_KEY);
  },

  clearAuth: (): void => {
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      localStorage.removeItem('token');
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      localStorage.removeItem('auth_user');
      localStorage.removeItem('expenseflow_user_profile');
      localStorage.removeItem('demo_user');
      localStorage.removeItem('guest_user');
      
      // Passwords MUST NEVER be stored anywhere
      localStorage.removeItem('expenseflow_remembered_password');
      localStorage.removeItem('password');
      
      // If remember me is unchecked, remove stored email
      if (localStorage.getItem('expenseflow_remember_me') !== 'true') {
        localStorage.removeItem('expenseflow_remembered_email');
        localStorage.removeItem('expenseflow_remember_me');
      }

      sessionStorage.clear();
    } catch (e) {
      console.error('Error clearing auth tokens from storage:', e);
    }
  }
};
