"use client";

import ChristmasTree from "@/components/ChristmasTree";
import { useEffect, useState } from "react";
import { decorations } from "@/data/decorations";
import { getLocalDate, getDateStatus } from "@/utils/date";

export default function Home() {
  const [count, setCount] = useState(0);
  const [today, setToday] = useState("");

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

  const status = today ? getDateStatus(today) : null;

  const maxDecorations = decorations.length;

  const availableLimit = Math.min(status?.availableLimit ?? 0, maxDecorations);

  const remaining = Math.max(0, availableLimit - count);

  const addDecoration = () => {
    const currentStatus = getDateStatus(getLocalDate());
    const currentLimit = Math.min(currentStatus.availableLimit, maxDecorations);
    setCount((prev) => (prev < currentLimit ? prev + 1 : prev));
  };

  const resetDecoration = () => {
    setCount(0);
  };

  return (
    <main className="container">
      <header>
        <p className="subtitle">Christmas 2026</p>
        <h1>Christmas Atelier</h1>
      </header>

      <div className="countdown">
        <span>{status?.daysUntilChristmas ?? "--"}</span>
        <p>Days until Christmas</p>
      </div>

      <ChristmasTree count={count} />
      <div className="decoration-status">
        <p>
          Decorations: {count} / {maxDecorations}
        </p>

        <p>Available: {remaining}</p>
      </div>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{
            width: `${(count / maxDecorations) * 100}%`,
          }}
        />
      </div>

      <button
        className="decoration-button"
        onClick={addDecoration}
        disabled={!status || remaining === 0}
      >
        Add Decoration
      </button>

      {status && remaining === 0 && !status.isChristmas && (
        <p className="message">
          {count === maxDecorations
            ? "The Christmas Star unlocks tomorrow."
            : "See you tomorrow."}
        </p>
      )}

      {status?.isChristmas && count === maxDecorations && (
        <p className="message">The Christmas Star is unlocked!</p>
      )}

      <p className="current-date">{today}</p>
    </main>
  );
}
