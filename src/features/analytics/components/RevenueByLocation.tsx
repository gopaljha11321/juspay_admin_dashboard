import type { LocationRevenue } from "../types";
import { ANALYTICS_LABELS } from "../constants/analytics.constants";
import "../styles/RevenueByLocation.css";

type RevenueByLocationProps = {
  locations: LocationRevenue[];
};

export const RevenueByLocation = ({ locations }: RevenueByLocationProps) => {
  return (
    <div className="revenue-location">
      <h3 className="revenue-location__title">
        {ANALYTICS_LABELS.REVENUE_BY_LOCATION}
      </h3>
      <div className="revenue-location__content">
        <div className="revenue-location__map">
          <svg
            width="100%"
            height="140"
            viewBox="0 0 300 140"
            className="revenue-location__svg"
          >
            {/* Simplified world map paths */}
            <path
              d="M30,50 L50,45 L70,50 L75,55 L70,60 L50,58 L35,55 Z"
              className="revenue-location__continent"
            />
            <path
              d="M80,40 L120,35 L140,45 L135,60 L110,65 L90,55 Z"
              className="revenue-location__continent"
            />
            <path
              d="M200,60 L230,55 L250,65 L245,80 L220,85 L205,75 Z"
              className="revenue-location__continent"
            />
            <path
              d="M180,70 L200,75 L210,90 L195,100 L175,95 Z"
              className="revenue-location__continent"
            />

            {/* Location markers */}
            {locations.map((location, index) => (
              <circle
                key={index}
                cx={location.coordinates?.x ?? 0}
                cy={location.coordinates?.y ?? 0}
                r="3"
                className="revenue-location__marker"
              />
            ))}
          </svg>
        </div>
        <div className="revenue-location__list">
          {locations.map((location, index) => (
            <div key={index} className="revenue-location__item">
              <span className="revenue-location__city">{location.city}</span>
              <span className="revenue-location__revenue">
                {location.revenue}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

