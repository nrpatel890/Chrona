import { CareGoal } from "../types";

interface CareGoalsCardProps {
  careGoals: CareGoal[];
}

export function CareGoalsCard({ careGoals }: CareGoalsCardProps) {
  const statusStyles = {
    "on-track": { bg: "bg-green-100", text: "text-green-700", icon: "text-green-500" },
    "needs-attention": { bg: "bg-yellow-100", text: "text-yellow-700", icon: "text-yellow-500" },
    "critical": { bg: "bg-red-100", text: "text-red-700", icon: "text-red-500" },
  };

  const getStatusIcon = (status: CareGoal["status"]) => {
    if (status === "on-track") return "✓";
    if (status === "needs-attention") return "!";
    return "✗";
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3">
      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-1.5">
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Care Goals
      </h3>
      <div className="space-y-1.5 max-h-32 overflow-y-auto">
        {careGoals.map((goal, index) => {
          const style = statusStyles[goal.status];
          return (
            <div key={index} className="flex items-center justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="text-xs text-gray-600">{goal.metric}</div>
                <div className="text-xs text-gray-500">
                  Target: <span className="font-medium">{goal.target}</span> | Current: <span className="font-medium">{goal.current}</span>
                </div>
              </div>
              <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${style.bg} ${style.text}`}>
                {getStatusIcon(goal.status)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
