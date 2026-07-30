// Чистая функция срока годности — без React и без БД, чтобы её можно было
// юнит-тестировать напрямую.
export type FreshnessTone = "overdue" | "today" | "soon" | "fine";

export function daysLeft(useByIso: string, now = new Date()): number {
  const useBy = new Date(useByIso);
  const useByDay = new Date(useBy.getFullYear(), useBy.getMonth(), useBy.getDate());
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((useByDay.getTime() - today.getTime()) / 86400000);
}

export function freshnessLabel(useByIso: string, now = new Date()): { text: string; tone: FreshnessTone } {
  const diff = daysLeft(useByIso, now);
  if (diff < 0) return { text: `Overdue by ${Math.abs(diff)}d`, tone: "overdue" };
  if (diff === 0) return { text: "Use today", tone: "today" };
  if (diff === 1) return { text: "Use by tomorrow", tone: "soon" };
  if (diff <= 3) return { text: `Use within ${diff}d`, tone: "soon" };
  return { text: `Good for ${diff}d`, tone: "fine" };
}
