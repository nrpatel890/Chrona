import { useState, useRef, useEffect } from "react";
import { DemoScenario } from "../types";
import { scenarioCategories } from "../data/scenarios";

interface ScenarioSelectorProps {
  scenarios: DemoScenario[];
  currentScenario: DemoScenario;
  onSelect: (scenario: DemoScenario) => void;
}

const categoryIcons: Record<string, string> = {
  "Cardiovascular": "❤️",
  "Metabolic": "🔬",
  "Respiratory": "🫁",
  "Mental Health": "🧠",
  "Musculoskeletal": "🦴",
  "Oncology": "🎗️",
  "Specialty": "⭐",
};

const categoryColors: Record<string, string> = {
  "Cardiovascular": "bg-red-100 text-red-700 border-red-200",
  "Metabolic": "bg-purple-100 text-purple-700 border-purple-200",
  "Respiratory": "bg-blue-100 text-blue-700 border-blue-200",
  "Mental Health": "bg-green-100 text-green-700 border-green-200",
  "Musculoskeletal": "bg-orange-100 text-orange-700 border-orange-200",
  "Oncology": "bg-pink-100 text-pink-700 border-pink-200",
  "Specialty": "bg-yellow-100 text-yellow-700 border-yellow-200",
};

function getScenarioCategory(scenarioId: string): string {
  for (const [category, ids] of Object.entries(scenarioCategories)) {
    if (ids.includes(scenarioId)) {
      return category;
    }
  }
  return "Specialty";
}

export function ScenarioSelector({ scenarios, currentScenario, onSelect }: ScenarioSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredScenarios = scenarios.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.initialChart.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedScenarios: Record<string, DemoScenario[]> = {};
  for (const scenario of filteredScenarios) {
    const category = getScenarioCategory(scenario.id);
    if (!groupedScenarios[category]) {
      groupedScenarios[category] = [];
    }
    groupedScenarios[category].push(scenario);
  }

  const currentCategory = getScenarioCategory(currentScenario.id);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
      >
        <span className="text-lg">{categoryIcons[currentCategory]}</span>
        <div className="text-left">
          <p className="text-sm font-medium text-gray-800">{currentScenario.name}</p>
          <p className="text-xs text-gray-500">{currentScenario.initialChart.name}</p>
        </div>
        <svg
          className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden">
          {/* Search */}
          <div className="p-3 border-b border-gray-100">
            <input
              type="text"
              placeholder="Search scenarios..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              autoFocus
            />
          </div>

          {/* Scenarios List */}
          <div className="max-h-96 overflow-y-auto">
            {Object.entries(groupedScenarios).map(([category, categoryScenarios]) => (
              <div key={category}>
                {/* Category Header */}
                <div className="px-3 py-2 bg-gray-50 border-b border-gray-100">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    {categoryIcons[category]} {category}
                  </span>
                </div>

                {/* Scenario Items */}
                {categoryScenarios.map((scenario) => {
                  const isSelected = scenario.id === currentScenario.id;
                  const colorClass = categoryColors[category];

                  return (
                    <button
                      key={scenario.id}
                      onClick={() => {
                        onSelect(scenario);
                        setIsOpen(false);
                        setSearchQuery("");
                      }}
                      className={`w-full px-3 py-3 flex items-start gap-3 hover:bg-gray-50 transition-colors text-left ${
                        isSelected ? "bg-blue-50" : ""
                      }`}
                    >
                      {/* Selection Indicator */}
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                        isSelected ? "bg-blue-500" : "bg-gray-200"
                      }`}>
                        {isSelected && (
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>

                      {/* Scenario Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800 truncate">{scenario.name}</p>
                        <p className="text-xs text-gray-500">
                          {scenario.initialChart.name}, {scenario.initialChart.age}
                        </p>
                        <span className={`inline-block mt-1 px-2 py-0.5 text-xs rounded-full border ${colorClass}`}>
                          {scenario.steps.length} steps
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ))}

            {filteredScenarios.length === 0 && (
              <div className="p-4 text-center text-gray-500 text-sm">
                No scenarios found
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-3 py-2 bg-gray-50 border-t border-gray-100">
            <p className="text-xs text-gray-400 text-center">
              {scenarios.length} scenarios available
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
