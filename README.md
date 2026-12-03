# Tauri React Desktop Template

基于 Tauri 2、Rust、React、TypeScript、Vite、Tailwind CSS 和 shadcn/ui 的桌面应用起点。

## 环境要求

- Node.js 22.23.4，版本约定见 `.node-version`
- npm 10.9.9（随 Node.js 22.23.4 提供）
- Rust stable toolchain，版本通道见 `rust-toolchain.toml`
- Tauri 2 对应平台的系统依赖，参见 Tauri 官方 prerequisites 文档

执行任何 Node.js 或 npm 命令前，先在 PowerShell 中切换到项目指定的 Node 版本：

```powershell
fnm use 22.23.4
npm install
npm run tauri:dev
```

## 可用命令

```powershell
npm run dev          # 运行前端开发服务器
npm run build        # 检查 TypeScript 并构建前端
npm run check        # 执行 TypeScript 检查
npm run tauri:dev    # 运行桌面应用
npm run tauri:build  # 构建桌面安装包
```

## 模板内容

- React Router 页面路由和桌面侧栏布局
- Zustand 客户端共享状态示例
- React Hook Form + Zod 表单校验示例
- shadcn/ui 风格 Button 组件和 Tailwind CSS 主题变量
- shadcn CLI 配置，可通过 `npm exec shadcn -- add <component>` 添加组件
- 内嵌中文微笑体与 UbuntuSansMono Nerd Font 字体资源，首次启动无需在系统安装字体
- 集中的 Tauri command 调用封装，以及一个 Rust command 示例
- 最小 Tauri capability 配置

远程数据请求、复杂数据表格和数据库没有默认加入。需要时再按技术选型文档添加 TanStack Query、TanStack Table 或 SQLite。

## 开始定制前

- 修改 `src-tauri/tauri.conf.json` 中的产品名和唯一应用标识符。
- 添加应用图标并按目标平台检查打包要求。
- 根据应用功能收紧 CSP，并逐项添加所需 Tauri 插件和 capability 权限。
- 安装依赖后提交 `package-lock.json`，以固定实际解析的完整依赖版本。

版本基线与选型说明见 [docs/tech-stack.md](docs/tech-stack.md)。
