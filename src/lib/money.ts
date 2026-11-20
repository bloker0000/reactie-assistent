const CENTS_PER_EURO = 100

const euroFormat = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' })

export function formatEuros(cents: number) {
  return euroFormat.format(cents / CENTS_PER_EURO)
}
