export const PAYMENTS_TABLE_CONSTANTS = {
  PAGE_SIZE: 6,
  SEARCH_PLACEHOLDER: "Search",
  SEARCH_INPUT_WIDTH: "160px",
  TABLE_COLUMNS_COUNT: 8,
  CHECKBOX_COLUMN_WIDTH: "50px",
} as const;

export const AVATAR_COLORS = [
  "var(--color-avatar-1)",
  "var(--color-avatar-2)",
  "var(--color-avatar-3)",
  "var(--color-avatar-4)",
  "var(--color-avatar-5)",
  "var(--color-avatar-6)",
  "var(--color-avatar-7)",
  "var(--color-avatar-8)",
  "var(--color-avatar-9)",
  "var(--color-avatar-10)",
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
