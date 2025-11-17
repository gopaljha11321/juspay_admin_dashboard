import type { Payment } from "../types";
import { getStatusLabel } from "./status.utils";

export const filterPaymentsBySearch = (
  payments: Payment[],
  searchQuery: string
): Payment[] => {
  if (!searchQuery?.trim()) {
    return payments;
  }

  const query = searchQuery.toLowerCase().trim();

  return payments.filter((payment) => {
    const matchesId = payment?.id?.toLowerCase().includes(query);

    const matchesCustomer = payment?.customer?.toLowerCase().includes(query);

    const matchesProject = payment?.project?.toLowerCase().includes(query);

    const matchesOrderId = payment?.orderId?.toLowerCase().includes(query);

    const matchesLocation = payment?.location?.toLowerCase().includes(query);

    const matchesStatus = payment?.status?.toLowerCase().includes(query);
    const matchesStatusLabel = getStatusLabel(payment?.status ?? "")
      ?.toLowerCase()
      .includes(query);

    return (
      matchesId ||
      matchesCustomer ||
      matchesProject ||
      matchesOrderId ||
      matchesLocation ||
      matchesStatus ||
      matchesStatusLabel
    );
  });
};
