import { ChangeEvent } from 'react';
import type { PaymentStatus, PaymentMethod } from '../types';

type PaymentFiltersProps = {
  searchQuery: string;
  status: PaymentStatus | 'all';
  method: PaymentMethod | 'all';
  onSearchChange: (value: string) => void;
  onStatusChange: (value: PaymentStatus | 'all') => void;
  onMethodChange: (value: PaymentMethod | 'all') => void;
};

export const PaymentFilters = ({
  searchQuery,
  status,
  method,
  onSearchChange,
  onStatusChange,
  onMethodChange
}: PaymentFiltersProps) => {
  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    onSearchChange(event.target.value);
  };

  const handleStatusChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onStatusChange(event.target.value as PaymentStatus | 'all');
  };

  const handleMethodChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onMethodChange(event.target.value as PaymentMethod | 'all');
  };

  return (
    <section className="filters" aria-label="Payment filters">
      <div className="filters__left">
        <div className="field">
          <span role="img" aria-hidden="true">
            🔍
          </span>
          <input
            type="search"
            placeholder="Search by customer, order ID, or payment ID"
            value={searchQuery}
            onChange={handleSearchChange}
            aria-label="Search payments"
          />
        </div>
      </div>

      <div className="filters__right">
        <div className="field">
          <span>Status</span>
          <select aria-label="Filter by status" value={status} onChange={handleStatusChange}>
            <option value="all">All</option>
            <option value="success">Success</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        <div className="field">
          <span>Method</span>
          <select aria-label="Filter by method" value={method} onChange={handleMethodChange}>
            <option value="all">All</option>
            <option value="card">Card</option>
            <option value="upi">UPI</option>
            <option value="netbanking">Netbanking</option>
            <option value="wallet">Wallet</option>
          </select>
        </div>
      </div>
    </section>
  );
};




