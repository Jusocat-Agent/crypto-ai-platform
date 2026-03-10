import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  id: string;
  privyId: string;
  email?: string;
  walletAddress?: string;
  createdAt: Date;
}

export interface UserPreferences {
  language: 'zh' | 'en' | 'id' | 'vi' | 'th';
  theme: 'light' | 'dark';
  riskTolerance: 'conservative' | 'moderate' | 'aggressive';
  notifications: boolean;
}

interface UserState {
  // 用户信息
  user: User | null;
  isAuthenticated: boolean;
  
  // 用户偏好
  preferences: UserPreferences;
  
  // Actions
  setUser: (user: User | null) => void;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      // 初始状态
      user: null,
      isAuthenticated: false,
      preferences: {
        language: 'zh',
        theme: 'light',
        riskTolerance: 'moderate',
        notifications: true,
      },

      // 设置用户
      setUser: (user) =>
        set((state) => ({
          user,
          isAuthenticated: !!user,
        })),

      // 更新偏好
      updatePreferences: (prefs) =>
        set((state) => ({
          preferences: { ...state.preferences, ...prefs },
        })),

      // 登出
      logout: () =>
        set(() => ({
          user: null,
          isAuthenticated: false,
        })),
    }),
    {
      name: 'user-storage',
      partialize: (state) => ({
        preferences: state.preferences,
      }),
    }
  )
);
