import { useState, useMemo, useCallback, useEffect } from "react";
import type { Payment, ColumnKey } from "../types";
import { sortBy, SortConfig, SortDirection } from "../../../utils/sortUtils";
import { PAYMENTS_TABLE_CONSTANTS } from "../constants/paymentsTable.constants";
import { filterPaymentsBySearch } from "../utils/search.utils";

type UsePaymentsTableProps = {
  payments: Payment[];
  searchQuery?: string;
};

type UsePaymentsTableReturn = {
  page: number;
  pageCount: number;
  selectedRows: Set<string>;
  sortConfig: SortConfig<Payment> | null;
  paginatedPayments: Payment[];
  filteredPaymentsCount: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  toggleRowSelection: (id: string) => void;
  toggleAllRows: () => void;
  setSort: (key: keyof Payment | "customer") => void;
  sortIndicatorFor: (key: ColumnKey) => string | null;
  goToNextPage: () => void;
  goToPreviousPage: () => void;
  isAllRowsSelected: boolean;
};

export const usePaymentsTable = ({
  payments,
  searchQuery = "",
}: UsePaymentsTableProps): UsePaymentsTableReturn => {
  const [page, setPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [sortConfig, setSortConfig] = useState<SortConfig<Payment> | null>(
    null
  );

  useEffect(() => {
    setPage(1);
  }, [searchQuery]);

  const filteredPayments = useMemo(
    () => filterPaymentsBySearch(payments, searchQuery),
    [payments, searchQuery]
  );

  const sortedPayments = useMemo(
    () => sortBy(filteredPayments, sortConfig),
    [filteredPayments, sortConfig]
  );

  const pageCount = useMemo(
    () =>
      Math.max(
        1,
        Math.ceil(sortedPayments.length / PAYMENTS_TABLE_CONSTANTS.PAGE_SIZE)
      ),
    [sortedPayments.length]
  );

  const paginatedPayments = useMemo(
    () =>
      sortedPayments.slice(
        (page - 1) * PAYMENTS_TABLE_CONSTANTS.PAGE_SIZE,
        page * PAYMENTS_TABLE_CONSTANTS.PAGE_SIZE
      ),
    [sortedPayments, page]
  );

  const isAllRowsSelected = useMemo(
    () =>
      selectedRows.size === paginatedPayments.length &&
      paginatedPayments.length > 0,
    [selectedRows.size, paginatedPayments.length]
  );

  const toggleRowSelection = useCallback((id: string) => {
    setSelectedRows((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  }, []);

  const toggleAllRows = useCallback(() => {
    if (selectedRows.size === paginatedPayments.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(paginatedPayments.map((p) => p.id)));
    }
  }, [selectedRows.size, paginatedPayments]);

  const setSort = useCallback(
    (key: keyof Payment | "customer") => {
      setPage(1);
      setSortConfig((current) => {
        if (current?.key === key) {
          const nextDirection: SortDirection =
            current.direction === "asc" ? "desc" : "asc";
          return { key: current.key, direction: nextDirection };
        }
        return { key, direction: "asc" };
      });
    },
    []
  );

  const sortIndicatorFor = useCallback(
    (key: ColumnKey): string | null => {
      if (!sortConfig || sortConfig.key !== key) return null;
      return sortConfig.direction === "asc" ? "↑" : "↓";
    },
    [sortConfig]
  );

  const goToNextPage = useCallback(() => {
    setPage((current) => Math.min(pageCount, current + 1));
  }, [pageCount]);

  const goToPreviousPage = useCallback(() => {
    setPage((current) => Math.max(1, current - 1));
  }, []);

  return {
    page,
    pageCount,
    selectedRows,
    sortConfig,
    paginatedPayments,
    filteredPaymentsCount: filteredPayments.length,
    setPage,
    toggleRowSelection,
    toggleAllRows,
    setSort,
    sortIndicatorFor,
    goToNextPage,
    goToPreviousPage,
    isAllRowsSelected,
  };
};
