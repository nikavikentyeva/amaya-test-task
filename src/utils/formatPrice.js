export function formatPrice(amountCents, currency = 'USD') {
  if (!Number.isFinite(amountCents)) {
    return ''
  }

  const majorUnits = amountCents / 100

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(majorUnits)
}
