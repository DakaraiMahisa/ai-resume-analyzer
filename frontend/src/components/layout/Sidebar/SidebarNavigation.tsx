import {
  BriefcaseBusiness,
  ChartNoAxesCombined,
  FileText,
  Files,
  LayoutDashboard,
  UserRound,
} from "lucide-react";

import { SidebarNavItem } from "./SidebarNavItem";

type SidebarNavigationProps = {
  collapsed: boolean;
};

const navigationGroups = [
  {
    label: "Overview",
    items: [
      {
        label: "Dashboard",
        to: "/app/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "Career",
    items: [
      {
        label: "Career Profile",
        to: "/app/career",
        icon: UserRound,
      },
      {
        label: "Resume Portfolio",
        to: "/app/candidate-resumes",
        icon: Files,
      },
      {
        label: "Uploaded Resumes",
        to: "/app/resumes",
        icon: FileText,
      },
    ],
  },
  {
    label: "Opportunities",
    items: [
      {
        label: "Job Descriptions",
        to: "/app/jobs",
        icon: BriefcaseBusiness,
      },
      {
        label: "Analyses",
        to: "/app/analyses",
        icon: ChartNoAxesCombined,
      },
    ],
  },
];

export function SidebarNavigation({ collapsed }: SidebarNavigationProps) {
  return (
    <nav aria-label="Workspace navigation" className="space-y-7">
      {navigationGroups.map((group) => (
        <div key={group.label} className="space-y-1.5">
          {!collapsed && (
            <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-text-tertiary/80">
              {group.label}
            </p>
          )}

          {group.items.map((item) => (
            <SidebarNavItem
              key={item.to}
              label={item.label}
              to={item.to}
              icon={item.icon}
              collapsed={collapsed}
            />
          ))}
        </div>
      ))}
    </nav>
  );
}
