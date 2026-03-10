'use client';

import { PrivyProvider as PrivyAuthProvider } from '@privy-io/react-auth';
import { ReactNode } from 'react';

interface PrivyProviderProps {
  children: ReactNode;
}

export function PrivyProvider({ children }: PrivyProviderProps) {
  return (
    <PrivyAuthProvider
      appId={process.env.NEXT_PUBLIC_PRIVY_APP_ID || ''}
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
