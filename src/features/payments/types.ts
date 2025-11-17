export type PaymentStatus =
  | "success"
  | "pending"
  | "failed"
  | "approved"
  | "rejected"
  | "all";

export type PaymentMethod = "card" | "upi" | "netbanking" | "wallet";

export type Payment = {
  id: string;
  customer: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  method: PaymentMethod;
  date: string;
  orderId: string;
  fee: number;
  settlementDate: string;
  project?: string;
  location?: string;
  avatar?: string;
};

// PaymentsTable types
export type ColumnKey = keyof Payment | "customerOrder";

export type PaymentsTableProps = {
  payments: Payment[];
  isLoading: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  statusFilter: PaymentStatus;
  setStatusFilter: (status: PaymentStatus) => void;
  handleToggleDashboard: () => void;
};
