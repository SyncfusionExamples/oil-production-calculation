# Oil Well Productivity Analysis

A browser-based React and TypeScript proof of concept for estimating oil well production using a simplified linear Inflow Performance Relationship (IPR). The application combines live pressure calculations, an interactive Pwf slider, an IPR chart, scenario data, and Excel export.

## Features

- Calculate oil production rate from reservoir pressure, bottom-hole flowing pressure, and productivity index.
- Adjust Pwf interactively and see production rate and pressure drawdown update immediately.
- View the linear IPR curve with the current operating point highlighted.
- Compare 21 evenly spaced pressure scenarios from 0 psi to reservoir pressure.
- Validate engineering inputs and prevent calculations with invalid values.
- Sort and export pressure scenario results to an `.xlsx` file.
- Use a responsive dark interface built with Syncfusion React components.

## Linear IPR Model

The application uses the simplified single-phase linear inflow equation:

```text
Q = J × (Pr − Pwf)
```

Where:

| Symbol | Name | Unit | Description |
| --- | --- | --- | --- |
| `Q` | Oil production rate | STB/day | Estimated volumetric oil production |
| `J` | Productivity index | STB/day/psi | Production per unit pressure drawdown |
| `Pr` | Reservoir pressure | psi | Static reservoir pressure |
| `Pwf` | Bottom-hole flowing pressure | psi | Flowing pressure at the bottom of the well |
| `ΔP` | Pressure drawdown | psi | `Pr − Pwf` |

The implemented defaults are:

- Reservoir pressure (`Pr`): 3000 psi
- Bottom-hole flowing pressure (`Pwf`): 1500 psi
- Productivity index (`J`): 2 STB/day/psi

The default production rate is therefore:

```text
Q = 2 × (3000 − 1500) = 3000 STB/day
```

At Pwf equal to reservoir pressure, the calculated rate is 0 STB/day. At Pwf equal to 0 psi, the model represents the theoretical absolute open flow (AOF) for the selected pressure range.

## Application Workflow

1. Enter reservoir pressure, bottom-hole flowing pressure, and productivity index in the **Well Parameters** panel.
2. The application validates the values:
   - Reservoir pressure must be greater than 0 psi.
   - Productivity index must be greater than 0 STB/day/psi.
   - Bottom-hole flowing pressure must be between 0 psi and reservoir pressure.
   - If reservoir pressure changes below the current Pwf, Pwf is adjusted to the new reservoir pressure.
3. Select **Calculate** to record the current operating point.
4. Use the pressure slider to explore Pwf values from 0 to Pr.
5. Review the live KPI values, IPR chart, and scenario table.
6. Select **Export Excel (.xlsx)** to download the result table.

## Interface

### Well Parameters

Numeric inputs for Pr, Pwf, and J. Invalid values display inline validation messages and disable calculation.

### Interactive Pressure Analysis

Displays:

- Current oil production rate in STB/day.
- Pressure drawdown in psi.
- Drawdown as a percentage of reservoir pressure.
- A slider for changing Pwf.

### IPR Chart

Uses a Syncfusion chart to plot:

- Bottom-hole flowing pressure on the x-axis.
- Oil production rate on the y-axis.
- A linear IPR curve.
- A highlighted scatter point for the current operating condition.

The chart includes tooltips and a legend.

### Pressure Scenario Results

The grid contains the recorded current operating point followed by 21 calculated IPR scenarios. The scenarios use evenly spaced Pwf values:

```text
Pwf = 0, Pr/20, 2Pr/20, ..., Pr
```

Special labels include:

- Absolute Open Flow (AOF) at Pwf = 0 psi.
- Mid-Drawdown at 50% drawdown.
- Static Shut-in at Pwf = Pr.
- Current operating point for the recorded Calculate action.

## Technology Stack

- React 19
- TypeScript
- Vite 8
- Vitest
- Syncfusion EJ2 React components
  - Buttons
  - Charts
  - Grid
  - Inputs
- Syncfusion Tailwind 3 theme

## Prerequisites

- Node.js 20 or later is recommended.
- npm 10 or later is recommended.

## Installation

From the project root:

```bash
npm install
```

## Running the Application

Start the Vite development server:

```bash
npm run dev
```

Open the URL printed by Vite, typically `http://localhost:5173/oil-production-calculation/`.

## Syncfusion Theme

The Tailwind 3 theme is registered in `src/main.tsx`:

```ts
import '@syncfusion/ej2-tailwind3-theme/styles/tailwind3.css';
```

## Project Structure

```text
src/
├── App.tsx                         # Main state and application composition
├── main.tsx                        # React entry point and Syncfusion setup
├── components/
│   ├── WellParameterForm.tsx       # Parameter inputs and actions
│   ├── PressureAnalysis.tsx        # Live KPIs and Pwf slider
│   ├── ProductionChart.tsx         # IPR line chart and operating point
│   └── ResultsGrid.tsx             # Scenario table and Excel export
├── styles/
│   └── app.css                     # Application layout and dark theme
├── types/
│   └── well.ts                     # Shared well and scenario types
└── utils/
    ├── productivity.ts             # Validation and calculation logic
    └── productivity.test.ts        # Calculation unit tests
```

## Calculation Behavior

The calculation and scenario logic is centralized in `src/utils/productivity.ts`.

- `validateWellParameters` validates the three input values.
- `calculateProductionRate` applies `Q = J × (Pr − Pwf)` and guards against invalid or negative results.
- `generatePressureScenarios` creates 21 evenly spaced pressure scenarios.
- `createCurrentOperatingPointRow` creates the recorded operating-point row.
- `formatEngineeringNumber` provides locale-aware two-decimal formatting by default.


## Model Limitations

This proof of concept assumes:

- A constant productivity index `J`.
- A linear, single-phase inflow relationship.
- Constant reservoir pressure.
- No pressure-dependent changes to fluid properties.
- No multiphase oil, gas, or water flow.
- No IPR curvature, relative permeability effects, or Vogel-type behavior.
- No skin factor or completion damage.
- No sand, gas breakthrough, hydrate, scaling, or mechanical constraints.
- No artificial lift capacity or surface-network constraints.
- No transient flow or reservoir depletion.
- No real-time well instrumentation or data integration.

The 0 psi Pwf endpoint is a theoretical model boundary. It may not represent a physically achievable flowing bottom-hole pressure.