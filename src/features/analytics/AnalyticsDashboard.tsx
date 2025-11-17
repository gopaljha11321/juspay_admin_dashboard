import { MetricCard } from "./components/MetricCard";
import { ProjectionsChart } from "./components/ProjectionsChart";
import { RevenueChart } from "./components/RevenueChart";
import { RevenueByLocation } from "./components/RevenueByLocation";
import { TopProductsTable } from "./components/TopProductsTable";
import { SalesChannelChart } from "./components/SalesChannelChart";
import { useAnalyticsData } from "./hooks/useAnalyticsData";
import "./styles/analytics.css";

const AnalyticsDashboard = () => {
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
    <div className="analytics-dashboard">
      {/* Top Metrics Row */}
      <div className="analytics-grid analytics-grid--metrics">
        <MetricCard metric={data.metrics.customers} />
        <MetricCard metric={data.metrics.orders} />
        <ProjectionsChart data={data.projectionsVsActuals} />
      </div>

      {/* Second Metrics Row */}
      <div className="analytics-grid analytics-grid--secondary-metrics">
        <MetricCard metric={data.metrics.revenue} />
        <MetricCard metric={data.metrics.growth} />
      </div>

      {/* Revenue Chart and Location Row */}
      <div className="analytics-grid analytics-grid--revenue">
        <RevenueChart
          data={data.revenueData}
          currentWeekRevenue={data.currentWeekRevenue}
          previousWeekRevenue={data.previousWeekRevenue}
        />
        <RevenueByLocation locations={data.revenueByLocation} />
      </div>

      {/* Bottom Row - Products and Sales */}
      <div className="analytics-grid analytics-grid--bottom">
        <TopProductsTable products={data.topProducts} />
        <SalesChannelChart channels={data.salesChannels} />
      </div>
    </div>
  );
};

export default AnalyticsDashboard;

