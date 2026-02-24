interface ActivityTableProps {
  data: Array<{
    projectName: string;
    activityScore: number;
    lastUpdate: string;
    momentum: "up" | "down" | "stable";
    repoUrl?: string;
  }>;
}

export function ActivityTable({ data }: ActivityTableProps) {
  const getMomentumSymbol = (momentum: "up" | "down" | "stable") => {
    switch (momentum) {
      case "up":
        return "↑";
      case "down":
        return "↓";
      case "stable":
        return "—";
    }
  };
  
  return (
    <div className="border border-harbor-border">
      <table className="w-full">
        <thead>
          <tr className="border-b border-harbor-border">
            <th className="text-left py-4 px-6 text-xs uppercase tracking-wider text-harbor-text/60 font-sans">
              Project
            </th>
            <th className="text-right py-4 px-6 text-xs uppercase tracking-wider text-harbor-text/60 font-sans">
              Activity Score
            </th>
            <th className="text-right py-4 px-6 text-xs uppercase tracking-wider text-harbor-text/60 font-sans">
              Last Update
            </th>
            <th className="text-center py-4 px-6 text-xs uppercase tracking-wider text-harbor-text/60 font-sans">
              Momentum
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index} className="border-b border-harbor-border last:border-b-0 hover:bg-harbor-text/[0.02] transition-colors">
              <td className="py-4 px-6 font-sans text-harbor-text">
                {item.repoUrl ? (
                  <a href={item.repoUrl} target="_blank" rel="noopener noreferrer" className="hover:text-harbor-text/70 transition-colors">
                    {item.projectName}
                  </a>
                ) : (
                  item.projectName
                )}
              </td>
              <td className="py-4 px-6 font-mono text-right text-harbor-text">
                {item.activityScore}
              </td>
              <td className="py-4 px-6 font-mono text-right text-sm text-harbor-text/70">
                {item.lastUpdate}
              </td>
              <td className="py-4 px-6 font-mono text-center text-harbor-text">
                {getMomentumSymbol(item.momentum)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
