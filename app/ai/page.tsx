import { AIChat } from '@/components/AI/AIChat';
import { Header } from '@/components/Layout/Header';

// 禁用静态生成（需要运行时环境变量）
export const dynamic = 'force-dynamic';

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
