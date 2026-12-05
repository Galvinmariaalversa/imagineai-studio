const integerFormatter = new Intl.NumberFormat('en-IN')

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export function formatInteger(value: number): string {
  return integerFormatter.format(value)
}

export function formatInrFromPaise(paise: number): string {
  return inrFormatter.format(paise / 100)
}

export function formatDate(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium' }).format(date)
}
