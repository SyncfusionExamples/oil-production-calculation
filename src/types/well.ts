export interface WellParameters {
  reservoirPressurePsi: number;
  bottomHolePressurePsi: number;
  productivityIndex: number;
}

export interface ValidationErrors {
  reservoirPressurePsi?: string;
  bottomHolePressurePsi?: string;
  productivityIndex?: string;
}

export interface ProductionScenario {
  scenarioId: string;
  scenarioLabel: string;
  reservoirPressurePsi: number;
  bottomHolePressurePsi: number;
  productivityIndex: number;
  productionRateStbDay: number;
  isCurrentOperatingPoint?: boolean;
}

export interface ChartDataPoint {
  bottomHolePressurePsi: number;
  productionRateStbDay: number;
  label?: string;
}
