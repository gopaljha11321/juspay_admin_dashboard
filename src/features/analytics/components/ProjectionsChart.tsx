import type { ProjectionActualData } from "../types";
import { formatLargeNumber } from "../utils/format.utils";
import "../styles/ProjectionsChart.css";

type ProjectionsChartProps = {
  data: ProjectionActualData[];
};

export const ProjectionsChart = ({ data }: ProjectionsChartProps) => {
  const maxValue = Math.max(
    ...data.map((d) => Math.max(d.projection, d.actual))
  );

  return (
    <div className="projections-chart">
      <h3 className="projections-chart__title">Projections vs Actuals</h3>
      <div className="projections-chart__content">
        <div className="projections-chart__y-axis">
          <span className="projections-chart__y-label">30M</span>
          <span className="projections-chart__y-label">20M</span>
          <span className="projections-chart__y-label">10M</span>
          <span className="projections-chart__y-label">0</span>
        </div>
        <div className="projections-chart__bars">
          {data.map((item) => (
            <div key={item.month} className="projections-chart__bar-group">
              <div className="projections-chart__bars-container">
                <div
                  className="projections-chart__bar projections-chart__bar--projection"
                  style={{
                    height: `${(item.projection / maxValue) * 100}%`,
                  }}
                  title={`${item.month} Projection: ${formatLargeNumber(item.projection)}`}
                />
                <div
                  className="projections-chart__bar projections-chart__bar--actual"
                  style={{
                    height: `${(item.actual / maxValue) * 100}%`,
                  }}
                  title={`${item.month} Actual: ${formatLargeNumber(item.actual)}`}
                />
              </div>
              <span className="projections-chart__x-label">{item.month}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

