interface ClinicalNotesCardProps {
  notes: string[];
}

export function ClinicalNotesCard({ notes }: ClinicalNotesCardProps) {
  if (notes.length === 0) return null;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3">
      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-1.5">
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Clinical Notes
      </h3>
      <div className="space-y-1.5 max-h-24 overflow-y-auto">
        {notes.map((note, index) => (
          <div key={index} className="flex items-start gap-2">
            <span className="text-gray-300 mt-1">•</span>
            <p className="text-xs text-gray-600">{note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
