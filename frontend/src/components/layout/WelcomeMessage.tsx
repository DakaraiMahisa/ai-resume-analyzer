import { useCurrentUser } from "@/modules/user";

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";

  return "Good evening";
}

export function WelcomeMessage() {
  const { data: currentUser } = useCurrentUser();

  const firstName = currentUser?.firstName;

  return (
    <div className="min-w-0">
      <p className="truncate text-sm font-semibold text-text-primary">
        {getGreeting()}
        {firstName ? `, ${firstName}` : ""}
      </p>

      <p className="hidden text-xs text-text-muted sm:block">
        Welcome back to RoleNexa.
      </p>
    </div>
  );
}
