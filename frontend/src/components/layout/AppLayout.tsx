import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

import { ThemeToggle } from "@/components/ui";
import { UserMenu } from "@/components/layout/UserMenu";
import { Sidebar } from "@/components/layout/Sidebar";
import { LiveClock } from "@/components/layout/LiveClock";
import { WelcomeMessage } from "@/components/layout/WelcomeMessage";

const mobileNavigation = [
  { label: "Dashboard", to: "/app/dashboard" },
  { label: "Career Profile", to: "/app/career" },
  { label: "Resume Portfolio", to: "/app/candidate-resumes" },
  { label: "Uploaded Resumes", to: "/app/resumes" },
  { label: "Job Descriptions", to: "/app/jobs" },
  { label: "Analyses", to: "/app/analyses" },
];

export function AppLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setSidebarCollapsed((current) => !current);
  };

  return (
    <div className="min-h-screen bg-background text-text-primary">
      <Sidebar collapsed={sidebarCollapsed} onToggle={toggleSidebar} />

      <div
        className={[
          "min-h-screen transition-[padding] duration-200",
          sidebarCollapsed ? "lg:pl-16" : "lg:pl-64",
        ].join(" ")}
      >
        <header className="sticky top-0 z-30 border-b border-border/70 bg-surface/90 backdrop-blur-xl">
          <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
            <WelcomeMessage />

            <div className="flex items-center gap-3">
              <LiveClock />
              <ThemeToggle />
              <UserMenu />
            </div>
          </div>

          <nav
            aria-label="Mobile workspace navigation"
            className="flex overflow-x-auto border-t border-border px-4 py-2 lg:hidden"
          >
            <div className="flex min-w-max gap-1">
              {mobileNavigation.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/app/dashboard"}
                  className={({ isActive }) =>
                    [
                      "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-surface-muted text-text-primary"
                        : "text-text-secondary hover:bg-surface-muted hover:text-text-primary",
                    ].join(" ")
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        </header>

        <main className="min-h-[calc(100vh-4rem)]">
          <div className="mx-auto w-full max-w-360 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
