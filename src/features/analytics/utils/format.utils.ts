/**
 * Format large numbers with K/M suffix
 * @param value - The number to format
 * @returns Formatted string with K/M suffix
 */
export const formatLargeNumber = (value: number): string => {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(0)}M`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(0)}K`;
  }
  return value.toString();
};

/**
 * Format currency values
 * @param value - The number to format
 * @returns Formatted currency string
 */
export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

/**
 * Format percentage values
 * @param value - The number to format
 * @param showSign - Whether to show + or - sign
 * @returns Formatted percentage string
 */
export const formatPercentage = (
  value: number,
  showSign: boolean = true
): string => {
  const sign = showSign ? (value >= 0 ? "+" : "") : "";
  return `${sign}${value.toFixed(2)}%`;
};

