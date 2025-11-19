import { useState, useMemo } from "react";
import type { PaymentStatus, PaymentMethod } from "../types";
import { usePaymentsData } from "../hooks/usePaymentsData";
import { PaymentsTable } from "./PaymentsTable";

export const PaymentsDashboard = ({
  handleToggleDashboard,
}: {
  handleToggleDashboard: () => void;
}) => {
  const { data, isLoading, error } = usePaymentsData();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<PaymentStatus | "all">(
    "all"
  );
  const [methodFilter, setMethodFilter] = useState<PaymentMethod | "all">(
    "all"
  );

  const filteredPayments = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return data.filter((payment) => {
      if (statusFilter !== "all" && payment.status !== statusFilter) {
        return false;
      }

      if (methodFilter !== "all" && payment.method !== methodFilter) {
        return false;
      }

      if (!normalizedQuery) return true;

      return (
        payment.customer.toLowerCase().includes(normalizedQuery) ||
        payment.orderId.toLowerCase().includes(normalizedQuery) ||
        payment.id.toLowerCase().includes(normalizedQuery) ||
        (payment.project &&
          payment.project.toLowerCase().includes(normalizedQuery)) ||
        (payment.location &&
          payment.location.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [data, searchQuery, statusFilter, methodFilter]);

  return (
    <div className="dashboard-main">
      {error && (
        <p role="alert" style={{ color: "var(--color-danger-medium)", marginBottom: 12 }}>
          {error}
        </p>
      )}

      <PaymentsTable
        payments={filteredPayments}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        isLoading={isLoading}
        handleToggleDashboard={handleToggleDashboard}
      />
    </div>
  );
};
