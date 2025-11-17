import type { SalesChannelData } from "../types";
import { formatCurrency } from "../utils/format.utils";
import { ANALYTICS_LABELS } from "../constants/analytics.constants";
import "../styles/SalesChannelChart.css";

type SalesChannelChartProps = {
  channels: SalesChannelData[];
};

export const SalesChannelChart = ({ channels }: SalesChannelChartProps) => {
  const total = channels.reduce((sum, channel) => sum + channel.amount, 0);
  let currentAngle = -90;

  return (
    <div className="sales-channel">
      <h3 className="sales-channel__title">{ANALYTICS_LABELS.TOTAL_SALES}</h3>
      <div className="sales-channel__content">
        <div className="sales-channel__chart">
          <svg width="200" height="200" viewBox="0 0 200 200">
            {channels.map((channel, index) => {
              const percentage = (channel.amount / total) * 100;
              const angle = (percentage / 100) * 360;
              const startAngle = currentAngle;
              const endAngle = currentAngle + angle;

              const startRad = (startAngle * Math.PI) / 180;
              const endRad = (endAngle * Math.PI) / 180;

              const x1 = 100 + 80 * Math.cos(startRad);
              const y1 = 100 + 80 * Math.sin(startRad);
              const x2 = 100 + 80 * Math.cos(endRad);
              const y2 = 100 + 80 * Math.sin(endRad);

              const largeArc = angle > 180 ? 1 : 0;

              const pathData = [
                `M 100 100`,
                `L ${x1} ${y1}`,
                `A 80 80 0 ${largeArc} 1 ${x2} ${y2}`,
                `Z`,
              ].join(" ");

              currentAngle = endAngle;

              return (
                <path
                  key={index}
                  d={pathData}
                  fill={channel.color}
                  className="sales-channel__slice"
                />
              );
            })}
            {/* Inner circle to create donut effect */}
            <circle cx="100" cy="100" r="50" fill="white" />
            {/* Percentage text */}
            <text
              x="100"
              y="105"
              textAnchor="middle"
              className="sales-channel__percentage"
            >
              {channels[0]?.percentage}%
            </text>
          </svg>
        </div>
        <div className="sales-channel__legend">
          {channels.map((channel, index) => (
            <div key={index} className="sales-channel__legend-item">
              <span
                className="sales-channel__legend-dot"
                style={{ backgroundColor: channel.color }}
              ></span>
              <span className="sales-channel__legend-label">
                {channel.channel}
              </span>
              <span className="sales-channel__legend-value">
                {formatCurrency(channel.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

