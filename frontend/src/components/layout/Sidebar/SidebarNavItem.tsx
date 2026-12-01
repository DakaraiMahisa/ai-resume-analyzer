import { NavLink } from "react-router-dom";
import type { LucideIcon } from "lucide-react";

type SidebarNavItemProps = {
  label: string;
  to: string;
  icon: LucideIcon;
  collapsed: boolean;
};

export function SidebarNavItem({
  label,
  to,
  icon: Icon,
  collapsed,
}: SidebarNavItemProps) {
  return (
    <NavLink
      to={to}
      end={to === "/app/dashboard"}
      title={collapsed ? label : undefined}
      aria-label={collapsed ? label : undefined}
      className={({ isActive }) =>
        [
          "group relative flex h-10 items-center gap-3 rounded-lg px-3 text-[13px] font-medium transition-all duration-150",
          collapsed && "justify-center px-0",
          isActive
            ? "bg-sidebar-hover text-text-primary"
            : "text-text-secondary hover:bg-sidebar-hover hover:text-text-primary",
        ]
          .filter(Boolean)
          .join(" ")
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span className="absolute inset-y-2 left-0 w-0.75 rounded-full bg-primary" />
          )}

          <Icon
            size={18}
            strokeWidth={isActive ? 2.2 : 1.8}
            className={[
              "shrink-0 transition-colors duration-150",
              isActive
                ? "text-primary"
                : "text-text-tertiary group-hover:text-text-secondary",
            ].join(" ")}
            aria-hidden="true"
          />

          {!collapsed && <span className="truncate">{label}</span>}
        </>
      )}
    </NavLink>
  );
}
