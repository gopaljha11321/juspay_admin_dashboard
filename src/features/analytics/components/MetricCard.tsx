import type { MetricCard as MetricCardType } from "../types";
import { formatPercentage } from "../utils/format.utils";
import "../styles/MetricCard.css";
import TrendUp from "src/assets/svgs/trendUp";
import TrendDown from "src/assets/svgs/trendDown";

type MetricCardProps = {
  metric: MetricCardType;
  bgColor?: string;
  fontColor?: string;
};

export const MetricCard = ({ metric, bgColor, fontColor }: MetricCardProps) => {
  const { title, value, trend, direction } = metric;

  return (
    <div
      className="metric-card"
      style={{ backgroundColor: bgColor || "transparent" }}
    >
      <h3
        className="metric-card__title"
        style={{ color: fontColor || "var(--color-text-strong)" }}
      >
        {title}
      </h3>
      <div className="metric-card__content">
        <div
          className="metric-card__value"
          style={{ color: fontColor || "var(--color-text-strong)" }}
        >
          {value}
        </div>
        <div
          className={`metric-card__trend`}
          style={{ color: fontColor || "var(--color-text-strong)" }}
        >
          {formatPercentage(trend)}{" "}
          {direction === "up" ? (
            <TrendUp fill={fontColor || "var(--color-text-strong)"} />
          ) : (
            <TrendDown fill={fontColor || "var(--color-text-strong)"} />
          )}
        </div>
      </div>
    </div>
  );
};
