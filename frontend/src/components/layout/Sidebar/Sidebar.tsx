import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

import { RoleNexaLogo } from "@/components/common";

import { SidebarNavigation } from "./SidebarNavigation";

type SidebarProps = {
  collapsed: boolean;
  onToggle: () => void;
};

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <aside
      className={[
        "fixed inset-y-0 left-0 z-40 hidden flex-col lg:flex",
        "border-r border-border/80 bg-sidebar-background",
        "transition-[width] duration-200 ease-in-out",
        collapsed ? "w-16" : "w-64",
      ].join(" ")}
    >
      <div
        className={[
          "flex h-17 shrink-0 items-center border-b border-border/70",
          collapsed ? "justify-center px-2" : "justify-between px-4",
        ].join(" ")}
      >
        <RoleNexaLogo
          to="/app/dashboard"
          showWordmark={!collapsed}
          className={collapsed ? "" : "gap-2"}
        />

        <button
          type="button"
          onClick={onToggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-text-tertiary transition-colors duration-150 hover:bg-surface-muted hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {collapsed ? (
            <PanelLeftOpen size={17} strokeWidth={1.8} />
          ) : (
            <PanelLeftClose size={17} strokeWidth={1.8} />
          )}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2.5 py-7">
        <SidebarNavigation collapsed={collapsed} />
      </div>
    </aside>
  );
}
