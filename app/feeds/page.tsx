import { FeedsList } from '@/components/Feeds/FeedsList';
import { Header } from '@/components/Layout/Header';

// 禁用静态生成
export const dynamic = 'force-dynamic';

export default function FeedsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
        <div className="px-4 pt-6">
          <FeedsList />
        </div>
      </main>
    </>
  );
}
