import type { ProjectionActualData } from "../types";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "../styles/ProjectionsChart.css";

type ProjectionsChartProps = {
  data?: ProjectionActualData[];
};

export const ProjectionsChart = ({ data = [] }: ProjectionsChartProps) => {
  const chartData = data.map((item) => ({
    month: item.month,
    valueA: item.actual / 1000000,
    valueB: (item.projection - item.actual) / 1000000,
  }));

  const YAxisFormatter = (value: number) => `${value}M`;

  const CustomTooltip = ({
    active,
    payload,
    label,
  }: {
    active?: boolean;
    payload?: any;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      const total = payload[0].value + payload[1].value;

      return (
        <div className="tooltip-box">
          <p className="tooltip-title">{label}</p>
          <p>
            Total:{" "}
            <span className="tooltip-total-value">{total.toFixed(2)}M</span>
          </p>
          <p className="series-b-color">Series B: {payload[1].value}M</p>
          <p className="series-a-color">Series A: {payload[0].value}M</p>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="projections-chart">
      <h3 className="projections-chart__title">Projections vs Actuals</h3>
      <ResponsiveContainer width="100%" height={160}>
        <BarChart
          data={chartData}
          barSize={20}
          margin={{ top: 10, right: 30, left: 10, bottom: 5 }}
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
            domain={[0, 30]}
            axisLine={false}
            tickLine={false}
            style={{ fontSize: "14px", fill: "var(--color-gray-500)" }}
            orientation="left"
            tickCount={4}
          />

          <Tooltip
            content={<CustomTooltip />}
            cursor={{ fill: "var(--color-gray-100)", opacity: 0.5 }}
          />

          <Bar
            dataKey="valueA"
            stackId="a"
            fill="var(--bar-chart-bg-color-0)"
            isAnimationActive={true}
          />

          <Bar
            dataKey="valueB"
            stackId="a"
            fill="var(--bar-chart-bg-color-1)"
            radius={[4, 4, 0, 0]}
            isAnimationActive={true}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
