"use client";

import ChristmasTree from "@/components/ChristmasTree";
import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);

  const addDecoration = () => {
    setCount((prev) => Math.min(prev + 1, 10));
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

      <ChristmasTree count={count} />
      <p>Decorations : {count} / 10</p>

      <p>Let&apos;s decorate your Christmas tree.</p>

      <button className="decoration-button" onClick={addDecoration}>
        Add Decoration
      </button>

      <button className="decorationButton" onClick={resetDecoration}>
        Reset
      </button>
    </main>
  );
}
