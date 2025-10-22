export const toVND = value => {
  value = value.toString().replace(/\./g, "");
  const formatted = new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "VND",
  })
    .format(value)
    .replace("₫", "")
    .trim();

  return formatted;
};

export function getLastNMonths(n) {
  const d = new Date();
  const months = [];
  for (let i = n - 1; i >= 0; i--) {
    const dt = new Date(d.getFullYear(), d.getMonth() - i, 1);
    const label = dt.toLocaleString("vi-VN", { month: "short", year: "numeric" });
    months.push({ key: `${dt.getFullYear()}-${(dt.getMonth() + 1).toString().padStart(2, "0")}`, label });
  }
  return months;
}

export function splitEven(total, n) {
  const base = Math.floor(total / n);
  const rem = total % n;
  const arr = new Array(n).fill(base);
  for (let i = 0; i < rem; i++) arr[i] += 1;
  return arr;
}

export function formatDate(dateStr) {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  return d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
}
