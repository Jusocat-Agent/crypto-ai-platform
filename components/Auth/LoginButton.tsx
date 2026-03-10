'use client';

import { usePrivy } from '@privy-io/react-auth';
import { useEffect } from 'react';
import { useUserStore } from '@/store/userStore';
import { Wallet, LogOut, User, Loader2 } from 'lucide-react';

export function LoginButton() {
  const { 
    ready, 
    authenticated, 
    user, 
    login, 
    logout 
  } = usePrivy();
  
  const { setUser } = useUserStore();

  // 同步 Privy 用户到 Zustand store
  useEffect(() => {
    if (authenticated && user) {
      setUser({
        id: user.id,
        privyId: user.id,
        email: user.email?.address,
        walletAddress: user.wallet?.address,
        createdAt: new Date(),
      });
    } else if (!authenticated) {
      setUser(null);
    }
  }, [authenticated, user, setUser]);

  // Privy 还在初始化
  if (!ready) {
    return (
      <button 
        disabled
        className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-400 rounded-lg cursor-not-allowed"
      >
        <Loader2 className="w-4 h-4 animate-spin" />
        加载中...
      </button>
    );
  }

  // 已登录状态
  if (authenticated && user) {
    return (
      <div className="flex items-center gap-3">
        {/* 用户信息 */}
        <div className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg">
          <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-primary-600" />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-gray-900">
              {user.email?.address || 'User'}
            </p>
            <p className="text-xs text-gray-500">
              {user.wallet?.address.slice(0, 6)}...{user.wallet?.address.slice(-4)}
            </p>
          </div>
        </div>

        {/* 退出按钮 */}
        <button
          onClick={logout}
          className="flex items-center gap-2 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">退出</span>
        </button>
      </div>
    );
  }

  // 未登录状态
  return (
    <button
      onClick={login}
      className="flex items-center gap-2 px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors shadow-sm hover:shadow-md"
    >
      <Wallet className="w-4 h-4" />
      连接钱包
    </button>
  );
}
