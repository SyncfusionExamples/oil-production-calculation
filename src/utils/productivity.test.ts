import { describe, expect, it } from 'vitest';
import {
  calculateProductionRate,
  createCurrentOperatingPointRow,
  DEFAULT_WELL_PARAMETERS,
  generatePressureScenarios,
  hasValidationErrors,
  validateWellParameters,
} from './productivity';

describe('productivity calculations', () => {
  it('computes the default worked example (AT-01)', () => {
    const rate = calculateProductionRate(
      DEFAULT_WELL_PARAMETERS.reservoirPressurePsi,
      DEFAULT_WELL_PARAMETERS.bottomHolePressurePsi,
      DEFAULT_WELL_PARAMETERS.productivityIndex,
    );
    expect(rate).toBe(3000);
  });

  it('computes rate at Pwf=1000 psi (AT-02)', () => {
    expect(calculateProductionRate(3000, 1000, 2)).toBe(4000);
  });

  it('computes rate at Pwf=Pr (AT-03) and Pwf=0 (AT-04)', () => {
    expect(calculateProductionRate(3000, 3000, 2)).toBe(0);
    expect(calculateProductionRate(3000, 0, 2)).toBe(6000);
  });

  it('computes rate when J=3 (AT-05)', () => {
    expect(calculateProductionRate(3000, 1500, 3)).toBe(4500);
  });

  it('never returns negative, NaN, or Infinity', () => {
    expect(calculateProductionRate(3000, 3500, 2)).toBe(0);
    expect(calculateProductionRate(-100, 0, 2)).toBe(0);
    expect(calculateProductionRate(3000, 1500, -1)).toBe(0);
    expect(calculateProductionRate(Number.NaN, 1500, 2)).toBe(0);
    expect(calculateProductionRate(3000, Number.POSITIVE_INFINITY, 2)).toBe(0);
  });

  it('generates 21 evenly spaced scenarios from 0 to Pr inclusive', () => {
    const scenarios = generatePressureScenarios(3000, 2);
    expect(scenarios).toHaveLength(21);
    expect(scenarios[0].bottomHolePressurePsi).toBe(0);
    expect(scenarios[0].productionRateStbDay).toBe(6000);
    expect(scenarios[20].bottomHolePressurePsi).toBe(3000);
    expect(scenarios[20].productionRateStbDay).toBe(0);
  });

  it('validates invalid Pr, Pwf > Pr, and negative J (AT-06)', () => {
    const invalidPwf = validateWellParameters({
      reservoirPressurePsi: 3000,
      bottomHolePressurePsi: 3200,
      productivityIndex: 2,
    });
    expect(hasValidationErrors(invalidPwf)).toBe(true);
    expect(invalidPwf.bottomHolePressurePsi).toBeDefined();

    const invalidJ = validateWellParameters({
      reservoirPressurePsi: 3000,
      bottomHolePressurePsi: 1500,
      productivityIndex: -2,
    });
    expect(hasValidationErrors(invalidJ)).toBe(true);
    expect(invalidJ.productivityIndex).toBeDefined();
  });

  it('creates a clearly labeled current operating point row', () => {
    const row = createCurrentOperatingPointRow(DEFAULT_WELL_PARAMETERS);
    expect(row.scenarioLabel).toBe('Current operating point');
    expect(row.productionRateStbDay).toBe(3000);
    expect(row.isCurrentOperatingPoint).toBe(true);
  });
});
