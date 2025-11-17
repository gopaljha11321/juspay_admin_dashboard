export type PaymentStatus = 'success' | 'pending' | 'failed';

export type PaymentMethod = 'card' | 'upi' | 'netbanking' | 'wallet';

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
};




