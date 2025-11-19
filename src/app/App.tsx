import { PaymentsDashboard } from "../features/payments/components/PaymentsDashboard";
import { AnalyticsDashboard } from "../features/analytics";
import { PageShell } from "../components/layout/PageShell";
import { useState } from "react";

export const App = () => {
  const [isOrderListOpen, setIsPaymentsDashboardOpen] = useState(true);
  const handleToggleDashboard = () => {
    setIsPaymentsDashboardOpen(!isOrderListOpen);
  };
  return (
    <PageShell>
      {isOrderListOpen ? (
        <PaymentsDashboard handleToggleDashboard={handleToggleDashboard} />
      ) : (
        <AnalyticsDashboard handleToggleDashboard={handleToggleDashboard} />
      )}
    </PageShell>
  );
};
