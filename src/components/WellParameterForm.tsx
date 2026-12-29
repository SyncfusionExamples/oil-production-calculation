import React from 'react';
import { NumericTextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import type { ValidationErrors, WellParameters } from '../types/well';

interface WellParameterFormProps {
  parameters: WellParameters;
  errors: ValidationErrors;
  isValid: boolean;
  onReservoirPressureChange: (value: number) => void;
  onBottomHolePressureChange: (value: number) => void;
  onProductivityIndexChange: (value: number) => void;
  onCalculate: () => void;
  onReset: () => void;
}

export const WellParameterForm: React.FC<WellParameterFormProps> = ({
  parameters,
  errors,
  isValid,
  onReservoirPressureChange,
  onBottomHolePressureChange,
  onProductivityIndexChange,
  onCalculate,
  onReset,
}) => {
  return (
    <section className="panel" aria-labelledby="input-panel-title">
      <div className="panel-header">
        <h2 id="input-panel-title">Well Parameters</h2>
        <span className="panel-subtitle">Linear IPR model: Q = J × (Pr − Pwf)</span>
      </div>

      <div className="form-grid">
        <div className="field-group">
          <label htmlFor="reservoir-pressure">Reservoir Pressure (Pr)</label>
          <NumericTextBoxComponent
            id="reservoir-pressure"
            value={parameters.reservoirPressurePsi}
            min={0}
            step={50}
            format="n2"
            decimals={2}
            placeholder="e.g. 3000"
            aria-label="Reservoir Pressure in psi"
            change={(args) => {
              const nextValue = typeof args.value === 'number' ? args.value : Number.NaN;
              onReservoirPressureChange(nextValue);
            }}
          />
          {errors.reservoirPressurePsi && (
            <p className="field-error" role="alert">
              {errors.reservoirPressurePsi}
            </p>
          )}
        </div>

        <div className="field-group">
          <label htmlFor="bottom-hole-pressure">
            Bottom-Hole Flowing Pressure (Pwf)
          </label>
          <NumericTextBoxComponent
            id="bottom-hole-pressure"
            value={parameters.bottomHolePressurePsi}
            min={0}
            max={
              parameters.reservoirPressurePsi > 0
                ? parameters.reservoirPressurePsi
                : undefined
            }
            step={50}
            format="n2"
            decimals={2}
            placeholder="e.g. 1500"
            aria-label="Bottom-Hole Flowing Pressure in psi"
            change={(args) => {
              const nextValue = typeof args.value === 'number' ? args.value : Number.NaN;
              onBottomHolePressureChange(nextValue);
            }}
          />
          {errors.bottomHolePressurePsi && (
            <p className="field-error" role="alert">
              {errors.bottomHolePressurePsi}
            </p>
          )}
        </div>

        <div className="field-group">
          <label htmlFor="productivity-index">
            Productivity Index (J)
          </label>
          <NumericTextBoxComponent
            id="productivity-index"
            value={parameters.productivityIndex}
            min={0}
            step={0.1}
            format="n2"
            decimals={2}
            placeholder="e.g. 2"
            aria-label="Productivity Index in STB per day per psi"
            change={(args) => {
              const nextValue = typeof args.value === 'number' ? args.value : Number.NaN;
              onProductivityIndexChange(nextValue);
            }}
          />
          {errors.productivityIndex && (
            <p className="field-error" role="alert">
              {errors.productivityIndex}
            </p>
          )}
        </div>
      </div>

      <div className="button-row">
        <ButtonComponent
          cssClass="e-primary"
          disabled={!isValid}
          onClick={onCalculate}
        >
          Calculate
        </ButtonComponent>
        <ButtonComponent cssClass="e-outline" onClick={onReset}>
          Reset
        </ButtonComponent>
      </div>
    </section>
  );
};
