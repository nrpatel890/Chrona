import { PatientChartState } from "../types";
import { TimelineEventItem } from "./TimelineEventItem";
import { AIInsightCard } from "./AIInsightCard";
import { AllergiesBanner } from "./AllergiesBanner";
import { MedicationsCard } from "./MedicationsCard";
import { LabResultsCard } from "./LabResultsCard";
import { VitalTrendsCard } from "./VitalTrendsCard";
import { CareGoalsCard } from "./CareGoalsCard";
import { ClinicalNotesCard } from "./ClinicalNotesCard";
import { ConditionDetailsCard } from "./ConditionDetailsCard";
import { ProviderCard } from "./ProviderCard";

interface ChartPanelProps {
  chartState: PatientChartState;
}

export function ChartPanel({ chartState }: ChartPanelProps) {
  return (
    <div className="h-full flex flex-col bg-gray-50 overflow-hidden">
      {/* Header with Risk Badge - Fixed */}
      <div className="flex-shrink-0 bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold shadow">
              {chartState.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-800">{chartState.name}</h2>
              <p className="text-xs text-gray-500">
                {chartState.age}y • {chartState.conditions.join(" • ")}
              </p>
            </div>
          </div>
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${
            chartState.currentRisk === "green" ? "bg-green-100 text-green-700" :
            chartState.currentRisk === "yellow" ? "bg-yellow-100 text-yellow-700" :
            "bg-red-100 text-red-700"
          }`}>
            <span className={`w-2 h-2 rounded-full ${
              chartState.currentRisk === "green" ? "bg-green-500" :
              chartState.currentRisk === "yellow" ? "bg-yellow-500" :
              "bg-red-500"
            } animate-pulse`} />
            {chartState.currentRisk === "green" ? "Stable" : chartState.currentRisk === "yellow" ? "Monitor" : "Alert"}
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {/* Allergies Banner - Prominent at top */}
        {chartState.allergies && chartState.allergies.length > 0 && (
          <AllergiesBanner allergies={chartState.allergies} />
        )}

        {/* Top row: Vitals + Status + Symptoms */}
        <div className="grid grid-cols-3 gap-3">
          {/* Vitals */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Vitals</h3>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-xs text-gray-500">BP</span>
                <span className="text-sm font-bold text-gray-800">{chartState.vitals.systolicBP}/{chartState.vitals.diastolicBP}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-gray-500">HR</span>
                <span className="text-sm font-bold text-gray-800">{chartState.vitals.heartRate} bpm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-gray-500">Weight</span>
                <span className="text-sm font-bold text-gray-800">{chartState.vitals.weightKg} kg</span>
              </div>
            </div>
          </div>

          {/* Status */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Status</h3>
            <p className="text-sm text-gray-700">
              {chartState.conditionStatus || "Awaiting assessment"}
            </p>
          </div>

          {/* Symptoms */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Symptoms</h3>
            {chartState.symptoms.length === 0 ? (
              <p className="text-sm text-gray-400">None reported</p>
            ) : (
              <div className="flex flex-wrap gap-1">
                {chartState.symptoms.slice(-4).map((symptom, index) => (
                  <span key={index} className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded-full text-xs">
                    {symptom}
                  </span>
                ))}
                {chartState.symptoms.length > 4 && (
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full text-xs">
                    +{chartState.symptoms.length - 4}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Medications + Lab Results Row */}
        {(chartState.medications?.length > 0 || chartState.labResults?.length > 0) && (
          <div className="grid grid-cols-2 gap-3">
            {chartState.medications?.length > 0 && (
              <MedicationsCard medications={chartState.medications} />
            )}
            {chartState.labResults?.length > 0 && (
              <LabResultsCard labResults={chartState.labResults} />
            )}
          </div>
        )}

        {/* Vital Trends + Care Goals Row */}
        {(chartState.vitalHistory?.length > 0 || chartState.careGoals?.length > 0) && (
          <div className="grid grid-cols-2 gap-3">
            {chartState.vitalHistory?.length > 0 && (
              <VitalTrendsCard vitalHistory={chartState.vitalHistory} />
            )}
            {chartState.careGoals?.length > 0 && (
              <CareGoalsCard careGoals={chartState.careGoals} />
            )}
          </div>
        )}

        {/* Condition Details */}
        {chartState.conditionDetails?.length > 0 && (
          <ConditionDetailsCard conditionDetails={chartState.conditionDetails} />
        )}

        {/* AI Insights */}
        {chartState.aiInsights && chartState.aiInsights.length > 0 && (
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl shadow-sm border border-purple-100 p-3">
            <h3 className="text-sm font-semibold text-purple-800 mb-2 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              AI Insights
            </h3>
            <div className="space-y-2">
              {chartState.aiInsights.map((insight) => (
                <AIInsightCard key={insight.id} insight={insight} />
              ))}
            </div>
          </div>
        )}

        {/* Clinical Notes */}
        {chartState.notes?.length > 0 && (
          <ClinicalNotesCard notes={chartState.notes} />
        )}

        {/* Timeline */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Timeline
          </h3>
          {chartState.timeline.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-4">No events yet - press Play to start</p>
          ) : (
            <div className="space-y-0">
              {chartState.timeline.map((event, index) => (
                <TimelineEventItem
                  key={event.id}
                  event={event}
                  isLast={index === chartState.timeline.length - 1}
                />
              ))}
            </div>
          )}
        </div>

        {/* Provider & Emergency Contact */}
        {(chartState.provider || chartState.emergencyContact) && (
          <ProviderCard
            provider={chartState.provider}
            emergencyContact={chartState.emergencyContact}
          />
        )}
      </div>
    </div>
  );
}
