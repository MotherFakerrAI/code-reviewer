# 👨‍💻 代码审查助手

基于 CopilotKit + Groq 的 AI 代码审查工具，自动分析代码并生成可视化报告。

## 技术栈

- **框架**: Next.js 14 + TypeScript
- **UI**: Tailwind CSS
- **AI Agent**: CopilotKit
- **LLM**: Groq (免费高速)
- **代码高亮**: react-syntax-highlighter

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置 API Keys

```bash
cp .env.local.example .env.local
```

编辑 `.env.local`：
```env
# CopilotKit (必需)
NEXT_PUBLIC_COPILOTKIT_API_KEY=your_copilotkit_api_key

# Groq (免费 LLM，必需)
GROQ_API_KEY=your_groq_api_key
```

**获取 API Keys:**
- CopilotKit: https://cloud.copilotkit.ai
- Groq: https://console.groq.com (免费)

### 3. 运行开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

## 功能特性

- ✅ 支持多种编程语言 (TypeScript/JavaScript/Python/Java/Go)
- ✅ 代码问题检测 (Error/Warning/Info)
- ✅ 可视化审查报告
- ✅ 改进建议 + 代码示例
- ✅ 整体评分系统
- 🔄 交互式修改确认 - TODO
- 🔄 一键应用修复 - TODO

## 项目结构

```
code-reviewer/
├── app/
│   └── page.tsx              # CopilotKit Provider
├── components/
│   └── CodeReviewer.tsx      # 代码审查组件
├── .env.local.example        # 环境变量模板
└── README.md
```

## 免费 LLM 方案对比

| 方案 | 免费额度 | 速度 | 推荐度 |
|------|---------|------|--------|
| **Groq** | 免费层 | ⚡️ 极快 | ⭐⭐⭐⭐⭐ |
| Gemini | 免费层 | 快 | ⭐⭐⭐⭐ |
| Ollama | 完全免费 | 本地 | ⭐⭐⭐ |

**推荐 Groq** - 速度最快 + 免费额度够用 + 云端 API

## 下一步开发计划

1. **集成 Groq Backend** - 连接真实的 LLM 进行代码分析
2. **交互式修改** - Human-in-the-Loop 确认修复
3. **一键应用修复** - 自动应用建议的修改
4. **GitHub 集成** - 直接审查 PR 代码

## 相关资源

- [CopilotKit 文档](https://docs.copilotkit.ai)
- [Groq 文档](https://console.groq.com/docs)
- [Next.js 文档](https://nextjs.org/docs)

---

Made with ❤️ by MotherFaker Studio
