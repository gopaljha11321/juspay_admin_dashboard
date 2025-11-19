import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import type { SalesChannelData } from "../types";
import { formatCurrency } from "../utils/format.utils";
import { ANALYTICS_LABELS } from "../constants/analytics.constants";
import "../styles/SalesChannelChart.css";

ChartJS.register(ArcElement, Tooltip, Legend);

type SalesChannelChartProps = {
  channels: SalesChannelData[];
};

export const SalesChannelChart = ({ channels }: SalesChannelChartProps) => {
  const chartData = {
    labels: channels.map((channel) => channel.channel),
    datasets: [
      {
        data: channels.map((channel) => channel.amount),
        backgroundColor: channels.map((channel) => channel.color),
        borderRadius: 20,
        offset: 6,
        borderWidth: 0,
        hoverOffset: 12,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
        callbacks: {
          label: function (context: any) {
            const label = context.label || "";
            const value = formatCurrency(context.parsed);
            const percentage = channels[context.dataIndex]?.percentage || 0;
            return `${percentage}%`;
          },
        },
      },
    },
    cutout: "70%",
  };

  return (
    <div className="sales-channel">
      <div className="sales-channel__title">{ANALYTICS_LABELS.TOTAL_SALES}</div>
      <div className="sales-channel__content">
        <div className="sales-channel__chart">
          <Doughnut data={chartData} options={options} />
        </div>
        <div className="sales-channel__legend">
          {channels.map((channel, index) => (
            <div key={index} className="sales-channel__legend-item">
              <span
                className="sales-channel__legend-dot"
                style={{ backgroundColor: channel.color }}
              ></span>
              <div className="sales-channel__legend-item-content">
                <span className="sales-channel__legend-label">
                  {channel.channel}
                </span>
                <span className="sales-channel__legend-value">
                  {formatCurrency(channel.amount)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
