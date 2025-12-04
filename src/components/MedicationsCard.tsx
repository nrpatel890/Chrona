import { Medication } from "../types";

interface MedicationsCardProps {
  medications: Medication[];
}

export function MedicationsCard({ medications }: MedicationsCardProps) {
  const adherenceStyles = {
    good: { bg: "bg-green-100", text: "text-green-700", icon: "text-green-500" },
    partial: { bg: "bg-yellow-100", text: "text-yellow-700", icon: "text-yellow-500" },
    poor: { bg: "bg-red-100", text: "text-red-700", icon: "text-red-500" },
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3">
      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-1.5">
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
        Medications
      </h3>
      <div className="space-y-1.5 max-h-32 overflow-y-auto">
        {medications.map((med, index) => {
          const style = adherenceStyles[med.adherence];
          return (
            <div key={index} className="flex items-center justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-800 truncate">{med.name}</div>
                <div className="text-xs text-gray-500">{med.dosage} - {med.frequency}</div>
              </div>
              <div className={`flex-shrink-0 w-2 h-2 rounded-full ${style.icon.replace('text-', 'bg-')}`} title={`Adherence: ${med.adherence}`} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
