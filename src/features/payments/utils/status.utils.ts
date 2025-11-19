import { STATUS_LABELS } from "../constants/paymentsTable.constants";

export const getStatusLabel = (status: string): string => {
  return STATUS_LABELS[status] || status;
};
