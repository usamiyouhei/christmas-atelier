"use client";

import { useEffect, useState } from "react";

import ChristmasTree from "@/components/ChristmasTree";
import Snowfall from "@/components/Snowfall";
import { decorations } from "@/data/decorations";
import { getLocalDate, getDateStatus } from "@/utils/date";

const STORAGE_KEY = "christmas-atelier-2026-v2";

const TOTAL_COUNT = decorations.length + 1;

export default function Home() {
  const [progress, setProgress] = useState<number | null>(null);
  const [today, setToday] = useState("");

  // 日付の取得・更新
  useEffect(() => {
    const updateDate = () => {
      setToday(getLocalDate());
    };

    const initial = window.setTimeout(updateDate, 0);
    const timer = window.setInterval(updateDate, 1000);

    return () => {
      window.clearTimeout(initial);
      window.clearInterval(timer);
    };
  }, []);

  // 保存された装飾数の読み込み
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        const value = Number(saved ?? 0);

        setProgress(
          Number.isInteger(value)
            ? Math.min(Math.max(0, value), TOTAL_COUNT)
            : 0,
        );
      } catch {
        setProgress(0);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  // 装飾数の保存
  useEffect(() => {
    if (progress === null) return;

    try {
      localStorage.setItem(STORAGE_KEY, String(progress));
    } catch {
      // 保存できない場合もアプリは継続
    }
  }, [progress]);

  const status = today ? getDateStatus(today) : null;

  // 24個の通常装飾 + 25日の星
  const availableLimit =
    Math.min(status?.availableLimit ?? 0, decorations.length) +
    (status?.isChristmas ? 1 : 0);

  const count = Math.min(progress ?? 0, availableLimit);

  const remaining = Math.max(0, availableLimit - count);

  const showStar = Boolean(status?.isChristmas) && count === TOTAL_COUNT;

  const addDecoration = () => {
    const currentStatus = getDateStatus(getLocalDate());

    const currentLimit =
      Math.min(currentStatus.availableLimit, decorations.length) +
      (currentStatus.isChristmas ? 1 : 0);

    setProgress((prev) => {
      if (prev === null) return prev;

      return prev < currentLimit ? prev + 1 : prev;
    });
  };

  return (
    <>
      <Snowfall />

      <main className="container">
        <header>
          <p className="subtitle">Christmas 2026</p>
          <h1>Christmas Atelier</h1>
        </header>

        <div className="countdown">
          <span>{status?.daysUntilChristmas ?? "--"}</span>
          <p>Days until Christmas</p>
        </div>

        <ChristmasTree
          count={Math.min(count, decorations.length)}
          showStar={showStar}
        />

        <div className="decoration-status">
          <p>
            Decorations: {count} / {TOTAL_COUNT}
          </p>
          <p>Available: {remaining}</p>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${(count / TOTAL_COUNT) * 100}%`,
            }}
          />
        </div>

        <button
          className="decoration-button"
          onClick={addDecoration}
          disabled={progress === null || !status || remaining === 0}
        >
          {showStar
            ? "Merry Christmas!"
            : status?.isChristmas && count === decorations.length
              ? "Add Christmas Star"
              : "Add Decoration"}
        </button>

        {status && progress !== null && (
          <p className="message">
            {showStar
              ? "Merry Christmas and Happy Holidays!"
              : remaining === 0
                ? "See you tomorrow."
                : "Make your Christmas a little brighter."}
          </p>
        )}

        <p className="current-date">{today}</p>
      </main>
    </>
  );
}
