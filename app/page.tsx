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

// 禁用静态生成
export const dynamic = 'force-dynamic';

export default function Home() {
  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-indigo-50">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
            <div className="text-center">
              {/* Logo & Title */}
              <div className="flex justify-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
                Crypto AI Platform
              </h1>
              
              <p className="text-xl sm:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
                AI驱动的加密货币一站式平台
                <br className="hidden sm:block" />
                钱包 · Swap · AI助手 · 信息流
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/wallet"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-semibold text-lg transition-all hover:shadow-lg hover:shadow-primary-500/25"
                >
                  <Wallet className="w-5 h-5" />
                  开始使用
                  <ArrowRight className="w-5 h-5" />
                </Link>
                
                <Link
                  href="/ai"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 rounded-xl font-semibold text-lg transition-all"
                >
                  <Bot className="w-5 h-5" />
                  AI助手
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 lg:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                一站式加密货币服务
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                专为东南亚新手设计，简洁易用的加密货币交易平台
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Feature 1: Wallet */}
              <div className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Wallet className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">钱包管理</h3>
                <p className="text-gray-600">
                  多链钱包，支持社交登录，安全便捷
                </p>
              </div>

              {/* Feature 2: Swap */}
              <div className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <RefreshCw className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">快速Swap</h3>
                <p className="text-gray-600">
                  跨链交换，实时报价，一键完成交易
                </p>
              </div>

              {/* Feature 3: AI */}
              <div className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Bot className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">AI助手</h3>
                <p className="text-gray-600">
                  24/7智能助手，解答疑问，辅助决策
                </p>
              </div>

              {/* Feature 4: Feeds */}
              <div className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Newspaper className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">信息流</h3>
                <p className="text-gray-600">
                  聚合优质内容，AI翻译，个性化推荐
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary-600 to-indigo-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              准备好开始了吗？
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              只需1分钟，开启您的加密货币之旅
            </p>
            <Link
              href="/wallet"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-gray-100 text-primary-600 rounded-xl font-bold text-lg transition-all shadow-lg"
            >
              立即开始
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 bg-gray-900 text-gray-400">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="mb-4">
                © 2026 Crypto AI Platform. All rights reserved.
              </p>
              <p className="text-sm">
                Built with ❤️ for Southeast Asia
              </p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
