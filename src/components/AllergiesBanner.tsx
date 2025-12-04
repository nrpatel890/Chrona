interface AllergiesBannerProps {
  allergies: string[];
}

export function AllergiesBanner({ allergies }: AllergiesBannerProps) {
  if (allergies.length === 0) return null;

  return (
    <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-2 flex items-center gap-2">
      <svg className="w-5 h-5 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
      <div className="flex-1">
        <span className="text-xs font-bold text-red-700 uppercase tracking-wide">Allergies: </span>
        <span className="text-sm text-red-800">{allergies.join(", ")}</span>
      </div>
    </div>
  );
}
