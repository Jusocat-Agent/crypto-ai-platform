# 如何获取 Supabase 数据库密码

## 🔑 3种方法获取/重置密码

---

## 方法1：重置数据库密码（推荐，最快）

### 步骤：

#### 1. 进入 Supabase Dashboard
```
https://supabase.com/dashboard
```

#### 2. 选择你的项目
```
点击项目名称（例如：crypto-ai-platform）
```

#### 3. 进入数据库设置
```
左侧菜单 → Project Settings（齿轮图标）→ Database
```

#### 4. 找到数据库密码区域
```
滚动到 "Database Password" 部分
```

#### 5. 重置密码
```
点击 "Reset Database Password" 按钮
```

#### 6. 设置新密码
```
输入新密码（建议使用密码管理器生成）
例如: CryptoAI2026!Strong

⚠️ 重要：保存好这个密码！
```

#### 7. 使用新密码更新连接字符串
```bash
# 格式
postgresql://postgres:你的新密码@db.veidaiqmqohqzjxigvag.supabase.co:5432/postgres

# 示例（如果密码是: CryptoAI2026!Strong）
postgresql://postgres:CryptoAI2026!Strong@db.veidaiqmqohqzjxigvag.supabase.co:5432/postgres
```

---

## 方法2：直接复制完整的连接字符串（更简单）

### 步骤：

#### 1. 进入数据库设置
```
Dashboard → Project Settings → Database
```

#### 2. 找到 "Connection string" 区域
```
滚动到 "Connection string" 部分
```

#### 3. 选择 "URI" 格式
```
点击 "URI" 标签
```

#### 4. 显示密码
```
点击输入框右侧的 "眼睛" 图标（Show password）
```

#### 5. 复制完整字符串
```
复制整个连接字符串
应该类似：
postgresql://postgres:你的密码@db.veidaiqmqohqzjxigvag.supabase.co:5432/postgres
```

#### 6. 粘贴到 .env.local
```bash
DATABASE_URL=刚才复制的内容
```

---

## 方法3：创建新的数据库项目（如果前两种都不行）

### 步骤：

#### 1. 创建新项目
```
Dashboard → New Project
```

#### 2. 填写信息
```
Name: crypto-ai-platform
Database Password: 输入你想要的密码（记住它！）
Region: Northeast Asia (Tokyo) 或 Southeast Asia (Singapore)
```

#### 3. 等待项目创建（约2分钟）

#### 4. 获取连接信息
```
Settings → Database → Connection string
```

---

## 🎯 我建议你用方法1（重置密码）

### 为什么？
- ✅ 最快（2分钟完成）
- ✅ 可以设置一个你记得的密码
- ✅ 不需要重新配置项目

---

## 📝 操作清单

### ✅ 步骤1：重置密码
```
1. Dashboard → Project Settings → Database
2. 找到 "Database Password"
3. 点击 "Reset Database Password"
4. 输入新密码（例如: MyCryptoApp2026!）
5. 点击确认
```

### ✅ 步骤2：更新 .env.local
```bash
# 编辑文件
open /Users/sc/crypto-ai-platform/.env.local

# 替换这一行
DATABASE_URL=postgresql://postgres:你的新密码@db.veidaiqmqohqzjxigvag.supabase.co:5432/postgres
```

### ✅ 步骤3：保存文件

---

## 💡 密码建议

### ✅ 好的密码示例：
```
CryptoAI2026!Strong
MySecretDB123!
Project@2026#Secure
```

### ❌ 避免使用：
```
password
123456
admin
```

---

## 🚨 如果还是找不到

### 请告诉我：
```
1. 你在 Supabase Dashboard 的哪个页面？
2. 你看到了什么选项？
3. 截图发给我（隐藏敏感信息）
```

### 我会：
```
1. 提供更详细的指导
2. 或者帮你用其他方法配置
```

---

## ⏱️ 预计时间

```
重置密码: 2分钟
更新配置: 1分钟
总计: 3分钟
```

---

**现在试试方法1，告诉我结果！** 🚀
