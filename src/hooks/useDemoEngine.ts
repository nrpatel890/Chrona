import { useState, useCallback, useRef, useEffect } from "react";
import { ChatMessage, PatientChartState, DemoScenario, TimelineEvent } from "../types";

interface UseDemoEngineReturn {
  visibleMessages: ChatMessage[];
  chartState: PatientChartState;
  isPlaying: boolean;
  isTyping: boolean;
  currentStepIndex: number;
  speed: 1 | 2;
  isComplete: boolean;
  play: () => void;
  pause: () => void;
  reset: () => void;
  stepForward: () => void;
  setSpeed: (speed: 1 | 2) => void;
}

export function useDemoEngine(scenario: DemoScenario): UseDemoEngineReturn {
  const [visibleMessages, setVisibleMessages] = useState<ChatMessage[]>([]);
  const [chartState, setChartState] = useState<PatientChartState>(() => ({
    ...scenario.initialChart,
    timeline: [],
    conditionStatus: undefined,
    aiInsights: [],
    // Initialize new comprehensive chart fields
    medications: scenario.initialChart.medications || [],
    allergies: scenario.initialChart.allergies || [],
    labResults: scenario.initialChart.labResults || [],
    vitalHistory: scenario.initialChart.vitalHistory || [],
    careGoals: scenario.initialChart.careGoals || [],
    conditionDetails: scenario.initialChart.conditionDetails || [],
    provider: scenario.initialChart.provider,
    emergencyContact: scenario.initialChart.emergencyContact,
  }));
  const [isPlaying, setIsPlaying] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [speed, setSpeedState] = useState<1 | 2>(1);
  const [isComplete, setIsComplete] = useState(false);

  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const messageIndexRef = useRef(0);
  const isProcessingRef = useRef(false);

  const clearAllTimeouts = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  }, []);

  const applyChartDelta = useCallback((stepIndex: number) => {
    const step = scenario.steps[stepIndex];
    if (!step?.chartDelta) return;

    const delta = step.chartDelta;

    setChartState((prev) => {
      const newState = { ...prev };

      if (delta.vitals) {
        newState.vitals = {
          ...prev.vitals,
          ...delta.vitals,
        };
      }

      if (delta.symptoms) {
        newState.symptoms = [...prev.symptoms, ...delta.symptoms];
      }

      if (delta.riskLevel) {
        newState.currentRisk = delta.riskLevel;
      }

      if (delta.notes) {
        newState.notes = [...prev.notes, delta.notes];
      }

      if (delta.conditionStatus) {
        newState.conditionStatus = delta.conditionStatus;
      }

      if (delta.aiInsight) {
        newState.aiInsights = [...prev.aiInsights, delta.aiInsight];
      }

      // Add timeline event
      const timelineEvent: TimelineEvent = {
        id: `timeline-${stepIndex}`,
        timeLabel: `Step ${stepIndex + 1}`,
        title: delta.conditionStatus || step.label || "Update",
        description: delta.symptoms?.join(", ") || delta.notes || "Status updated",
        riskLevel: delta.riskLevel || prev.currentRisk,
      };

      newState.timeline = [...prev.timeline, timelineEvent];

      return newState;
    });
  }, [scenario.steps]);

  const processStep = useCallback((stepIndex: number) => {
    if (stepIndex >= scenario.steps.length) {
      setIsPlaying(false);
      setIsComplete(true);
      isProcessingRef.current = false;
      return;
    }

    const step = scenario.steps[stepIndex];
    const messages = step.messages;
    let localMessageIndex = 0;

    const processNextMessage = () => {
      if (localMessageIndex >= messages.length) {
        // Step complete - apply chart delta
        applyChartDelta(stepIndex);

        // Move to next step
        const timeout = setTimeout(() => {
          setCurrentStepIndex(stepIndex + 1);
          processStep(stepIndex + 1);
        }, 500 / speed);
        timeoutsRef.current.push(timeout);
        return;
      }

      const message = messages[localMessageIndex];
      const delay = (message.delayMs || 500) / speed;

      if (message.sender === "ai") {
        // Show typing indicator
        setIsTyping(true);
        const typingTimeout = setTimeout(() => {
          setIsTyping(false);
          setVisibleMessages((prev) => [...prev, message]);
          localMessageIndex++;

          const nextTimeout = setTimeout(processNextMessage, 300 / speed);
          timeoutsRef.current.push(nextTimeout);
        }, delay);
        timeoutsRef.current.push(typingTimeout);
      } else {
        // Patient message - no typing indicator
        const messageTimeout = setTimeout(() => {
          setVisibleMessages((prev) => [...prev, message]);
          localMessageIndex++;

          const nextTimeout = setTimeout(processNextMessage, 300 / speed);
          timeoutsRef.current.push(nextTimeout);
        }, delay);
        timeoutsRef.current.push(messageTimeout);
      }
    };

    processNextMessage();
  }, [scenario.steps, speed, applyChartDelta]);

  const play = useCallback(() => {
    if (isComplete) {
      return;
    }

    setIsPlaying(true);

    if (!isProcessingRef.current) {
      isProcessingRef.current = true;
      processStep(currentStepIndex);
    }
  }, [currentStepIndex, isComplete, processStep]);

  const pause = useCallback(() => {
    setIsPlaying(false);
    setIsTyping(false);
    clearAllTimeouts();
    isProcessingRef.current = false;
  }, [clearAllTimeouts]);

  const reset = useCallback(() => {
    clearAllTimeouts();
    setVisibleMessages([]);
    setChartState({
      ...scenario.initialChart,
      timeline: [],
      conditionStatus: undefined,
      aiInsights: [],
      medications: scenario.initialChart.medications || [],
      allergies: scenario.initialChart.allergies || [],
      labResults: scenario.initialChart.labResults || [],
      vitalHistory: scenario.initialChart.vitalHistory || [],
      careGoals: scenario.initialChart.careGoals || [],
      conditionDetails: scenario.initialChart.conditionDetails || [],
      provider: scenario.initialChart.provider,
      emergencyContact: scenario.initialChart.emergencyContact,
    });
    setIsPlaying(false);
    setIsTyping(false);
    setCurrentStepIndex(0);
    setIsComplete(false);
    messageIndexRef.current = 0;
    isProcessingRef.current = false;
  }, [scenario.initialChart, clearAllTimeouts]);

  const stepForward = useCallback(() => {
    clearAllTimeouts();
    setIsTyping(false);
    isProcessingRef.current = false;

    if (currentStepIndex >= scenario.steps.length) {
      return;
    }

    const step = scenario.steps[currentStepIndex];

    // Add all messages from current step instantly
    setVisibleMessages((prev) => [...prev, ...step.messages]);

    // Apply chart delta
    applyChartDelta(currentStepIndex);

    const nextIndex = currentStepIndex + 1;
    setCurrentStepIndex(nextIndex);

    if (nextIndex >= scenario.steps.length) {
      setIsComplete(true);
      setIsPlaying(false);
    }
  }, [currentStepIndex, scenario.steps, applyChartDelta, clearAllTimeouts]);

  const setSpeed = useCallback((newSpeed: 1 | 2) => {
    setSpeedState(newSpeed);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearAllTimeouts();
    };
  }, [clearAllTimeouts]);

  // Auto-reset when scenario changes
  useEffect(() => {
    clearAllTimeouts();
    setVisibleMessages([]);
    setChartState({
      ...scenario.initialChart,
      timeline: [],
      conditionStatus: undefined,
      aiInsights: [],
      medications: scenario.initialChart.medications || [],
      allergies: scenario.initialChart.allergies || [],
      labResults: scenario.initialChart.labResults || [],
      vitalHistory: scenario.initialChart.vitalHistory || [],
      careGoals: scenario.initialChart.careGoals || [],
      conditionDetails: scenario.initialChart.conditionDetails || [],
      provider: scenario.initialChart.provider,
      emergencyContact: scenario.initialChart.emergencyContact,
    });
    setIsPlaying(false);
    setIsTyping(false);
    setCurrentStepIndex(0);
    setIsComplete(false);
    messageIndexRef.current = 0;
    isProcessingRef.current = false;
  }, [scenario, clearAllTimeouts]);

  return {
    visibleMessages,
    chartState,
    isPlaying,
    isTyping,
    currentStepIndex,
    speed,
    isComplete,
    play,
    pause,
    reset,
    stepForward,
    setSpeed,
  };
}
