import { ReactNode } from "react";
import { DemoScenario } from "../types";
import { ScenarioSelector } from "./ScenarioSelector";

interface DemoLayoutProps {
  phonePanel: ReactNode;
  chartPanel: ReactNode;
  controlsBar: ReactNode;
  scenarios: DemoScenario[];
  currentScenario: DemoScenario;
  onSelectScenario: (scenario: DemoScenario) => void;
}

export function DemoLayout({
  phonePanel,
  chartPanel,
  controlsBar,
  scenarios,
  currentScenario,
  onSelectScenario,
}: DemoLayoutProps) {
  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Chrona</h1>
              <p className="text-xs text-gray-500">AI Chronic Care Assistant</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ScenarioSelector
              scenarios={scenarios}
              currentScenario={currentScenario}
              onSelect={onSelectScenario}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left Side - Phone Mock */}
        <div className="w-1/2 border-r border-gray-200 bg-gradient-to-br from-gray-100 to-gray-200">
          {phonePanel}
        </div>

        {/* Right Side - Patient Chart */}
        <div className="w-1/2 overflow-hidden">
          {chartPanel}
        </div>
      </main>

      {/* Controls Bar */}
      {controlsBar}
    </div>
  );
}
