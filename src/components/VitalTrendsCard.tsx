import { VitalReading } from "../types";

interface VitalTrendsCardProps {
  vitalHistory: VitalReading[];
}

interface MiniChartProps {
  data: number[];
  color: string;
  label: string;
  unit: string;
  currentValue: string;
}

function MiniChart({ data, color, label, unit, currentValue }: MiniChartProps) {
  if (data.length === 0) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  // Chart dimensions
  const width = 80;
  const height = 24;
  const padding = 2;

  // Calculate points for the polyline
  const points = data.map((value, index) => {
    const x = padding + (index / (data.length - 1 || 1)) * (width - padding * 2);
    const y = height - padding - ((value - min) / range) * (height - padding * 2);
    return `${x},${y}`;
  }).join(" ");

  // Calculate dots
  const dots = data.map((value, index) => {
    const x = padding + (index / (data.length - 1 || 1)) * (width - padding * 2);
    const y = height - padding - ((value - min) / range) * (height - padding * 2);
    return { x, y, isLast: index === data.length - 1 };
  });

  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex-1 min-w-0">
        <div className="text-xs text-gray-500 mb-0.5">{label}</div>
        <div className="flex items-center gap-2">
          <svg width={width} height={height} className="flex-shrink-0">
            {/* Line */}
            <polyline
              points={points}
              fill="none"
              stroke={color}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Dots */}
            {dots.map((dot, i) => (
              <circle
                key={i}
                cx={dot.x}
                cy={dot.y}
                r={dot.isLast ? 3 : 1.5}
                fill={dot.isLast ? color : "white"}
                stroke={color}
                strokeWidth="1"
              />
            ))}
          </svg>
        </div>
      </div>
      <div className="text-right flex-shrink-0">
        <div className="text-sm font-bold text-gray-800">{currentValue}</div>
        <div className="text-xs text-gray-400">{unit}</div>
      </div>
    </div>
  );
}

export function VitalTrendsCard({ vitalHistory }: VitalTrendsCardProps) {
  if (vitalHistory.length === 0) return null;

  const recentReadings = vitalHistory.slice(-5);

  const systolicData = recentReadings.map(r => r.systolicBP);
  const weightData = recentReadings.map(r => r.weightKg);
  const hrData = recentReadings.map(r => r.heartRate);

  const lastReading = recentReadings[recentReadings.length - 1];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3">
      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-1.5">
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
        </svg>
        Vital Trends
      </h3>
      <div className="space-y-3">
        {/* Blood Pressure - show systolic line */}
        <MiniChart
          data={systolicData}
          color="#ef4444"
          label="Blood Pressure"
          unit="mmHg"
          currentValue={`${lastReading.systolicBP}/${lastReading.diastolicBP}`}
        />

        {/* Heart Rate */}
        <MiniChart
          data={hrData}
          color="#f59e0b"
          label="Heart Rate"
          unit="bpm"
          currentValue={`${lastReading.heartRate}`}
        />

        {/* Weight */}
        <MiniChart
          data={weightData}
          color="#3b82f6"
          label="Weight"
          unit="kg"
          currentValue={`${lastReading.weightKg}`}
        />
      </div>
    </div>
  );
}
