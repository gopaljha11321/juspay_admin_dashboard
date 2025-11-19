export type TrendDirection = "up" | "down";

export type MetricCard = {
  title: string;
  value: string | number;
  trend: number;
  direction: TrendDirection;
};

export type ChartDataPoint = {
  month: string;
  value: number;
};

export type ProjectionActualData = {
  month: string;
  projection: number;
  actual: number;
};

export type RevenueData = {
  month: string;
  currentWeek: number;
  previousWeek: number;
};

export type LocationRevenue = {
  city: string;
  revenue: string;
  coordinates?: {
    x: number;
    y: number;
  };
  geoCoordinates?: [number, number];
};

export type TopSellingProduct = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  amount: number;
};

export type SalesChannelData = {
  channel: string;
  amount: number;
  color: string;
  percentage: number;
};

export type AnalyticsData = {
  metrics: {
    customers: MetricCard;
    orders: MetricCard;
    revenue: MetricCard;
    growth: MetricCard;
  };
  projectionsVsActuals: ProjectionActualData[];
  revenueData: RevenueData[];
  revenueByLocation: LocationRevenue[];
  topProducts: TopSellingProduct[];
  salesChannels: SalesChannelData[];
  currentWeekRevenue: number;
  previousWeekRevenue: number;
};
