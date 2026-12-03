import { ArrowUpRight, Code2, Layers3, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/stores/app-store";
import { getRuntimeInfo } from "@/services/tauri";

const features = [
  {
    icon: Code2,
    title: "前端与桌面端分层",
    description: "React 负责界面，Rust command 封装系统能力。",
  },
  {
    icon: Layers3,
    title: "按功能组织代码",
    description: "页面、组件、状态和 Tauri 调用各有清晰位置。",
  },
  {
    icon: ShieldCheck,
    title: "权限显式配置",
    description: "从最小 capability 开始，只开放应用需要的权限。",
  },
];

export function HomePage() {
  const runtimeInfo = useAppStore((state) => state.runtimeInfo);
  const setRuntimeInfo = useAppStore((state) => state.setRuntimeInfo);

  async function readRuntimeInfo() {
    setRuntimeInfo(await getRuntimeInfo());
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-8 py-10">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="text-sm font-medium text-primary">桌面应用起点</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-normal">项目概览</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            一个用于继续开发的 Tauri、React 与 TypeScript 基础结构。
          </p>
        </div>
        <Button onClick={readRuntimeInfo}>
          <ArrowUpRight size={16} aria-hidden="true" />
          调用 Rust command
        </Button>
      </header>

      {runtimeInfo && (
        <p role="status" className="rounded-md border border-border bg-muted px-4 py-3 text-sm">
          {runtimeInfo}
        </p>
      )}

      <section aria-labelledby="structure-heading">
        <h2 id="structure-heading" className="text-base font-semibold">模板结构</h2>
        <div className="mt-4 divide-y divide-border border-y border-border">
          {features.map(({ icon: Icon, title, description }) => (
            <article key={title} className="flex items-start gap-4 py-4">
              <span className="grid size-9 shrink-0 place-items-center rounded-md border border-border bg-card text-primary">
                <Icon size={17} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-medium">{title}</h3>
                <p className="mt-1 text-sm leading-5 text-muted-foreground">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
