import { useState, useMemo } from "react";
import type { Payment, PaymentStatus, PaymentMethod } from "../types";
import { usePaymentsData } from "../hooks/usePaymentsData";
import { PaymentSummaryCards } from "./PaymentSummaryCards";
import { PaymentFilters } from "./PaymentFilters";
import { PaymentsTable } from "./PaymentsTable";
import { DashboardAside } from "./DashboardAside";

export const PaymentsDashboard = () => {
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
        payment.id.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [data, searchQuery, statusFilter, methodFilter]);

  return (
    <div className="dashboard-layout">
      <div className="dashboard-main">
        <PaymentSummaryCards
          payments={filteredPayments}
          isLoading={isLoading}
        />
        <PaymentFilters
          searchQuery={searchQuery}
          status={statusFilter}
          method={methodFilter}
          onSearchChange={setSearchQuery}
          onStatusChange={setStatusFilter}
          onMethodChange={setMethodFilter}
        />

        {error && (
          <p role="alert" style={{ color: "#b91c1c", marginBottom: 12 }}>
            {error}
          </p>
        )}

        <PaymentsTable payments={filteredPayments} isLoading={isLoading} />
      </div>
    </div>
  );
};
