export const PAYMENTS_TABLE_CONSTANTS = {
  PAGE_SIZE: 6,
  SEARCH_PLACEHOLDER: "Search",
  SEARCH_INPUT_WIDTH: "160px",
  TABLE_COLUMNS_COUNT: 8,
  CHECKBOX_COLUMN_WIDTH: "50px",
} as const;

export const AVATAR_COLORS = [
  "#ef4444",
  "#f97316",
  "#f59e0b",
  "#84cc16",
  "#10b981",
  "#06b6d4",
  "#3b82f6",
  "#6366f1",
  "#8b5cf6",
  "#ec4899",
] as const;

export const STATUS_LABELS: Record<string, string> = {
  success: "Complete",
  pending: "Pending",
  failed: "Failed",
  approved: "Approved",
  rejected: "Rejected",
} as const;

export const TABLE_MESSAGES = {
  LOADING: "Loading orders…",
  NO_RESULTS: "No orders match your filters.",
  ORDER_LIST_HEADER: "Order List",
} as const;
