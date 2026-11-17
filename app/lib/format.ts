/**
 * Format a number into standard Indonesian Rupiah (IDR).
 * Example: 850000 -> "Rp 850.000"
 */
export function formatIDR(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

