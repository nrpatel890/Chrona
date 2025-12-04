interface ControlsBarProps {
  isPlaying: boolean;
  isComplete: boolean;
  speed: 1 | 2;
  currentStep: number;
  totalSteps: number;
  onPlay: () => void;
  onPause: () => void;
  onReset: () => void;
  onStepForward: () => void;
  onSetSpeed: (speed: 1 | 2) => void;
}

export function ControlsBar({
  isPlaying,
  isComplete,
  speed,
  currentStep,
  totalSteps,
  onPlay,
  onPause,
  onReset,
  onStepForward,
  onSetSpeed,
}: ControlsBarProps) {
  return (
    <div className="bg-white border-t border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between max-w-4xl mx-auto">
        {/* Progress Indicator */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500">
            Step {Math.min(currentStep + 1, totalSteps)} of {totalSteps}
          </span>
          <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-300"
              style={{ width: `${(Math.min(currentStep + 1, totalSteps) / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex items-center gap-2">
          {/* Play Button */}
          <button
            onClick={onPlay}
            disabled={isPlaying || isComplete}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
              isPlaying || isComplete
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-green-500 text-white hover:bg-green-600 shadow-sm"
            }`}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            Play
          </button>

          {/* Pause Button */}
          <button
            onClick={onPause}
            disabled={!isPlaying}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
              !isPlaying
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-yellow-500 text-white hover:bg-yellow-600 shadow-sm"
            }`}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
            </svg>
            Pause
          </button>

          {/* Restart Button */}
          <button
            onClick={onReset}
            className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm bg-gray-500 text-white hover:bg-gray-600 shadow-sm transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Restart
          </button>

          {/* Step Forward Button */}
          <button
            onClick={onStepForward}
            disabled={isComplete}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
              isComplete
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-blue-500 text-white hover:bg-blue-600 shadow-sm"
            }`}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M5 4l10 8-10 8V4zm11 0h4v16h-4V4z" />
            </svg>
            Step
          </button>

          {/* Speed Toggle */}
          <button
            onClick={() => onSetSpeed(speed === 1 ? 2 : 1)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm bg-purple-500 text-white hover:bg-purple-600 shadow-sm transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            {speed}x
          </button>
        </div>
      </div>
    </div>
  );
}
