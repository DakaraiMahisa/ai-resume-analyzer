import { Card } from "@/components/ui";

type MetricCardProps = {
  label: string;
  value: number | string;
  description: string;
  isLoading?: boolean;
};

export function MetricCard({
  label,
  value,
  description,
  isLoading = false,
}: MetricCardProps) {
  return (
    <Card className="group relative overflow-hidden p-5 transition-colors duration-200 hover:bg-surface-muted/40">
      <div className="flex min-h-28 flex-col justify-between">
        <p className="text-xs font-medium tracking-wide text-text-tertiary">
          {label}
        </p>

        <div className="mt-4">
          {isLoading ? (
            <span
              role="status"
              aria-label={`Loading ${label}`}
              className="block h-9 w-16 animate-pulse rounded bg-surface-muted"
            />
          ) : (
            <p className="font-mono text-3xl font-semibold tracking-tight text-text-primary">
              {value}
            </p>
          )}

          <p className="mt-2 text-xs leading-5 text-text-secondary">
            {description}
          </p>
        </div>
      </div>
    </Card>
  );
}
