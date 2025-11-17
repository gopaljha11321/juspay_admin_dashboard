import type { RevenueData } from "../types";
import { formatCurrency } from "../utils/format.utils";
import { ANALYTICS_LABELS } from "../constants/analytics.constants";
import "../styles/RevenueChart.css";

type RevenueChartProps = {
  data: RevenueData[];
  currentWeekRevenue: number;
  previousWeekRevenue: number;
};

export const RevenueChart = ({
  data,
  currentWeekRevenue,
  previousWeekRevenue,
}: RevenueChartProps) => {
  const maxValue = Math.max(
    ...data.flatMap((d) => [d.currentWeek, d.previousWeek])
  );

  return (
    <div className="revenue-chart">
      <div className="revenue-chart__header">
        <h3 className="revenue-chart__title">{ANALYTICS_LABELS.REVENUE_CHART}</h3>
        <div className="revenue-chart__legend">
          <div className="revenue-chart__legend-item">
            <span className="revenue-chart__legend-dot revenue-chart__legend-dot--current"></span>
            <span className="revenue-chart__legend-label">
              {ANALYTICS_LABELS.CURRENT_WEEK}
            </span>
            <span className="revenue-chart__legend-value">
              {formatCurrency(currentWeekRevenue)}
            </span>
          </div>
          <div className="revenue-chart__legend-item">
            <span className="revenue-chart__legend-dot revenue-chart__legend-dot--previous"></span>
            <span className="revenue-chart__legend-label">
              {ANALYTICS_LABELS.PREVIOUS_WEEK}
            </span>
            <span className="revenue-chart__legend-value">
              {formatCurrency(previousWeekRevenue)}
            </span>
          </div>
        </div>
      </div>
      <div className="revenue-chart__content">
        <div className="revenue-chart__y-axis">
          <span className="revenue-chart__y-label">30M</span>
          <span className="revenue-chart__y-label">20M</span>
          <span className="revenue-chart__y-label">10M</span>
          <span className="revenue-chart__y-label">0</span>
        </div>
        <div className="revenue-chart__lines">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 600 200"
            preserveAspectRatio="none"
          >
            {/* Current Week Line */}
            <polyline
              className="revenue-chart__line revenue-chart__line--current"
              points={data
                .map((d, i) => {
                  const x = (i / (data.length - 1)) * 600;
                  const y = 200 - (d.currentWeek / maxValue) * 180;
                  return `${x},${y}`;
                })
                .join(" ")}
            />
            {/* Current Week Dashed Projection */}
            <polyline
              className="revenue-chart__line revenue-chart__line--dashed"
              points={data
                .slice(Math.floor(data.length / 2))
                .map((d, i, arr) => {
                  const startIndex = Math.floor(data.length / 2);
                  const x = ((i + startIndex) / (data.length - 1)) * 600;
                  const y = 200 - (d.currentWeek / maxValue) * 180 - 20;
                  return `${x},${y}`;
                })
                .join(" ")}
            />
            {/* Previous Week Line */}
            <polyline
              className="revenue-chart__line revenue-chart__line--previous"
              points={data
                .map((d, i) => {
                  const x = (i / (data.length - 1)) * 600;
                  const y = 200 - (d.previousWeek / maxValue) * 180;
                  return `${x},${y}`;
                })
                .join(" ")}
            />
          </svg>
          <div className="revenue-chart__x-axis">
            {data.map((item, index) => (
              <span key={index} className="revenue-chart__x-label">
                {item.month}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

