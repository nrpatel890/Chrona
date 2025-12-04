import { LabResult } from "../types";

interface LabResultsCardProps {
  labResults: LabResult[];
}

export function LabResultsCard({ labResults }: LabResultsCardProps) {
  const isAbnormal = (result: LabResult) => {
    return result.value < result.normalRange.min || result.value > result.normalRange.max;
  };

  const getTrendIcon = (trend?: "up" | "down" | "stable") => {
    if (trend === "up") return <span className="text-red-500">&#8593;</span>;
    if (trend === "down") return <span className="text-blue-500">&#8595;</span>;
    return <span className="text-gray-400">&#8212;</span>;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3">
      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-1.5">
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
        Lab Results
      </h3>
      <div className="space-y-1.5 max-h-32 overflow-y-auto">
        {labResults.map((result, index) => {
          const abnormal = isAbnormal(result);
          return (
            <div key={index} className="flex items-center justify-between gap-2">
              <span className="text-xs text-gray-600 truncate">{result.name}</span>
              <div className="flex items-center gap-1">
                <span className={`text-sm font-semibold ${abnormal ? "text-red-600" : "text-gray-800"}`}>
                  {result.value}
                </span>
                <span className="text-xs text-gray-400">{result.unit}</span>
                {getTrendIcon(result.trend)}
              </div>
            </div>
          );
        })}
      </div>
      {labResults.length > 0 && (
        <div className="mt-2 pt-2 border-t border-gray-100">
          <span className="text-xs text-gray-400">Last updated: {labResults[0]?.date}</span>
        </div>
      )}
    </div>
  );
}
