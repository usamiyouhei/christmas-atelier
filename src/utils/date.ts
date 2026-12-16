export const START_DATE = "2026-12-1";
export const CHRISTMAS_DATE = "2026-12-25";

export const DAILY_LIMIT = 3;
export const MAX_DECORATIONS = 72;

const DAY_MS = 1000 * 60 * 60 * 24;

// 現地の日付を取得
export function getLocalDate(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// 2つの日付の日数差を計算
function diffDays(from: string, to: string): number {
  const start = Date.parse(`${from}T00:00:00Z`);
  const end = Date.parse(`${to}T00:00:00Z`);

  return Math.round((end - start) / DAY_MS);
}

// 日付に応じた装飾の解放状況
export function getDateStatus(today: string) {
  const elapsedDays = Math.max(0, diffDays(START_DATE, today) + 1);

  const availableLimit = Math.min(elapsedDays * DAILY_LIMIT, MAX_DECORATIONS);

  const daysUntilChristmas = Math.max(0, diffDays(today, CHRISTMAS_DATE));

  const isChristmas = today >= CHRISTMAS_DATE;

  return {
    availableLimit,
    daysUntilChristmas,
    isChristmas,
  };
}
