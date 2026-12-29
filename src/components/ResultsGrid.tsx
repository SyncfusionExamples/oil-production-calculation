import React, { useRef } from 'react';
import {
  GridComponent,
  ColumnsDirective,
  ColumnDirective,
  Inject,
  Sort,
  Toolbar,
  ExcelExport,
} from '@syncfusion/ej2-react-grids';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import type { ProductionScenario } from '../types/well';

interface ResultsGridProps {
  rows: ProductionScenario[];
  isValid: boolean;
}

export const ResultsGrid: React.FC<ResultsGridProps> = ({ rows, isValid }) => {
  const gridRef = useRef<GridComponent | null>(null);

  const exportToExcel = () => {
    if (!isValid || !gridRef.current) {
      return;
    }
    gridRef.current.excelExport({
      fileName: 'Oil_Well_Productivity_Results.xlsx',
    });
  };

  return (
    <section className="panel" aria-labelledby="results-panel-title">
      <div className="panel-header results-header">
        <div>
          <h2 id="results-panel-title">Pressure Scenario Results</h2>
          <span className="panel-subtitle">
            21 evenly spaced IPR scenarios plus calculated operating point
          </span>
        </div>
        <ButtonComponent
          cssClass="e-success"
          disabled={!isValid || rows.length === 0}
          onClick={exportToExcel}
        >
          Export Excel (.xlsx)
        </ButtonComponent>
      </div>

      <GridComponent
        ref={gridRef}
        id="results-grid"
        dataSource={isValid ? rows : []}
        allowSorting={true}
        allowExcelExport={true}
        height={360}
      >
        <ColumnsDirective>
          <ColumnDirective
            field="scenarioLabel"
            headerText="Scenario"
            width="180"
          />
          <ColumnDirective
            field="reservoirPressurePsi"
            headerText="Reservoir Pressure (psi)"
            format="N2"
            textAlign="Right"
            width="180"
          />
          <ColumnDirective
            field="bottomHolePressurePsi"
            headerText="Bottom-Hole Pressure (psi)"
            format="N2"
            textAlign="Right"
            width="190"
          />
          <ColumnDirective
            field="productivityIndex"
            headerText="Productivity Index (STB/day/psi)"
            format="N2"
            textAlign="Right"
            width="220"
          />
          <ColumnDirective
            field="productionRateStbDay"
            headerText="Production Rate (STB/day)"
            format="N2"
            textAlign="Right"
            width="200"
          />
        </ColumnsDirective>
        <Inject services={[Sort, Toolbar, ExcelExport]} />
      </GridComponent>
    </section>
  );
};
