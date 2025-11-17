import { useMemo, useState } from 'react';
import type { Payment } from '../types';
import { formatCurrency } from '../../../utils/formatCurrency';
import { formatDateTime } from '../../../utils/formatDate';
import { sortBy, SortConfig, SortDirection } from '../../../utils/sortUtils';

type ColumnKey = keyof Payment | 'customerOrder';

type PaymentsTableProps = {
  payments: Payment[];
  isLoading: boolean;
};

const PAGE_SIZE = 6;

export const PaymentsTable = ({ payments, isLoading }: PaymentsTableProps) => {
  const [page, setPage] = useState(1);
  const [sortConfig, setSortConfig] = useState<SortConfig<Payment> | null>(null);

  const sortedPayments = useMemo(
    () => sortBy(payments, sortConfig),
    [payments, sortConfig]
  );

  const pageCount = Math.max(1, Math.ceil(sortedPayments.length / PAGE_SIZE));

  const paginatedPayments = useMemo(
    () => sortedPayments.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [sortedPayments, page]
  );

  const setSort = (key: keyof Payment | 'customer') => {
    setPage(1);
    setSortConfig((current) => {
      if (current && current.key === key) {
        const nextDirection: SortDirection = current.direction === 'asc' ? 'desc' : 'asc';
        return { key: current.key, direction: nextDirection };
      }
      return { key, direction: 'asc' };
    });
  };

  const sortIndicatorFor = (key: ColumnKey) => {
    if (!sortConfig || sortConfig.key !== key) return null;
    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };

  return (
    <section className="table-card" aria-label="Payments table">
      <header className="table-card__header">
        <div>
          <h2 className="table-card__title">Recent payments</h2>
          <p className="table-card__subtitle">
            {isLoading ? 'Loading latest transactions…' : `Showing ${payments.length} records`}
          </p>
        </div>
      </header>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>
                <button type="button" onClick={() => setSort('date')}>
                  Date {sortIndicatorFor('date')}
                </button>
              </th>
              <th>
                <button type="button" onClick={() => setSort('customer')}>
                  Customer {sortIndicatorFor('customer')}
                </button>
              </th>
              <th>Order</th>
              <th>
                <button type="button" onClick={() => setSort('amount')}>
                  Amount {sortIndicatorFor('amount')}
                </button>
              </th>
              <th>Status</th>
              <th>Method</th>
              <th>Fee</th>
              <th>Settlement</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={8}>Loading payments…</td>
              </tr>
            ) : paginatedPayments.length ? (
              paginatedPayments.map((payment) => (
                <tr key={payment.id}>
                  <td>{formatDateTime(payment.date)}</td>
                  <td>{payment.customer}</td>
                  <td>{payment.orderId}</td>
                  <td>{formatCurrency(payment.amount, payment.currency)}</td>
                  <td>
                    <span
                      className={`status-pill status-pill--${payment.status}`}
                    >
                      <span className="status-pill__dot" />
                      {payment.status === 'success'
                        ? 'Success'
                        : payment.status === 'pending'
                        ? 'Pending'
                        : 'Failed'}
                    </span>
                  </td>
                  <td>{payment.method.toUpperCase()}</td>
                  <td>{formatCurrency(payment.fee, payment.currency)}</td>
                  <td>{formatDateTime(payment.settlementDate)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8}>No payments match your filters.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <footer className="pagination">
        <div>
          Page {page} of {pageCount}
        </div>
        <div className="pagination__controls">
          <button
            type="button"
            className="pagination__btn"
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            disabled={page === 1}
          >
            ‹
          </button>
          {Array.from({ length: pageCount }).map((_, index) => {
            const pageNumber = index + 1;
            return (
              <button
                key={pageNumber}
                type="button"
                className={`pagination__btn ${
                  page === pageNumber ? 'pagination__btn--active' : ''
                }`}
                onClick={() => setPage(pageNumber)}
              >
                {pageNumber}
              </button>
            );
          })}
          <button
            type="button"
            className="pagination__btn"
            onClick={() => setPage((current) => Math.min(pageCount, current + 1))}
            disabled={page === pageCount}
          >
            ›
          </button>
        </div>
      </footer>
    </section>
  );
};




