import { useMemo, useState } from 'react';
import './styles/app.css';
import { WellParameterForm } from './components/WellParameterForm';
import { PressureAnalysis } from './components/PressureAnalysis';
import { ProductionChart } from './components/ProductionChart';
import { ResultsGrid } from './components/ResultsGrid';
import type { ProductionScenario, WellParameters } from './types/well';
import {
  calculateProductionRate,
  createCurrentOperatingPointRow,
  DEFAULT_WELL_PARAMETERS,
  generatePressureScenarios,
  hasValidationErrors,
  validateWellParameters,
} from './utils/productivity';

export function App() {
  const [reservoirPressure, setReservoirPressure] = useState<number>(
    DEFAULT_WELL_PARAMETERS.reservoirPressurePsi,
  );
  const [bottomHolePressure, setBottomHolePressure] = useState<number>(
    DEFAULT_WELL_PARAMETERS.bottomHolePressurePsi,
  );
  const [productivityIndex, setProductivityIndex] = useState<number>(
    DEFAULT_WELL_PARAMETERS.productivityIndex,
  );
  const [recordedOperatingPoint, setRecordedOperatingPoint] =
    useState<ProductionScenario>(() =>
      createCurrentOperatingPointRow(DEFAULT_WELL_PARAMETERS),
    );

  const parameters: WellParameters = useMemo(
    () => ({
      reservoirPressurePsi: reservoirPressure,
      bottomHolePressurePsi: bottomHolePressure,
      productivityIndex,
    }),
    [reservoirPressure, bottomHolePressure, productivityIndex],
  );

  const errors = useMemo(() => validateWellParameters(parameters), [parameters]);
  const isValid = !hasValidationErrors(errors);

  const currentProductionRate = useMemo(
    () =>
      calculateProductionRate(
        reservoirPressure,
        bottomHolePressure,
        productivityIndex,
      ),
    [reservoirPressure, bottomHolePressure, productivityIndex],
  );

  const scenarios = useMemo(
    () =>
      isValid
        ? generatePressureScenarios(reservoirPressure, productivityIndex)
        : [],
    [isValid, reservoirPressure, productivityIndex],
  );

  const gridRows = useMemo(() => {
    if (!isValid) {
      return [];
    }
    return [recordedOperatingPoint, ...scenarios];
  }, [isValid, recordedOperatingPoint, scenarios]);

  const handleReservoirPressureChange = (nextPr: number) => {
    setReservoirPressure(nextPr);
    if (Number.isFinite(nextPr) && nextPr > 0 && bottomHolePressure > nextPr) {
      setBottomHolePressure(nextPr);
    }
  };

  const handleCalculate = () => {
    if (!isValid) {
      return;
    }
    setRecordedOperatingPoint(createCurrentOperatingPointRow(parameters));
  };

  const handleReset = () => {
    setReservoirPressure(DEFAULT_WELL_PARAMETERS.reservoirPressurePsi);
    setBottomHolePressure(DEFAULT_WELL_PARAMETERS.bottomHolePressurePsi);
    setProductivityIndex(DEFAULT_WELL_PARAMETERS.productivityIndex);
    setRecordedOperatingPoint(
      createCurrentOperatingPointRow(DEFAULT_WELL_PARAMETERS),
    );
  };

  return (
    <div className="app-shell e-dark-mode">
      <header className="app-header">
        <div className="header-top">
          <div>
            <div className="header-badges">
              <span className="badge badge-primary">IPR Linear Model</span>
              <span className="badge badge-live">
                <span className="live-dot" aria-hidden="true" />
                Real-Time Calculation
              </span>
            </div>
            <h1>Oil Well Productivity Analysis</h1>
          </div>
          <div className="header-meta">
            <span className="meta-label">Formula</span>
            <code className="meta-code">Q = J × (Pr − Pwf)</code>
          </div>
        </div>
        <p className="poc-disclaimer">
          Illustrative single-phase linear inflow performance POC for educational
          engineering analysis. Not a validated reservoir simulator.
        </p>
      </header>

      <main className="app-main">
        <div className="top-grid">
          <WellParameterForm
            parameters={parameters}
            errors={errors}
            isValid={isValid}
            onReservoirPressureChange={handleReservoirPressureChange}
            onBottomHolePressureChange={setBottomHolePressure}
            onProductivityIndexChange={setProductivityIndex}
            onCalculate={handleCalculate}
            onReset={handleReset}
          />

          <PressureAnalysis
            reservoirPressurePsi={reservoirPressure}
            bottomHolePressurePsi={bottomHolePressure}
            productionRateStbDay={currentProductionRate}
            isValid={isValid}
            onSliderChange={(nextPressure) => {
              setBottomHolePressure(nextPressure);
              const nextParameters = { ...parameters, bottomHolePressurePsi: nextPressure };
              if (!hasValidationErrors(validateWellParameters(nextParameters))) {
                setRecordedOperatingPoint(createCurrentOperatingPointRow(nextParameters));
              }
            }}
          />
        </div>

        <ProductionChart
          scenarios={scenarios}
          currentPoint={{
            bottomHolePressurePsi: bottomHolePressure,
            productionRateStbDay: currentProductionRate,
          }}
          isValid={isValid}
        />

        <ResultsGrid rows={gridRows} isValid={isValid} />
      </main>
    </div>
  );
}

export default App;
