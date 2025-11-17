export const ANALYTICS_CONSTANTS = {
  CHART_COLORS: {
    PRIMARY: "#6b8cce",
    SECONDARY: "#9fb8dc",
    CURRENT: "#1a1d29",
    PREVIOUS: "#6b8cce",
    PROJECTION: "#9fb8dc",
    ACTUAL: "#6b8cce",
  },
  SALES_CHANNEL_COLORS: {
    DIRECT: "#1a1d29",
    AFFILIATE: "#84dcc6",
    SPONSORED: "#95a4fc",
    EMAIL: "#a8c5da",
  },
} as const;

export const ANALYTICS_LABELS = {
  CUSTOMERS: "Customers",
  ORDERS: "Orders",
  REVENUE: "Revenue",
  GROWTH: "Growth",
  PROJECTIONS_VS_ACTUALS: "Projections vs Actuals",
  REVENUE_CHART: "Revenue",
  REVENUE_BY_LOCATION: "Revenue by Location",
  TOP_SELLING_PRODUCTS: "Top Selling Products",
  TOTAL_SALES: "Total Sales",
  CURRENT_WEEK: "Current Week",
  PREVIOUS_WEEK: "Previous Week",
} as const;

export const TABLE_HEADERS = {
  NAME: "Name",
  PRICE: "Price",
  QUANTITY: "Quantity",
  AMOUNT: "Amount",
} as const;

