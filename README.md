# Chrona - AI Chronic Care Assistant Demo

A sales demo application that simulates an AI chronic-care assistant texting with a patient inside a mock phone UI, while a patient chart updates automatically with vitals, risk level, symptoms, and timeline.

## Features

- **Mock Phone Chat UI**: Realistic phone interface with chat bubbles and typing indicators
- **Patient Chart Panel**: Live-updating patient information including vitals, condition status, and timeline
- **15 Demo Scenarios**: Comprehensive chronic care scenarios covering diverse conditions
- **Scenario Selector**: Switch between different patient scenarios with a dropdown menu
- **Playback Controls**: Play, Pause, Restart, Step Forward, and Speed toggle (1x/2x)

## Available Scenarios

### Cardiovascular
| Scenario | Patient | Age | Description |
|----------|---------|-----|-------------|
| Heart Failure (CHF) | John Smith | 68 | Weight gain, swelling, breathlessness → escalation |
| Hypertension | Linda Johnson | 58 | BP spike, medication adherence check |
| Atrial Fibrillation | Patricia Brown | 72 | Palpitations, irregular heartbeat episode |

### Metabolic
| Scenario | Patient | Age | Description |
|----------|---------|-----|-------------|
| Type 2 Diabetes - Hypoglycemia | Maria Garcia | 54 | Low blood sugar episode detection and management |
| Type 2 Diabetes - Hyperglycemia | Robert Chen | 62 | High blood sugar with diet non-compliance |
| Chronic Kidney Disease | James Wilson | 65 | Fluid retention, dietary sodium concerns |

### Respiratory
| Scenario | Patient | Age | Description |
|----------|---------|-----|-------------|
| COPD | William Davis | 71 | Exacerbation with increased coughing, rescue inhaler use |
| Asthma | Emily Martinez | 34 | Trigger exposure, peak flow monitoring |

### Mental Health
| Scenario | Patient | Age | Description |
|----------|---------|-----|-------------|
| Depression | Michael Taylor | 45 | Mood screening, sleep issues, PHQ-9 check-in |

### Musculoskeletal
| Scenario | Patient | Age | Description |
|----------|---------|-----|-------------|
| Chronic Pain | Susan Anderson | 52 | Pain flare-up, activity limitations |
| Post-Op Hip Recovery | George Thompson | 69 | Surgical recovery monitoring, mobility progress |

### Oncology
| Scenario | Patient | Age | Description |
|----------|---------|-----|-------------|
| Cancer - Chemo Side Effects | Nancy White | 56 | Nausea, fatigue, temperature monitoring |

### Specialty
| Scenario | Patient | Age | Description |
|----------|---------|-----|-------------|
| Gestational Diabetes | Jennifer Lee | 32 | Blood sugar monitoring during pregnancy |
| Fall Risk / Elderly Care | Dorothy Harris | 82 | Balance issues, home safety assessment |
| Medication Review | Richard Clark | 74 | Multiple medications, side effect tracking |

## Tech Stack

- React + TypeScript
- Vite
- TailwindCSS
- React Hooks for state management

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Usage

1. Open the application in your browser
2. **Select a scenario** from the dropdown in the header
3. Click **Play** to start the selected demo scenario
4. Watch the AI assistant chat with the patient while the chart updates in real-time
5. Use **Pause** to stop playback at any time
6. Use **Step** to skip to the next scenario step instantly
7. Use **Restart** to reset the current demo
8. Toggle **1x/2x** to change playback speed
9. Switch scenarios at any time - the demo will auto-reset

## Project Structure

```
src/
├── components/
│   ├── DemoLayout.tsx        # Main split-screen layout
│   ├── ScenarioSelector.tsx  # Dropdown scenario picker
│   ├── PhoneMock.tsx         # Phone frame with chat area
│   ├── ChatBubble.tsx        # Individual chat messages
│   ├── ChartPanel.tsx        # Patient chart container
│   ├── ConditionCard.tsx     # Condition status and risk badge
│   ├── VitalsCard.tsx        # Vitals display with animations
│   ├── TimelineEventItem.tsx # Timeline entry component
│   └── ControlsBar.tsx       # Playback controls
├── data/
│   └── scenarios.ts          # All 15 scenario definitions
├── hooks/
│   └── useDemoEngine.ts      # Demo playback engine
├── types.ts                  # TypeScript interfaces
├── App.tsx                   # Main app component
├── main.tsx                  # Entry point
└── index.css                 # Global styles + Tailwind
```

## Scenario Structure

Each scenario includes:
- **6-10 conversation steps** with realistic dialogue
- **Patient profile**: Name, age, conditions
- **Progressive narrative**: Risk escalation or stable monitoring
- **Vitals updates**: Blood pressure, heart rate, weight changes
- **Symptom tracking**: Accumulated symptoms over conversation
- **Timeline events**: Key moments recorded with risk indicators

## Important Notes

- This is a **front-end only demo** with no backend
- No real SMS or external APIs are used
- No PHI (Protected Health Information) is stored
- All data is scripted and defined in TypeScript files

## License

Private - For demonstration purposes only
