# Crypto AI Platform 🚀

> AI驱动的加密货币一站式平台 - 钱包 + Swap + AI助手 + 信息流

## 🎯 项目概述

这是一个面向东南亚加密货币新手的Web PWA应用，集成：
- **钱包管理**（Privy）
- **Swap交易**（Relay）
- **AI助手**（Gemini）
- **信息流**（RSS + AI翻译）
- **合约Perps**（Hyperliquid，P2）

## 🛠️ 技术栈

### 前端
- **框架**: Next.js 16 (App Router)
- **语言**: TypeScript 5.9
- **样式**: Tailwind CSS 4
- **状态**: Zustand 5
- **数据**: @tanstack/react-query 5
- **钱包**: @privy-io/react-auth 2
- **PWA**: next-pwa 5

### 后端
- **数据库**: Supabase (PostgreSQL) + MongoDB Atlas
- **缓存**: Upstash Redis
- **AI**: Google Gemini API

### 部署
- **前端**: Vercel (免费)
- **CDN**: Cloudflare (免费)
- **监控**: Sentry (免费)

## 📦 安装

```bash
# 安装依赖
pnpm install

# 复制环境变量
cp .env.example .env.local

# 编辑 .env.local，填入你的API Key
```

## 🔑 环境变量

### 必需的API Key（免费获取）

1. **Privy** - 钱包服务
   - 访问：https://privy.io
   - 获取：`NEXT_PUBLIC_PRIVY_APP_ID` 和 `PRIVY_APP_SECRET`

2. **Supabase** - 数据库
   - 访问：https://supabase.com
   - 获取：`NEXT_PUBLIC_SUPABASE_URL` 和 `DATABASE_URL`

3. **Gemini** - AI服务
   - 访问：https://makersuite.google.com/
   - 获取：`GEMINI_API_KEY`

4. **MongoDB Atlas** - NoSQL数据库
   - 访问：https://www.mongodb.com/cloud/atlas
   - 获取：`MONGODB_URI`

5. **Upstash** - Redis缓存
   - 访问：https://upstash.com
   - 获取：`REDIS_URL` 和 `REDIS_TOKEN`

## 🚀 开发

```bash
# 启动开发服务器
pnpm dev

# 访问
http://localhost:3000
```

## 🏗️ 构建

```bash
# 类型检查
pnpm type-check

# 构建
pnpm build

# 启动生产服务器
pnpm start
```

## 📂 项目结构

```
crypto-ai-platform/
├── app/                    # Next.js 14 App Router
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 首页
│   ├── wallet/            # 钱包页面
│   ├── swap/              # Swap页面
│   ├── bridge/            # Bridge页面
│   ├── perps/             # Perps页面
│   ├── feeds/             # 信息流页面
│   └── api/               # API Routes
├── components/            # UI组件
│   ├── common/            # 通用组件
│   ├── wallet/            # 钱包相关
│   ├── trade/             # 交易相关
│   ├── ai/                # AI助手相关
│   └── feeds/             # 信息流相关
├── lib/                   # 工具库
│   ├── api/               # API客户端
│   ├── auth/              # 认证相关
│   ├── db/                # 数据库相关
│   └── utils/             # 工具函数
├── store/                 # 状态管理
│   ├── userStore.ts       # 用户状态
│   ├── walletStore.ts     # 钱包状态
│   └── settingsStore.ts   # 设置状态
├── types/                 # TypeScript类型
└── public/                # 静态资源
    ├── icons/             # 图标
    └── images/            # 图片
```

## 🎨 设计系统

### 颜色
- **主色**: Indigo (#6366F1) - 科技感 + 信任感
- **成功**: Green (#10B981) - 盈利
- **危险**: Red (#EF4444) - 亏损
- **背景**: Light Gray (#F9FAFB)

### 断点
- **xs**: 320px (小屏手机)
- **sm**: 640px (大屏手机)
- **md**: 768px (平板)
- **lg**: 1024px (桌面)
- **xl**: 1280px (大屏)

## 📱 PWA特性

- ✅ 添加到主屏幕
- ✅ 离线缓存
- ✅ 推送通知（Android Chrome）
- ✅ 后台同步

## 🔒 安全

- ✅ 私钥本地存储（不离开用户设备）
- ✅ HTTPS全站加密
- ✅ 环境变量隔离
- ✅ XSS/CSRF防护

## 📊 性能

- ✅ Lighthouse分数 >80
- ✅ 首屏加载 <3秒
- ✅ 图片懒加载
- ✅ 代码分割

## 🧪 测试

```bash
# 运行单元测试
pnpm test

# 运行E2E测试
pnpm test:e2e
```

## 📝 开发规范

### Git提交规范
- `feat`: 新功能
- `fix`: Bug修复
- `refactor`: 重构
- `docs`: 文档更新
- `test`: 测试相关
- `chore`: 构建/工具相关

### 代码规范
- 使用 ESLint + Prettier
- TypeScript严格模式
- 组件命名：PascalCase
- 函数命名：camelCase
- 文件命名：kebab-case

## 📞 联系方式

- **项目文档**: `/docs`
- **问题反馈**: GitHub Issues
- **开发日志**: `/docs/dev-log.md`

## 📄 License

MIT-0

---

**版本**: 0.1.0  
**最后更新**: 2026-03-10  
**开发者**: AI + Human Collaboration 🤝
