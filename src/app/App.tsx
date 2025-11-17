import { PaymentsDashboard } from "../features/payments/components/PaymentsDashboard";
import { PageShell } from "../components/layout/PageShell";

export const App = () => {
  return (
    <PageShell>
      <PaymentsDashboard />
    </PageShell>
  );
};


