import { LoginButton } from '@/components/Auth/LoginButton';
import { Header } from '@/components/Layout/Header';
import Link from 'next/link';
import { 
  Wallet, 
  RefreshCw, 
  Bot, 
  Newspaper,
  ArrowRight,
  Sparkles 
} from 'lucide-react';

export default function Home() {
  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <section className="relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
            <div className="text-center">
              <div className="flex justify-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
                Crypto AI Platform
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                一站式加密货币助手 - 钱包管理、智能交易、AI问答、实时资讯
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/wallet" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors shadow-lg">
                  开始使用 <ArrowRight className="w-5 h-5" />
                </Link>
                <LoginButton />
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">核心功能</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Wallet, title: '钱包管理', desc: '安全便捷的多链钱包', href: '/wallet', color: 'bg-green-100 text-green-600' },
                { icon: RefreshCw, title: '智能 Swap', desc: '最优价格一键交易', href: '/swap', color: 'bg-blue-100 text-blue-600' },
                { icon: Bot, title: 'AI 助手', desc: '专业市场分析解答', href: '/ai', color: 'bg-purple-100 text-purple-600' },
                { icon: Newspaper, title: '实时资讯', desc: '全球加密新闻聚合', href: '/feeds', color: 'bg-orange-100 text-orange-600' },
              ].map((feature) => (
                <Link key={feature.title} href={feature.href} className="p-6 bg-gray-50 rounded-2xl hover:shadow-lg transition-shadow group">
                  <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
