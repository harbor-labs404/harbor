interface BriefsListProps {
  briefs: Array<{
    id: string;
    number: number;
    title: string;
    date: string;
    summary: string;
  }>;
}

export function BriefsList({ briefs }: BriefsListProps) {
  return (
    <div className="space-y-0">
      {briefs.map((brief, index) => (
        <div key={brief.id}>
          <div className="py-8 hover:bg-harbor-text/[0.02] transition-colors cursor-pointer">
            <div className="flex items-baseline justify-between mb-3">
              <div className="text-xs uppercase tracking-widest text-harbor-text/40 font-sans">
                Dock Brief {String(brief.number).padStart(2, "0")}
              </div>
              <div className="text-xs font-mono text-harbor-text/40">
                {new Date(brief.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </div>
            </div>
            <h3 className="text-xl font-serif text-harbor-text mb-3">
              {brief.title}
            </h3>
            <p className="text-sm text-harbor-text/60 leading-relaxed font-sans">
              {brief.summary}
            </p>
          </div>
          {index < briefs.length - 1 && (
            <div className="h-px bg-harbor-border" />
          )}
        </div>
      ))}
    </div>
  );
}
