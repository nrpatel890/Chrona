import { useEffect, useState } from "react";

interface VitalsCardProps {
  systolicBP: number;
  diastolicBP: number;
  heartRate: number;
  weightKg: number;
}

interface VitalItemProps {
  label: string;
  value: string | number;
  unit: string;
  icon: React.ReactNode;
  highlight?: boolean;
}

function VitalItem({ label, value, unit, icon, highlight }: VitalItemProps) {
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    if (highlight) {
      setFlash(true);
      const timer = setTimeout(() => setFlash(false), 500);
      return () => clearTimeout(timer);
    }
  }, [highlight, value]);

  return (
    <div
      className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
        flash ? "bg-blue-50 scale-105" : "bg-gray-50"
      }`}
    >
      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
        {icon}
      </div>
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-wide">{label}</p>
        <p className="text-lg font-semibold text-gray-800">
          {value} <span className="text-sm font-normal text-gray-500">{unit}</span>
        </p>
      </div>
    </div>
  );
}

export function VitalsCard({ systolicBP, diastolicBP, heartRate, weightKg }: VitalsCardProps) {
  const [prevValues, setPrevValues] = useState({ systolicBP, diastolicBP, heartRate, weightKg });
  const [highlights, setHighlights] = useState({
    bp: false,
    hr: false,
    weight: false,
  });

  useEffect(() => {
    const newHighlights = {
      bp: systolicBP !== prevValues.systolicBP || diastolicBP !== prevValues.diastolicBP,
      hr: heartRate !== prevValues.heartRate,
      weight: weightKg !== prevValues.weightKg,
    };

    if (newHighlights.bp || newHighlights.hr || newHighlights.weight) {
      setHighlights(newHighlights);
      setPrevValues({ systolicBP, diastolicBP, heartRate, weightKg });

      const timer = setTimeout(() => {
        setHighlights({ bp: false, hr: false, weight: false });
      }, 600);

      return () => clearTimeout(timer);
    }
  }, [systolicBP, diastolicBP, heartRate, weightKg, prevValues]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
      <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
        Vitals
      </h3>
      <div className="grid grid-cols-1 gap-2">
        <VitalItem
          label="Blood Pressure"
          value={`${systolicBP}/${diastolicBP}`}
          unit="mmHg"
          highlight={highlights.bp}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          }
        />
        <VitalItem
          label="Heart Rate"
          value={heartRate}
          unit="bpm"
          highlight={highlights.hr}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          }
        />
        <VitalItem
          label="Weight"
          value={weightKg}
          unit="kg"
          highlight={highlights.weight}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
          }
        />
      </div>
    </div>
  );
}
