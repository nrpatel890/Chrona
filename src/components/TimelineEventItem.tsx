import { TimelineEvent } from "../types";

interface TimelineEventItemProps {
  event: TimelineEvent;
  isLast: boolean;
}

export function TimelineEventItem({ event, isLast }: TimelineEventItemProps) {
  const riskColors = {
    green: "bg-green-500",
    yellow: "bg-yellow-500",
    red: "bg-red-500",
  };

  const dotColor = event.riskLevel ? riskColors[event.riskLevel] : "bg-gray-400";

  return (
    <div className="flex gap-3 animate-slide-up">
      {/* Timeline dot and line */}
      <div className="flex flex-col items-center">
        <div className={`w-3 h-3 rounded-full ${dotColor} ring-2 ring-white shadow`} />
        {!isLast && <div className="w-0.5 flex-1 bg-gray-200 mt-1" />}
      </div>

      {/* Content */}
      <div className={`flex-1 pb-4`}>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs text-gray-500 font-medium">{event.timeLabel}</span>
        </div>
        <h4 className="text-sm font-semibold text-gray-800">{event.title}</h4>
        <p className="text-xs text-gray-500 mt-0.5">{event.description}</p>
      </div>
    </div>
  );
}
