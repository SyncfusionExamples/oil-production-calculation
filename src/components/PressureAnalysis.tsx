import React from 'react';
import { SliderComponent } from '@syncfusion/ej2-react-inputs';
import { formatEngineeringNumber } from '../utils/productivity';

interface PressureAnalysisProps {
  reservoirPressurePsi: number;
  bottomHolePressurePsi: number;
  productionRateStbDay: number;
  isValid: boolean;
  onSliderChange: (pwf: number) => void;
}

export const PressureAnalysis: React.FC<PressureAnalysisProps> = ({
  reservoirPressurePsi,
  bottomHolePressurePsi,
  productionRateStbDay,
  isValid,
  onSliderChange,
}) => {
  const safeMax = reservoirPressurePsi > 0 ? reservoirPressurePsi : 3000;
  const clampedValue = Math.min(Math.max(bottomHolePressurePsi, 0), safeMax);
  const step = Math.max(1, Math.round(safeMax / 60));
  const drawdownPsi = Math.max(0, safeMax - clampedValue);
  const drawdownPct = safeMax > 0 ? (drawdownPsi / safeMax) * 100 : 0;

  return (
    <section className="panel" aria-labelledby="interactive-panel-title">
      <div className="panel-header">
        <div className="panel-title-row">
          <h2 id="interactive-panel-title">Interactive Pressure Analysis</h2>
          <span className="live-pill">
            <span className="live-dot" aria-hidden="true" />
            Live Telemetry
          </span>
        </div>
        <span className="panel-subtitle">
          Adjust bottom-hole flowing pressure (0 to {formatEngineeringNumber(safeMax, 0)} psi)
        </span>
      </div>

      <div className="kpi-grid" aria-live="polite">
        <div className="rate-kpi rate-kpi-primary">
          <span className="rate-kpi-label">Oil Production Rate (Q)</span>
          <strong className="rate-kpi-value">
            {isValid ? `${formatEngineeringNumber(productionRateStbDay)}` : '—'}
            <span className="rate-kpi-unit"> STB/day</span>
          </strong>
          <span className="rate-kpi-note">
            At Pwf = {formatEngineeringNumber(clampedValue)} psi
          </span>
        </div>

        <div className="rate-kpi">
          <span className="rate-kpi-label">Pressure Drawdown (ΔP)</span>
          <strong className="rate-kpi-value">
            {isValid ? `${formatEngineeringNumber(drawdownPsi)}` : '—'}
            <span className="rate-kpi-unit"> psi</span>
          </strong>
          <span className="rate-kpi-note">
            {isValid ? `${formatEngineeringNumber(drawdownPct, 1)}% of Pr` : 'Invalid inputs'}
          </span>
        </div>
      </div>

      <div className="slider-container">
        <div className="slider-labels">
          <span>0 psi (Max drawdown)</span>
          <span>Pwf: {formatEngineeringNumber(clampedValue)} psi</span>
          <span>{formatEngineeringNumber(safeMax, 0)} psi (Pr)</span>
        </div>
        <SliderComponent
          id="pwf-slider"
          min={0}
          max={safeMax}
          step={step}
          value={clampedValue}
          tooltip={{ isVisible: true, placement: 'Before', showOn: 'Auto' }}
          ticks={{ placement: 'After', largeStep: Math.max(1, Math.round(safeMax / 4)), showSmallTicks: false }}
          change={(args) => {
            if (typeof args.value === 'number') {
              onSliderChange(args.value);
            }
          }}
        />
      </div>
    </section>
  );
};
