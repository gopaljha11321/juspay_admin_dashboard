import { useMemo } from 'react';
import type { Payment } from '../types';
import { formatCurrency } from '../../../utils/formatCurrency';

type PaymentSummaryCardsProps = {
  payments: Payment[];
  isLoading: boolean;
};

export const PaymentSummaryCards = ({ payments, isLoading }: PaymentSummaryCardsProps) => {
  const { totalVolume, successRate, avgTicket, pendingCount } = useMemo(() => {
    if (!payments.length) {
      return {
        totalVolume: 0,
        successRate: 0,
        avgTicket: 0,
        pendingCount: 0
      };
    }

    const totalVolumeValue = payments.reduce((sum, p) => sum + p.amount, 0);
    const successCount = payments.filter((p) => p.status === 'success').length;
    const pendingCountValue = payments.filter((p) => p.status === 'pending').length;

    return {
      totalVolume: totalVolumeValue,
      successRate: (successCount / payments.length) * 100,
      avgTicket: totalVolumeValue / payments.length,
      pendingCount: pendingCountValue
    };
  }, [payments]);

  return (
    <section aria-label="Payment summary" className="dashboard-grid">
      <article className="card">
        <span className="card__label">Total volume</span>
        <span className="card__value">
          {isLoading ? '•••' : formatCurrency(totalVolume, 'INR')}
        </span>
        <span className="card__meta">Last 7 days</span>
      </article>

      <article className="card">
        <span className="card__label">Success rate</span>
        <span className="card__value">{isLoading ? '•••' : `${successRate.toFixed(1)}%`}</span>
        <span className="card__meta">
          <span className="badge">
            <span className="badge__dot" /> Above target
          </span>
        </span>
      </article>

      <article className="card">
        <span className="card__label">Avg. ticket size</span>
        <span className="card__value">
          {isLoading ? '•••' : formatCurrency(avgTicket, 'INR')}
        </span>
        <span className="card__meta">Per successful payment</span>
      </article>

      <article className="card">
        <span className="card__label">Pending settlements</span>
        <span className="card__value">{isLoading ? '•••' : pendingCount}</span>
        <span className="card__meta">
          <span className="badge badge--negative">
            <span className="badge__dot" /> Needs attention
          </span>
        </span>
      </article>
    </section>
  );
};




