import { useState, useEffect } from "react";
import type { AnalyticsData } from "../types";
import { mockAnalyticsData } from "../services/mockData";

type UseAnalyticsDataReturn = {
  data: AnalyticsData | null;
  isLoading: boolean;
  error: Error | null;
};

export const useAnalyticsData = (): UseAnalyticsDataReturn => {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500));
        setData(mockAnalyticsData);
        setError(null);
      } catch (err) {
        setError(err as Error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return {
    data,
    isLoading,
    error,
  };
};

