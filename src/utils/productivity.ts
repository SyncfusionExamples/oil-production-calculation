import type {
  ProductionScenario,
  ValidationErrors,
  WellParameters,
} from '../types/well';

export const DEFAULT_WELL_PARAMETERS: WellParameters = {
  reservoirPressurePsi: 3000,
  bottomHolePressurePsi: 1500,
  productivityIndex: 2,
};

export const SCENARIO_POINT_COUNT = 21;

export function validateWellParameters(params: WellParameters): ValidationErrors {
  const errors: ValidationErrors = {};
  const { reservoirPressurePsi, bottomHolePressurePsi, productivityIndex } = params;

  if (!Number.isFinite(reservoirPressurePsi) || reservoirPressurePsi <= 0) {
    errors.reservoirPressurePsi = 'Reservoir pressure (Pr) must be greater than 0 psi.';
  }

  if (!Number.isFinite(productivityIndex) || productivityIndex <= 0) {
    errors.productivityIndex = 'Productivity index (J) must be greater than 0 STB/day/psi.';
  }

  if (!Number.isFinite(bottomHolePressurePsi) || bottomHolePressurePsi < 0) {
    errors.bottomHolePressurePsi = 'Bottom-hole pressure (Pwf) must be 0 psi or greater.';
  } else if (
    Number.isFinite(reservoirPressurePsi) &&
    reservoirPressurePsi > 0 &&
    bottomHolePressurePsi > reservoirPressurePsi
  ) {
    errors.bottomHolePressurePsi = `Bottom-hole pressure (Pwf) cannot exceed reservoir pressure (${reservoirPressurePsi} psi).`;
  }

  return errors;
}

export function hasValidationErrors(errors: ValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function calculateProductionRate(
  reservoirPressurePsi: number,
  bottomHolePressurePsi: number,
  productivityIndex: number,
): number {
  if (
    !Number.isFinite(reservoirPressurePsi) ||
    !Number.isFinite(bottomHolePressurePsi) ||
    !Number.isFinite(productivityIndex) ||
    reservoirPressurePsi <= 0 ||
    productivityIndex <= 0 ||
    bottomHolePressurePsi < 0 ||
    bottomHolePressurePsi > reservoirPressurePsi
  ) {
    return 0;
  }

  const rate = productivityIndex * (reservoirPressurePsi - bottomHolePressurePsi);
  if (!Number.isFinite(rate) || rate < 0) {
    return 0;
  }
  return rate;
}

export function generatePressureScenarios(
  reservoirPressurePsi: number,
  productivityIndex: number,
  pointCount: number = SCENARIO_POINT_COUNT,
): ProductionScenario[] {
  if (
    !Number.isFinite(reservoirPressurePsi) ||
    !Number.isFinite(productivityIndex) ||
    reservoirPressurePsi <= 0 ||
    productivityIndex <= 0 ||
    pointCount < 2
  ) {
    return [];
  }

  const step = reservoirPressurePsi / (pointCount - 1);
  return Array.from({ length: pointCount }, (_, index) => {
    const pwf = index === pointCount - 1 ? reservoirPressurePsi : step * index;
    const rate = calculateProductionRate(
      reservoirPressurePsi,
      pwf,
      productivityIndex,
    );

    const drawdownPct = Math.round(((reservoirPressurePsi - pwf) / reservoirPressurePsi) * 100);
    let scenarioLabel = `Drawdown ${drawdownPct}% (${Math.round(pwf)} psi)`;
    if (index === 0) {
      scenarioLabel = 'Absolute Open Flow (AOF)';
    } else if (index === pointCount - 1) {
      scenarioLabel = 'Static Shut-in (Pwf = Pr)';
    } else if (drawdownPct === 50) {
      scenarioLabel = 'Mid-Drawdown (50% Pr)';
    }

    return {
      scenarioId: `scenario-${index + 1}`,
      scenarioLabel,
      reservoirPressurePsi,
      bottomHolePressurePsi: pwf,
      productivityIndex,
      productionRateStbDay: rate,
    };
  });
}

export function createCurrentOperatingPointRow(
  params: WellParameters,
): ProductionScenario {
  const rate = calculateProductionRate(
    params.reservoirPressurePsi,
    params.bottomHolePressurePsi,
    params.productivityIndex,
  );

  return {
    scenarioId: 'current-operating-point',
    scenarioLabel: 'Current operating point',
    reservoirPressurePsi: params.reservoirPressurePsi,
    bottomHolePressurePsi: params.bottomHolePressurePsi,
    productivityIndex: params.productivityIndex,
    productionRateStbDay: rate,
    isCurrentOperatingPoint: true,
  };
}

export function formatEngineeringNumber(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) {
    return '0.00';
  }
  return value.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}
