'use client';

import { AIChat } from '@/components/AI/AIChat';
import { Header } from '@/components/Layout/Header';

export default function AIPage() {
  return (
    <>
      <Header />
      <main className="max-w-2xl mx-auto">
        <AIChat />
      </main>
    </>
  );
}
