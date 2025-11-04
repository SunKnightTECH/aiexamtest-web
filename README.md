# 智能问卷质量诊断工具

这是一个基于Vue 3 + TypeScript + Vite的智能问卷质量诊断工具前端项目。该工具帮助市场调研人员在投放问卷前快速发现设计问题，提升问卷质量。

## 功能介绍

- **表单提交页** (`/`): 用户可以输入问卷标题、内容和类型，提交进行质量诊断
- **结果展示页** (`/result`): 展示问卷诊断结果，包括问题概览、质量评分和详细建议

## 推荐的IDE设置

-   [VS Code](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur) + [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin).

## 项目运行

1. 安装依赖:
   ```bash
   pnpm install
   ```

2. 启动开发服务器:
   ```bash
   pnpm run dev
   ```

3. 构建生产版本:
   ```bash
   pnpm run build
   ```

## 技术栈

- Vue 3 + TypeScript + Vite
- ant-design-vue 组件库
- Tailwind CSS 样式框架
- Vue Router 路由管理
