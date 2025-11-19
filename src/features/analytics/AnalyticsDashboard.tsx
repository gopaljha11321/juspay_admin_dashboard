import { MetricCard } from "./components/MetricCard";
import { ProjectionsChart } from "./components/ProjectionsChart";
import { RevenueChart } from "./components/RevenueChart";
import { RevenueByLocation } from "./components/RevenueByLocation";
import { TopProductsTable } from "./components/TopProductsTable";
import { SalesChannelChart } from "./components/SalesChannelChart";
import { useAnalyticsData } from "./hooks/useAnalyticsData";
import "./styles/analytics.css";

const AnalyticsDashboard = ({
  handleToggleDashboard,
}: {
  handleToggleDashboard: () => void;
}) => {
  const { data, isLoading, error } = useAnalyticsData();

  if (isLoading) {
    return (
      <div className="analytics-loading">
        <p>Loading analytics...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="analytics-error">
        <p>Failed to load analytics data.</p>
      </div>
    );
  }

  return (
    <>
      <button onClick={handleToggleDashboard} className="analytics-header">
        eCommerce
      </button>
      <div className="analytics-dashboard">
        <div className="analytics-grid analytics-grid--top">
          <div className="metrics-grid">
            <MetricCard
              metric={data.metrics.customers}
              bgColor={"var(--metric-card-bg-color-0)"}
              fontColor={"var(--metric-card-font-color-0)"}
            />
            <MetricCard
              metric={data.metrics.orders}
              bgColor={"var(--color-bg-secondary)"}
            />
            <MetricCard
              metric={data.metrics.revenue}
              bgColor={"var(--color-bg-secondary)"}
            />
            <MetricCard
              metric={data.metrics.growth}
              bgColor={"var(--metric-card-bg-color-1)"}
              fontColor={"var(--metric-card-font-color-0)"}
            />
          </div>
          <ProjectionsChart data={data.projectionsVsActuals} />
        </div>

        <div className="analytics-grid analytics-grid--revenue">
          <RevenueChart
            data={data.revenueData}
            currentWeekRevenue={data.currentWeekRevenue}
            previousWeekRevenue={data.previousWeekRevenue}
          />
          <RevenueByLocation locations={data.revenueByLocation} />
        </div>

        <div className="analytics-grid analytics-grid--bottom">
          <TopProductsTable products={data.topProducts} />
          <SalesChannelChart channels={data.salesChannels} />
        </div>
      </div>
    </>
  );
};

export default AnalyticsDashboard;
