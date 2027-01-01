const euro = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR' })

/**
 * Formats a price the way the storefront shows it, such as `€25.00`.
 *
 * @param amount - price in euros
 */
export function formatPrice(amount: number): string {
  return euro.format(amount)
}
