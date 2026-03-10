'use client';

import { PrivyProvider as PrivyAuthProvider } from '@privy-io/react-auth';
import { ReactNode } from 'react';

interface PrivyProviderProps {
  children: ReactNode;
}

export function PrivyProvider({ children }: PrivyProviderProps) {
  const appId = process.env.NEXT_PUBLIC_PRIVY_APP_ID;
  
  // 如果没有配置 App ID，跳过 Privy（用于构建时）
  if (!appId) {
    console.warn('Privy App ID not configured');
    return <>{children}</>;
  }

  return (
    <PrivyAuthProvider
      appId={appId}
      config={{
        // 登录方式配置
        loginMethods: ['wallet', 'email', 'google', 'apple'],
        
        // 外观配置
        appearance: {
          theme: 'light',
          accentColor: '#6366F1',
          showWalletLoginFirst: false,
          logo: '/logo.png',
        },
        
        // 嵌入式钱包配置
        embeddedWallets: {
          createOnLogin: 'users-without-wallets',
        },
      }}
    >
      {children}
    </PrivyAuthProvider>
  );
}
