import type { MetricCard as MetricCardType } from "../types";
import { formatPercentage } from "../utils/format.utils";
import "../styles/MetricCard.css";

type MetricCardProps = {
  metric: MetricCardType;
};

export const MetricCard = ({ metric }: MetricCardProps) => {
  const { title, value, trend, direction } = metric;

  return (
    <div className="metric-card">
      <h3 className="metric-card__title">{title}</h3>
      <div className="metric-card__content">
        <div className="metric-card__value">{value}</div>
        <div
          className={`metric-card__trend metric-card__trend--${direction}`}
        >
          {formatPercentage(trend)} {direction === "up" ? "↗" : "↘"}
        </div>
      </div>
    </div>
  );
};

