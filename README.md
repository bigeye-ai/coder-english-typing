# 🎓 程序员英语打字练习

一个专为编程学习者设计的**在线英语词汇打字练习平台**，帮助初中生、高中生和大专生通过实战练习掌握编程领域的英文术语。

[![GitHub License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19.2-blue.svg)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.1-blue.svg)](https://tailwindcss.com)

## ✨ 核心特性

### 📚 丰富的词汇库
- **64+ 专业词汇** 精心挑选，涵盖编程学习的核心术语
- **5 大分类**：编程关键词、GitHub 词汇、报错信息、AI 编程、提示词工程
- **中英对照** 上方英文、下方中文释义，学习效率高

### 🎯 实时打字练习
- **即开即用** 无需登录，打开即可开始练习
- **实时反馈** 输入时立即显示正确/错误状态
- **Enter 快捷提交** 支持按 Enter 键或点击按钮提交答案

### 🔊 智能语音朗读
- **Web Speech API** 提供原生英文发音
- **自动播放** 每个单词显示时自动朗读一遍
- **手动重放** 点击播放按钮随时重复听发音

### ⚡ 打字速度测试
- **WPM 计算** 实时显示每分钟字数（Words Per Minute）
- **准确率统计** 显示输入准确度百分比
- **会话统计** 追踪正确/错误次数和平均成绩

### 💾 本地数据保存
- **LocalStorage 存储** 练习数据保存在本地浏览器
- **无需账户** 完全隐私，数据不上传服务器
- **跨会话追踪** 关闭浏览器后数据仍然保留

### 🎨 优雅简约的设计
- **Elegant & Perfect 风格** 清晰排版、舒适配色
- **响应式布局** 完美支持桌面、平板和手机
- **流畅交互** 平滑的动画和过渡效果

## 🚀 快速开始

### 在线体验
直接访问在线版本：[https://coder-english-typing.manus.space](https://coder-english-typing.manus.space)

### 本地开发

#### 前置要求
- Node.js 22.13.0 或更高版本
- pnpm 10.4.1 或更高版本

#### 安装步骤

```bash
# 克隆仓库
git clone https://github.com/bigeye-ai/coder-english-typing.git
cd coder-english-typing

# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 打开浏览器访问
# http://localhost:3000
```

#### 构建生产版本

```bash
# 构建
pnpm build

# 启动生产服务器
pnpm start
```

## 📖 使用指南

### 1. 选择练习分类

在首页选择您要练习的词汇分类：

- **编程关键词** - 学习 JavaScript、Python 等编程语言的基础术语
- **GitHub 词汇** - 掌握版本控制和协作开发的关键术语
- **报错信息** - 理解常见编程错误的英文表达
- **AI 编程** - 学习机器学习和深度学习的专业术语
- **提示词工程** - 掌握 AI 提示词的相关概念

### 2. 开始打字练习

1. 点击分类卡片上的 **"Start Practice"** 按钮
2. 页面显示英文单词和中文释义
3. 点击 **"Play Audio"** 按钮听发音（可选）
4. 在输入框中输入英文单词
5. 按 **Enter** 或点击 **"Submit"** 提交答案

### 3. 查看实时统计

练习过程中，页面顶部显示实时统计数据：

- **Correct** - 答对的单词数
- **Incorrect** - 答错的单词数
- **WPM** - 打字速度（每分钟字数）
- **Accuracy** - 准确率百分比

### 4. 完成练习

完成所有词汇练习后，页面显示总结统计：

- 总的正确/错误数
- 平均打字速度
- 平均准确率
- 可选择 **"Practice Again"** 重新练习或 **"Back to Home"** 返回首页

## 📊 词汇分类详情

### 编程关键词（15 个）
variable、function、loop、condition、array、object、class、method、parameter、return、import、export、async、await、promise

### GitHub 词汇（11 个）
repository、commit、push、pull、branch、merge、fork、pull request、clone、issue、conflict

### 报错信息（8 个）
undefined、null、error、exception、syntax error、reference error、type error、stack overflow

### AI 编程（15 个）
machine learning、neural network、deep learning、model、training、dataset、algorithm、API、framework、tensor、optimization、accuracy、inference、embedding、transformer

### 提示词工程（15 个）
prompt、context、instruction、response、temperature、token、generation、completion、hallucination、bias、fine-tuning、retrieval、augmented、chain of thought、semantic

## 🏗️ 技术栈

### 前端
- **React 19** - 现代 UI 框架
- **Tailwind CSS 4** - 实用优先的 CSS 框架
- **shadcn/ui** - 高质量 UI 组件库
- **Wouter** - 轻量级路由库
- **TypeScript** - 类型安全的 JavaScript

### 开发工具
- **Vite** - 闪电般快速的构建工具
- **Vitest** - 单元测试框架
- **ESLint & Prettier** - 代码质量和格式化

### 特性集成
- **Web Speech API** - 原生语音合成
- **LocalStorage** - 浏览器本地存储
- **Responsive Design** - 响应式设计

## 📁 项目结构

```
coder-english-typing/
├── client/
│   ├── src/
│   │   ├── data/
│   │   │   └── vocabularies.ts          # 词汇库数据
│   │   ├── hooks/
│   │   │   └── useLocalStorage.ts       # 本地存储 Hook
│   │   ├── pages/
│   │   │   ├── Home.tsx                 # 首页
│   │   │   ├── Practice.tsx             # 练习页面
│   │   │   └── NotFound.tsx             # 404 页面
│   │   ├── components/
│   │   │   └── ui/                      # shadcn/ui 组件
│   │   ├── App.tsx                      # 应用主组件
│   │   ├── main.tsx                     # 应用入口
│   │   └── index.css                    # 全局样式
│   ├── public/                          # 静态资源
│   └── index.html                       # HTML 模板
├── server/
│   ├── routers.ts                       # tRPC 路由
│   ├── db.ts                            # 数据库查询
│   └── _core/                           # 框架核心
├── drizzle/
│   └── schema.ts                        # 数据库 Schema
├── package.json                         # 项目配置
├── tsconfig.json                        # TypeScript 配置
├── vite.config.ts                       # Vite 配置
└── README.md                            # 项目文档
```

## 🧪 测试

运行单元测试：

```bash
pnpm test
```

运行类型检查：

```bash
pnpm check
```

## 🎯 学习建议

### 初学者
1. 从 **编程关键词** 开始，掌握基础术语
2. 每天练习 15-20 分钟，循序渐进
3. 重点关注发音，建立英文思维

### 进阶学习者
1. 挑战 **AI 编程** 和 **提示词工程** 分类
2. 追求更高的 WPM 和准确率
3. 结合实际编程项目，应用所学词汇

### 教师/讲师
1. 可在课堂上推荐学生使用本平台
2. 鼓励学生定期练习，提升英文水平
3. 将本项目作为编程教学的补充工具

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

### 如何贡献

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

### 贡献方向

- 🐛 报告 Bug
- ✨ 提出新功能建议
- 📝 改进文档
- 🌍 翻译成其他语言
- 📚 添加更多词汇分类

## 💡 功能建议

### 已规划功能
- [ ] 排行榜系统 - 展示用户最高成绩
- [ ] 难度等级 - 简单/中等/困难三个难度
- [ ] 学习路径 - 个性化学习推荐
- [ ] 社区分享 - 用户心得分享
- [ ] 多语言支持 - 支持英文、日文等

### 欢迎的改进
- 新的词汇分类
- UI/UX 优化
- 性能改进
- 无障碍访问改进

## 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

## 🙏 致谢

感谢所有为这个项目做出贡献的开发者和用户！

特别感谢：
- [React](https://react.dev) - 强大的 UI 框架
- [Tailwind CSS](https://tailwindcss.com) - 优雅的样式方案
- [shadcn/ui](https://ui.shadcn.com) - 高质量的组件库

## 📞 联系方式

- 📧 提交 Issue：[GitHub Issues](https://github.com/bigeye-ai/coder-english-typing/issues)
- 💬 讨论建议：[GitHub Discussions](https://github.com/bigeye-ai/coder-english-typing/discussions)

## 🌟 支持项目

如果这个项目对您有帮助，请给我们一个 ⭐ Star！

---

**开始练习，提升编程英语水平！** 🚀

Made with ❤️ by the Coder English Team
