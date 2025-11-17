import { useEffect, useState } from 'react';
import type { Payment } from '../types';
import { fetchPayments } from '../../../services/api/paymentsApi';

type UsePaymentsDataResult = {
  data: Payment[];
  isLoading: boolean;
  error: string | null;
};

export const usePaymentsData = (): UsePaymentsDataResult => {
  const [data, setData] = useState<Payment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isSubscribed = true;

    const loadPayments = async () => {
      try {
        setIsLoading(true);
        const response = await fetchPayments();
        if (isSubscribed) {
          setData(response);
        }
      } catch (err) {
        if (isSubscribed) {
          setError(err instanceof Error ? err.message : 'Unable to load payments');
        }
      } finally {
        if (isSubscribed) {
          setIsLoading(false);
        }
      }
    };

    void loadPayments();

    return () => {
      isSubscribed = false;
    };
  }, []);

  return { data, isLoading, error };
};




