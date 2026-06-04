import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@/types';

interface AuthStore {
  user: User | null;
  isLoggedIn: boolean;
  login: (name: string, email: string) => void;
  loginAsGuest: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isLoggedIn: false,

      login: (name: string, email: string) => {
        set({
          user: { name, email, isGuest: false },
          isLoggedIn: true,
        });
      },

      loginAsGuest: () => {
        set({
          user: { name: 'Guest', email: '', isGuest: true },
          isLoggedIn: true,
        });
      },

      logout: () => {
        set({ user: null, isLoggedIn: false });
      },
    }),
    {
      name: 'techzone-auth',
    }
  )
);