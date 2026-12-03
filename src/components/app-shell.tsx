import { NavLink, Outlet } from "react-router";
import { FolderKanban, Settings2, SquareTerminal } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { to: "/", label: "概览", icon: FolderKanban, end: true },
  { to: "/settings", label: "设置", icon: Settings2, end: false },
];

export function AppShell() {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <aside className="flex w-60 shrink-0 flex-col border-r border-border bg-sidebar">
        <div className="flex h-14 items-center gap-2 border-b border-border px-4">
          <span className="grid size-7 place-items-center rounded-md bg-primary text-primary-foreground">
            <SquareTerminal size={16} aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold">Desktop Starter</span>
        </div>
        <nav aria-label="主导航" className="flex flex-col gap-1 p-3">
          {navigation.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  "flex h-9 items-center gap-2 rounded-md px-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
                  isActive && "bg-accent font-medium text-accent-foreground",
                )
              }
            >
              <Icon size={16} aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto border-t border-border px-4 py-3 text-xs text-muted-foreground">
          Tauri 2 · React · TypeScript
        </div>
      </aside>
      <main className="min-w-0 flex-1">
        <Outlet />
      </main>
    </div>
  );
}
