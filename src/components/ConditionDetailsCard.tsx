import { ConditionDetail } from "../types";

interface ConditionDetailsCardProps {
  conditionDetails: ConditionDetail[];
}

export function ConditionDetailsCard({ conditionDetails }: ConditionDetailsCardProps) {
  if (conditionDetails.length === 0) return null;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3">
      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-1.5">
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
        Condition Details
      </h3>
      <div className="space-y-2">
        {conditionDetails.map((condition, index) => (
          <div key={index} className="border-l-2 border-blue-300 pl-2">
            <div className="text-sm font-medium text-gray-800">{condition.name}</div>
            <div className="text-xs text-gray-500 space-x-2">
              {condition.stage && <span>Stage: {condition.stage}</span>}
              {condition.severity && <span>Severity: {condition.severity}</span>}
            </div>
            {condition.keyMetric && (
              <div className="text-xs text-blue-600 font-medium">{condition.keyMetric}</div>
            )}
            {condition.lastAssessment && (
              <div className="text-xs text-gray-400">Last assessed: {condition.lastAssessment}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
