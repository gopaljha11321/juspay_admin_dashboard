import paymentsMock from '../mocks/payments.json';
import type { Payment } from '../../features/payments/types';

export const fetchPayments = async (): Promise<Payment[]> => {
  // Simulate network latency for loading states and microinteractions.
  await new Promise((resolve) => setTimeout(resolve, 500));
  return paymentsMock as Payment[];
};




