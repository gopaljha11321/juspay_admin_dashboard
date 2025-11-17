import { STATUS_LABELS } from "../constants/paymentsTable.constants";

/**
 * Get a human-readable label for a payment status
 * @param status - The payment status code
 * @returns The formatted status label
 */
export const getStatusLabel = (status: string): string => {
  return STATUS_LABELS[status] || status;
};
