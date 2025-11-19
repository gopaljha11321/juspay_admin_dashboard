import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";
import type { LocationRevenue } from "../types";
import { ANALYTICS_LABELS } from "../constants/analytics.constants";
import "../styles/RevenueByLocation.css";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

type RevenueByLocationProps = {
  locations: LocationRevenue[];
};

type LocationProgressProps = {
  item: LocationRevenue;
  maxRevenue: number;
};

const parseRevenueValue = (revenue: string): number => {
  const value = parseFloat(revenue.replace(/[^0-9.]/g, ""));
  if (revenue.includes("K")) return value * 1000;
  if (revenue.includes("M")) return value * 1000000;
  return value;
};

const LocationProgress = ({ item, maxRevenue }: LocationProgressProps) => {
  const revenueValue = parseRevenueValue(item.revenue);
  const progressPercentage = (revenueValue / maxRevenue) * 100;

  return (
    <div className="revenue-location__item">
      <div className="revenue-location__info">
        <div className="revenue-location__city">{item.city}</div>
        <div className="revenue-location__progress-container">
          <div
            className="revenue-location__progress-bar"
            style={{ width: `${progressPercentage}%` }}
            aria-valuenow={revenueValue}
            aria-valuemin={0}
            aria-valuemax={maxRevenue}
          ></div>
        </div>
      </div>
      <div className="revenue-location__revenue">{item.revenue}</div>
    </div>
  );
};

export const RevenueByLocation = ({ locations }: RevenueByLocationProps) => {
  const maxRevenue = Math.max(
    ...locations.map((location) => parseRevenueValue(location.revenue))
  );

  return (
    <div className="revenue-location">
      <div className="revenue-location__title">
        {ANALYTICS_LABELS.REVENUE_BY_LOCATION}
      </div>
      <div className="revenue-location__content">
        <div className="revenue-location__map">
          <ComposableMap
            projectionConfig={{
              center: [0, 0],
            }}
            style={{ width: "100%", height: "100%" }}
          >
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="var(--map-fill-color)"
                    stroke="var(--color-slate-300)"
                    strokeWidth={0.5}
                    style={{
                      default: { outline: "none" },
                      hover: { outline: "none", fill: "var(--color-blue-200)" },
                      pressed: { outline: "none" },
                    }}
                  />
                ))
              }
            </Geographies>
            {locations.map(
              (location) =>
                location.geoCoordinates && (
                  <Marker
                    key={location.city}
                    coordinates={location.geoCoordinates}
                  >
                    <circle
                      r={8}
                      fill="var(--brand-color)"
                      stroke="var(--color-white)"
                      strokeWidth={4}
                      style={{ cursor: "pointer" }}
                    />
                  </Marker>
                )
            )}
          </ComposableMap>
        </div>
        <div className="revenue-location__list">
          {locations.map((location) => (
            <LocationProgress
              key={location.city}
              item={location}
              maxRevenue={maxRevenue}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
