'use client';

import { PrivyProvider as PrivyAuthProvider } from '@privy-io/react-auth';
import { ReactNode } from 'react';

interface PrivyProviderProps {
  children: ReactNode;
}

export function PrivyProvider({ children }: PrivyProviderProps) {
  // 使用环境变量或默认值
  const appId = process.env.NEXT_PUBLIC_PRIVY_APP_ID || 'cmmkd1d5r006l0cl77mucompz';

  return (
    <PrivyAuthProvider
      appId={appId}
      config={{
        loginMethods: ['wallet', 'email', 'google', 'apple'],
        appearance: {
          theme: 'light',
          accentColor: '#6366F1',
        },
        embeddedWallets: {
          createOnLogin: 'users-without-wallets',
        },
      }}
    >
      {children}
    </PrivyAuthProvider>
  );
}
