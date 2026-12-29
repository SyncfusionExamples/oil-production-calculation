import React from 'react';
import {
  ChartComponent,
  SeriesCollectionDirective,
  SeriesDirective,
  Inject,
  LineSeries,
  ScatterSeries,
  Tooltip,
  Legend,
} from '@syncfusion/ej2-react-charts';
import type { ChartDataPoint, ProductionScenario } from '../types/well';
import { formatEngineeringNumber } from '../utils/productivity';

interface ProductionChartProps {
  scenarios: ProductionScenario[];
  currentPoint: ChartDataPoint;
  isValid: boolean;
}

export const ProductionChart: React.FC<ProductionChartProps> = ({
  scenarios,
  currentPoint,
  isValid,
}) => {
  const curveData: ChartDataPoint[] = scenarios.map((s) => ({
    bottomHolePressurePsi: s.bottomHolePressurePsi,
    productionRateStbDay: s.productionRateStbDay,
  }));

  const operatingPointData: ChartDataPoint[] = isValid ? [currentPoint] : [];

  return (
    <section className="panel" aria-labelledby="chart-panel-title">
      <div className="panel-header">
        <h2 id="chart-panel-title">Inflow Performance Relationship (IPR)</h2>
        <span className="panel-subtitle">
          Production rate (STB/day) vs. bottom-hole pressure (psi)
        </span>
      </div>

      {!isValid ? (
        <div className="empty-state">
          Enter valid well parameters to render the IPR curve.
        </div>
      ) : (
        <ChartComponent
          id="ipr-chart"
          height="360px"
          background="transparent"
          primaryXAxis={{
            valueType: 'Double',
            title: 'Bottom-Hole Flowing Pressure, Pwf (psi)',
            labelFormat: 'n0',
            minimum: 0,
            titleStyle: { color: '#94a3b8' },
            labelStyle: { color: '#cbd5e1' },
            majorGridLines: { color: 'rgba(148, 163, 184, 0.14)' },
          }}
          primaryYAxis={{
            valueType: 'Double',
            title: 'Oil Production Rate, Q (STB/day)',
            labelFormat: 'n0',
            minimum: 0,
            titleStyle: { color: '#94a3b8' },
            labelStyle: { color: '#cbd5e1' },
            majorGridLines: { color: 'rgba(148, 163, 184, 0.14)' },
          }}
          tooltip={{
            enable: true,
            format: '${series.name}<br/>Pwf: ${point.x} psi<br/>Q: ${point.y} STB/day',
          }}
          legendSettings={{
            visible: true,
            position: 'Top',
            textStyle: { color: '#e2e8f0' },
          }}
        >
          <Inject services={[LineSeries, ScatterSeries, Tooltip, Legend]} />
          <SeriesCollectionDirective>
            <SeriesDirective
              dataSource={curveData}
              xName="bottomHolePressurePsi"
              yName="productionRateStbDay"
              name="IPR curve"
              type="Line"
              width={3}
              fill="#38bdf8"
            />
            <SeriesDirective
              dataSource={operatingPointData}
              xName="bottomHolePressurePsi"
              yName="productionRateStbDay"
              name={`Operating point (${formatEngineeringNumber(currentPoint.bottomHolePressurePsi, 0)} psi, ${formatEngineeringNumber(currentPoint.productionRateStbDay, 0)} STB/d)`}
              type="Scatter"
              fill="#f97316"
              marker={{
                width: 12,
                height: 12,
                shape: 'Circle',
                border: { width: 2, color: '#ffffff' },
              }}
            />
          </SeriesCollectionDirective>
        </ChartComponent>
      )}
    </section>
  );
};
