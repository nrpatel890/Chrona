interface ConditionCardProps {
  conditions: string[];
  currentRisk: "green" | "yellow" | "red";
  conditionStatus?: string;
}

export function ConditionCard({ conditions, currentRisk, conditionStatus }: ConditionCardProps) {
  const riskConfig = {
    green: {
      label: "Stable",
      bg: "bg-green-100",
      text: "text-green-700",
      border: "border-green-200",
      dot: "bg-green-500",
    },
    yellow: {
      label: "Monitor",
      bg: "bg-yellow-100",
      text: "text-yellow-700",
      border: "border-yellow-200",
      dot: "bg-yellow-500",
    },
    red: {
      label: "Alert",
      bg: "bg-red-100",
      text: "text-red-700",
      border: "border-red-200",
      dot: "bg-red-500",
    },
  };

  const config = riskConfig[currentRisk];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
      <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Condition Status
      </h3>

      {/* Conditions List */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {conditions.map((condition, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
            >
              {condition}
            </span>
          ))}
        </div>
      </div>

      {/* Status Text */}
      {conditionStatus && (
        <div className="mb-3">
          <p className="text-sm text-gray-600">
            <span className="font-medium">Heart Failure</span> — {conditionStatus}
          </p>
        </div>
      )}

      {/* Risk Badge */}
      <div
        className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg ${config.bg} ${config.border} border transition-all duration-300`}
      >
        <span className={`w-2.5 h-2.5 rounded-full ${config.dot} animate-pulse`} />
        <span className={`text-sm font-semibold ${config.text}`}>
          Risk Level: {config.label}
        </span>
      </div>
    </div>
  );
}
