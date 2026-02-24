interface MetricCardProps {
  label: string;
  value: string | number;
  unit?: string;
}

export function MetricCard({ label, value, unit }: MetricCardProps) {
  return (
    <div className="border border-harbor-border p-6">
      <div className="text-harbor-text/60 text-xs uppercase tracking-wider mb-3">
        {label}
      </div>
      <div className="font-mono text-3xl text-harbor-text">
        {value}
        {unit && <span className="text-xl ml-1 text-harbor-text/60">{unit}</span>}
      </div>
    </div>
  );
}
