const tryFmt = new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" });
const numFmt = new Intl.NumberFormat("tr-TR");
const dateFmt = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric" });

export const formatTRY = (v: number | string) => tryFmt.format(Number(v));
export const formatNum = (v: number | string) => numFmt.format(Number(v));
// "2026-09-14" -> timezone kaymasini onlemek icin oglen saatine sabitle
export const formatDateTR = (iso: string) => dateFmt.format(new Date(iso + "T12:00:00"));

export const CATEGORIES = ["gida", "kira", "ulasim", "faturalar", "eglence", "saglik", "diger"] as const;
export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABELS: Record<string, string> = {
  gida: "Gıda",
  kira: "Kira",
  ulasim: "Ulaşım",
  faturalar: "Faturalar",
  eglence: "Eğlence",
  saglik: "Sağlık",
  diger: "Diğer",
};

// Bonus: kategori bazli aylik butce limitleri
export const BUDGETS: Record<string, number> = {
  gida: 12000,
  kira: 15000,
  ulasim: 5000,
  faturalar: 3000,
  eglence: 4000,
  saglik: 5000,
  diger: 3000,
};
