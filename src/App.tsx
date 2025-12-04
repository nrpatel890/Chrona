import { useState, useCallback } from "react";
import { DemoLayout } from "./components/DemoLayout";
import { PhoneMock } from "./components/PhoneMock";
import { ChartPanel } from "./components/ChartPanel";
import { ControlsBar } from "./components/ControlsBar";
import { useDemoEngine } from "./hooks/useDemoEngine";
import { scenarios } from "./data/scenarios";
import { DemoScenario } from "./types";

function App() {
  const [selectedScenario, setSelectedScenario] = useState<DemoScenario>(scenarios[0]);

  const {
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
  } = useDemoEngine(selectedScenario);

  const handleSelectScenario = useCallback((scenario: DemoScenario) => {
    setSelectedScenario(scenario);
    // The useDemoEngine hook will auto-reset when scenario changes
  }, []);

  return (
    <DemoLayout
      scenarios={scenarios}
      currentScenario={selectedScenario}
      onSelectScenario={handleSelectScenario}
      phonePanel={
        <PhoneMock messages={visibleMessages} isTyping={isTyping} />
      }
      chartPanel={
        <ChartPanel chartState={chartState} />
      }
      controlsBar={
        <ControlsBar
          isPlaying={isPlaying}
          isComplete={isComplete}
          speed={speed}
          currentStep={currentStepIndex}
          totalSteps={selectedScenario.steps.length}
          onPlay={play}
          onPause={pause}
          onReset={reset}
          onStepForward={stepForward}
          onSetSpeed={setSpeed}
        />
      }
    />
  );
}

export default App;
