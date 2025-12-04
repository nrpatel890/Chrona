import { AIInsight } from "../types";

interface AIInsightCardProps {
  insight: AIInsight;
}

export function AIInsightCard({ insight }: AIInsightCardProps) {
  const typeConfig = {
    pattern: {
      bg: "bg-purple-50",
      border: "border-purple-200",
      icon: "bg-purple-100 text-purple-600",
      badge: "bg-purple-100 text-purple-700",
    },
    correlation: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      icon: "bg-blue-100 text-blue-600",
      badge: "bg-blue-100 text-blue-700",
    },
    recommendation: {
      bg: "bg-green-50",
      border: "border-green-200",
      icon: "bg-green-100 text-green-600",
      badge: "bg-green-100 text-green-700",
    },
  };

  const confidenceConfig = {
    low: { text: "Low", color: "text-gray-500" },
    medium: { text: "Med", color: "text-yellow-600" },
    high: { text: "High", color: "text-green-600" },
  };

  const config = typeConfig[insight.type];
  const confidence = insight.confidence ? confidenceConfig[insight.confidence] : null;

  return (
    <div
      className={`${config.bg} ${config.border} border rounded-lg p-3 animate-fade-in`}
    >
      <div className="flex items-start gap-2">
        {/* Icon */}
        <div className={`${config.icon} w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0`}>
          {insight.type === "pattern" && (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          )}
          {insight.type === "correlation" && (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
            </svg>
          )}
          {insight.type === "recommendation" && (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-sm font-semibold text-gray-800 truncate">{insight.title}</h4>
            {confidence && (
              <span className={`text-xs font-medium ${confidence.color}`}>
                {confidence.text}
              </span>
            )}
          </div>
          <p className="text-xs text-gray-600 leading-relaxed">{insight.description}</p>

          {/* Related info */}
          {(insight.relatedMedication || insight.relatedSymptom) && (
            <div className="flex flex-wrap gap-2 mt-2">
              {insight.relatedMedication && (
                <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                  {insight.relatedMedication}
                </span>
              )}
              {insight.relatedSymptom && (
                <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  {insight.relatedSymptom}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
