import type { AnalyticsData } from "../types";
import { ANALYTICS_CONSTANTS } from "../constants/analytics.constants";

export const mockAnalyticsData: AnalyticsData = {
  metrics: {
    customers: {
      title: "Customers",
      value: "3,781",
      trend: 11.01,
      direction: "up",
    },
    orders: {
      title: "Orders",
      value: "1,219",
      trend: -0.03,
      direction: "down",
    },
    revenue: {
      title: "Revenue",
      value: "$695",
      trend: 15.03,
      direction: "up",
    },
    growth: {
      title: "Growth",
      value: "30.1%",
      trend: 6.08,
      direction: "up",
    },
  },
  projectionsVsActuals: [
    { month: "Jan", projection: 18000000, actual: 15000000 },
    { month: "Feb", projection: 25000000, actual: 22000000 },
    { month: "Mar", projection: 22000000, actual: 20000000 },
    { month: "Apr", projection: 28000000, actual: 26000000 },
    { month: "May", projection: 20000000, actual: 18000000 },
    { month: "Jun", projection: 26000000, actual: 24000000 },
  ],
  revenueData: [
    { month: "Jan", currentWeek: 120, previousWeek: 100 },
    { month: "Feb", currentWeek: 90, previousWeek: 160 },
    { month: "Mar", currentWeek: 15, previousWeek: 140 },
    { month: "Apr", currentWeek: 18, previousWeek: 120 },
    { month: "May", currentWeek: 20, previousWeek: 110 },
    { month: "Jun", currentWeek: 220, previousWeek: 140 },
  ],
  revenueByLocation: [
    {
      city: "New York",
      revenue: "72K",
      coordinates: { x: 25, y: 35 },
      geoCoordinates: [-74.0059, 40.7128],
    },
    {
      city: "San Francisco",
      revenue: "39K",
      coordinates: { x: 15, y: 45 },
      geoCoordinates: [-122.4194, 37.7749],
    },
    {
      city: "Sydney",
      revenue: "25K",
      coordinates: { x: 85, y: 70 },
      geoCoordinates: [151.2093, -33.8688],
    },
    {
      city: "Singapore",
      revenue: "61K",
      coordinates: { x: 75, y: 55 },
      geoCoordinates: [103.8198, 1.3521],
    },
  ],
  topProducts: [
    {
      id: "1",
      name: "ASOS Ridley High Waist",
      price: 79.49,
      quantity: 82,
      amount: 6518.18,
    },
    {
      id: "2",
      name: "Marco Lightweight Shirt",
      price: 128.5,
      quantity: 37,
      amount: 4754.5,
    },
    {
      id: "3",
      name: "Half Sleeve Shirt",
      price: 39.99,
      quantity: 64,
      amount: 2559.36,
    },
    {
      id: "4",
      name: "Lightweight Jacket",
      price: 20.0,
      quantity: 184,
      amount: 3680.0,
    },
    {
      id: "5",
      name: "Marco Shoes",
      price: 79.49,
      quantity: 64,
      amount: 1965.81,
    },
  ],
  salesChannels: [
    {
      channel: "Direct",
      amount: 300.56,
      percentage: 38.6,
      color: ANALYTICS_CONSTANTS.SALES_CHANNEL_COLORS.DIRECT,
    },
    {
      channel: "Affiliate",
      amount: 135.18,
      percentage: 22.5,
      color: ANALYTICS_CONSTANTS.SALES_CHANNEL_COLORS.AFFILIATE,
    },
    {
      channel: "Sponsored",
      amount: 154.02,
      percentage: 25.8,
      color: ANALYTICS_CONSTANTS.SALES_CHANNEL_COLORS.SPONSORED,
    },
    {
      channel: "E-mail",
      amount: 48.96,
      percentage: 13.1,
      color: ANALYTICS_CONSTANTS.SALES_CHANNEL_COLORS.EMAIL,
    },
  ],
  currentWeekRevenue: 58211,
  previousWeekRevenue: 68768,
};
