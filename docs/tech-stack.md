# Tauri 桌面应用模板技术选型

## 目标

为 Windows、macOS 和 Linux 桌面应用提供一套基于 Tauri、React 和 TypeScript 的可扩展起点。模板优先保持简单，并为常见的状态管理、表单、本地存储和页面导航预留清晰的扩展方式。

## 默认技术栈

| 层次 | 技术 | 建议版本基线 | 用途 |
| --- | --- | --- | --- |
| 桌面应用外壳 | Tauri | 2.13.x | 创建桌面应用、连接前端与系统能力 |
| 桌面端后端 | Rust | stable toolchain | 文件系统、系统 API、较重的本地逻辑和 Tauri 命令 |
| 前端构建 | Vite | 7.3.x | 本地开发服务器和前端打包 |
| 界面 | React + TypeScript | React 19.3.x；TypeScript 5.9.x | 构建类型安全、可组合的用户界面 |
| 样式 | Tailwind CSS | 4.3.x | 编写和调整界面样式 |
| UI 组件 | shadcn/ui | CLI 4.23.x；组件源码随项目维护 | 提供可复制、可定制的 React 组件 |
| 图标 | lucide-react | 0.468.x | 提供统一的图标组件 |

界面字体使用随应用打包的 **Smiley Sans** 和 **UbuntuSansMono Nerd Font**：英文字母、数字和符号优先使用 UbuntuSansMono Nerd Font，缺少的中文字符回退到 Smiley Sans。字体文件和对应许可说明位于 `src/assets/fonts/`。

Tauri 不要求前端必须使用 React。这里选择 React，是为了与 shadcn/ui 的组件生态配合；Rust 主要负责桌面后端和系统集成，不需要把整个界面改用 Rust 编写。

## 建议依赖

### 模板默认包含

- **Zustand 5.1.x**：用于跨组件或跨页面共享的客户端状态，例如当前工作区、侧栏状态和用户偏好。局部状态继续使用 React 的 `useState` 等 API。
- **React Hook Form 7.92.x**：用于管理有多个字段、提交和错误状态的表单。
- **Zod 4.6.x**：定义和校验表单数据结构，并为 TypeScript 提供类型推导。
- **@hookform/resolvers 5.9.x**：连接 React Hook Form 与 Zod。
- **React Router 7.18.x**：用于有多个页面、嵌套路由或路由级导航的应用。

### 按需求引入

- **TanStack Query 5.x**：应用需要调用远程 API，并处理缓存、刷新、重试或请求状态时引入。它管理服务端数据，不替代 Zustand。
- **TanStack Table 8.x**：需要复杂表格能力，例如排序、筛选、分页或列配置时引入。
- **Tauri Store 插件 2.x**：保存少量持久化设置，例如主题、最近打开的目录和窗口偏好。
- **SQLite 插件或 Rust 数据层**：需要结构化本地数据、查询或事务时引入；插件版本按 Tauri 2 兼容版本选择，不要用设置存储插件代替数据库。
- **Sonner 2.x**：需要统一的操作成功、失败等 Toast 通知时引入。

版本号说明：模板中的前端依赖已安装并验证兼容，具体补丁版本以项目根目录的 `package-lock.json` 为准；Rust 使用 stable 通道，记录于 `rust-toolchain.toml`。所列版本不是“最新版本”承诺；更新时应检查各项目的官方安装说明和 peer dependency 要求，并提交锁文件固定解析后的完整版本。模板使用 Node.js 22.23.4 和 npm 10.9.9。

shadcn/ui 的 CLI 用于添加组件；添加后的组件源码属于项目本身，后续由项目维护。Radix UI 等底层依赖的具体版本由添加组件时的 CLI 和包管理器解析，应通过锁文件固定。

React Router 可以先不安装。如果应用只有一个窗口和少量视图，先用组件状态切换即可；当页面和导航关系变复杂时再添加路由。

## 状态划分

模板应区分三类状态，避免所有数据都放进全局状态：

1. **组件状态**：仅影响当前组件的展开、输入和弹窗状态，使用 React state。
2. **客户端共享状态**：跨页面共享的工作区、布局和用户偏好，使用 Zustand。
3. **服务端状态**：来自远程 API 的数据及其缓存，使用 TanStack Query（仅在有远程数据需求时）。

持久化状态应明确保存边界。短小的偏好设置可以用 Tauri Store；业务记录和关系数据应使用数据库。

## Tauri 前后端边界

- React 前端负责界面、交互、表单和视图状态。
- Rust 后端负责需要操作系统权限或更适合在本地执行的能力。
- 前端通过 Tauri command 调用 Rust 命令；命令应围绕明确的业务操作设计，并使用稳定、可序列化的数据结构。
- Tauri 插件和 capability 权限只开放应用实际需要的能力。
- 将前端对 Tauri API 的调用集中到独立模块，避免在界面组件中散落底层调用。

## 推荐目录结构

```text
src/
  app/
    App.tsx
    router.tsx
  components/
    ui/                 # shadcn/ui 组件
  features/
    settings/
    workspace/
  hooks/
  lib/
    utils.ts
  services/
    tauri.ts            # 前端调用 Tauri command 的封装
  stores/
  types/
src-tauri/
  src/
    commands/
    lib.rs
    main.rs
```

按功能组织页面和业务逻辑。只有在应用实际需要时，再增加 `routes/`、`db/` 或 `api/` 等目录。

## 表单约定

- 简单输入可以使用原生 React state，不必每个表单都使用 React Hook Form。
- 多字段表单使用 React Hook Form 管理字段和提交状态。
- 用 Zod 定义校验规则，并复用推导出的 TypeScript 类型。
- 在 UI 层展示字段级错误和提交错误；不要只依赖浏览器控制台输出。

## 模板依赖边界

模板的核心应包含 Tauri、Vite、React、TypeScript、Tailwind CSS、shadcn/ui 和图标组件。Zustand、React Hook Form、Zod 与 React Router 作为常用基础依赖；远程数据、复杂表格和数据库保持按需启用。
