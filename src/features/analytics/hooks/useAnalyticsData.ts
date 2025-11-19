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
        await new Promise((resolve) => setTimeout(resolve, 500)); // TODO: Implement real data fetching later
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
