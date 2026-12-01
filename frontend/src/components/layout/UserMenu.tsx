import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, LogOut } from "lucide-react";

import { useLogout } from "@/modules/auth";
import { useCurrentUser } from "@/modules/user";

export function UserMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();

  const logoutMutation = useLogout();
  const { data: currentUser, isLoading } = useCurrentUser();

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleLogout = () => {
    setIsOpen(false);

    logoutMutation.mutate(undefined, {
      onSettled: () => {
        navigate("/login", { replace: true });
      },
    });
  };

  const initials = currentUser
    ? `${currentUser.firstName.charAt(0)}${currentUser.lastName.charAt(0)}`
    : "";

  const displayName = currentUser
    ? `${currentUser.firstName} ${currentUser.lastName}`
    : "Account";

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-controls="user-menu"
        aria-label="Open account menu"
        className={[
          "flex items-center gap-2.5 rounded-xl p-1.5",
          "transition-colors duration-150",
          "hover:bg-surface-subtle",
          "focus-visible:outline-none",
          "focus-visible:ring-2 focus-visible:ring-ring/30",
        ].join(" ")}
      >
        <span
          aria-hidden="true"
          className={[
            "flex h-9 w-9 shrink-0 items-center justify-center",
            "rounded-full border border-brand/15",
            "bg-brand-tint text-sm font-semibold text-brand",
          ].join(" ")}
        >
          {isLoading ? "…" : initials || "A"}
        </span>

        <span className="hidden min-w-0 text-left sm:block">
          <span className="block max-w-36 truncate text-sm font-medium text-text-primary">
            {isLoading ? "Loading..." : displayName}
          </span>
          <span className="block text-xs text-text-muted">Account</span>
        </span>

        <ChevronDown
          size={16}
          strokeWidth={1.8}
          className={[
            "text-text-muted transition-transform duration-150",
            isOpen ? "rotate-180" : "",
          ].join(" ")}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          id="user-menu"
          role="menu"
          aria-label="Account menu"
          className={[
            "absolute right-0 top-full z-50 mt-2 w-64",
            "rounded-xl border border-border",
            "bg-surface-raised p-1.5 shadow-lg",
            "animate-in fade-in slide-in-from-top-1 duration-150",
          ].join(" ")}
        >
          <div className="flex items-center gap-3 px-3 py-3">
            <span
              aria-hidden="true"
              className={[
                "flex h-10 w-10 shrink-0 items-center justify-center",
                "rounded-full bg-brand-tint",
                "text-sm font-semibold text-brand",
              ].join(" ")}
            >
              {initials || "A"}
            </span>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-text-primary">
                {displayName}
              </p>

              {currentUser && (
                <p className="truncate text-xs text-text-muted">
                  {currentUser.email}
                </p>
              )}
            </div>
          </div>

          <div className="my-1 h-px bg-border-subtle" />

          <button
            type="button"
            role="menuitem"
            onClick={handleLogout}
            disabled={logoutMutation.isPending}
            className={[
              "flex w-full items-center gap-3 rounded-lg",
              "px-3 py-2.5 text-sm font-medium",
              "text-danger transition-colors",
              "hover:bg-danger/5",
              "disabled:cursor-not-allowed disabled:opacity-60",
            ].join(" ")}
          >
            <LogOut size={16} strokeWidth={1.8} />

            <span>
              {logoutMutation.isPending ? "Signing out..." : "Sign out"}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
