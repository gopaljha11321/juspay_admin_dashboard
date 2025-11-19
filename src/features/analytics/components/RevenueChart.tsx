import type { RevenueData } from "../types";
import { formatCurrency } from "../utils/format.utils";
import { ANALYTICS_LABELS } from "../constants/analytics.constants";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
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
  const maxYValue = Math.ceil(maxValue / 10) * 10;

  const chartData = data.map((item) => ({
    month: item.month,
    currentWeek: item.currentWeek,
    previousWeek: item.previousWeek,
  }));

  const splitIndex = Math.floor(data.length / 2);

  const solidData = chartData.slice(0, splitIndex + 1);

  const dashedData = chartData.slice(splitIndex);

  const YAxisFormatter = (value: number) => (value <= 0 ? "0" : `${value}M`);

  return (
    <div className="chart-card">
      <div className="header-container">
        <div className="title-legend">
          <div className="revenue-title">{ANALYTICS_LABELS.REVENUE_CHART}</div>
          <div className="legend-item">
            <span className="dot-black"></span>
            {ANALYTICS_LABELS.CURRENT_WEEK}{" "}
            <span style={{ fontWeight: 700 }}>
              {formatCurrency(currentWeekRevenue)}
            </span>
          </div>
          <div className="legend-item">
            <span className="dot-blue"></span>
            {ANALYTICS_LABELS.PREVIOUS_WEEK}{" "}
            <span style={{ fontWeight: 700 }}>
              {formatCurrency(previousWeekRevenue)}
            </span>
          </div>
        </div>
      </div>
      <div className="chart-area">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 10, bottom: 5 }}
          >
            <CartesianGrid
              stroke="var(--color-gray-200)"
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              padding={{ left: 20, right: 20 }}
              style={{ fontSize: "14px", fill: "var(--color-gray-600)" }}
            />
            <YAxis
              tickFormatter={YAxisFormatter}
              domain={[0, maxYValue]}
              axisLine={false}
              tickLine={false}
              style={{ fontSize: "14px", fill: "var(--color-gray-500)" }}
              orientation="left"
              tickCount={4}
            />
            <Line
              type="natural"
              dataKey="previousWeek"
              stroke="var(--color-chart-line-light)"
              strokeWidth={3}
              dot={false}
              activeDot={false}
              isAnimationActive={true}
            />
            <Line
              type="natural"
              dataKey="currentWeek"
              stroke="var(--brand-color)"
              strokeWidth={3}
              dot={false}
              activeDot={false}
              data={solidData}
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
