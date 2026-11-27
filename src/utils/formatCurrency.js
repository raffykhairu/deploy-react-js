export function formatCurrency(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace("Rp\u00a0", "Rp ")
    .replace("Rp", "Rp ")
    .replace(/\s+/g, " ")
    .trim();
}
