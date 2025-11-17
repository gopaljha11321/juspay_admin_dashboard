export const formatCurrency = (amountInMinorUnits: number, currency: string) => {
  const amount = amountInMinorUnits / 100;

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2
  }).format(amount);
};




