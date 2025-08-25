import React, { useEffect, useState } from "react";
import { UpperMetrics, LowerSections } from "./components/Dashboard";
import { AnimatePresence } from "framer-motion"; // ✅ only keep AnimatePresence

// Dummy analytics data
const dummyData = {
  winRate: 62.5,
  profitFactor: 1.8,
  avgReturn: 0.9,
  maxDrawdown: 15.2,
  totalTrades: 150,
  winningTrades: 94,
  losingTrades: 56,
  longestWinStreak: 7,
  longestLossStreak: 4,
  sharpeRatio: 1.4,
  plCurrency: 12500,
  plPercent: 12.4,
  pnlBreakdown: Array.from({ length: 20 }, (_, i) => ({
    trade: i + 1,
    profit: Math.round((Math.sin(i / 3) * 5 + i * 0.5) * 100) / 100,
  })),
  recentTrades: [
    { date: "2025-08-14", symbol: "AAPL", pl: 2.3 },
    { date: "2025-08-15", symbol: "TSLA", pl: -1.2 },
    { date: "2025-08-16", symbol: "MSFT", pl: 0.9 },
    { date: "2025-08-17", symbol: "AMZN", pl: 3.1 },
    { date: "2025-08-18", symbol: "NVDA", pl: -0.8 },
    { date: "2025-08-19", symbol: "META", pl: 2.6 },
    { date: "2025-08-20", symbol: "GOOGL", pl: -1.5 },
    { date: "2025-08-21", symbol: "NFLX", pl: 1.7 },
    { date: "2025-08-22", symbol: "AMD", pl: -0.4 },
    { date: "2025-08-23", symbol: "INTC", pl: 2.9 },
  ],
};

export default function App() {
  const [data, setData] = useState(null);
  const [expanded, setExpanded] = useState(false);

  // mimic API call
  useEffect(() => {
    setTimeout(() => setData(dummyData), 400);
  }, []);

  if (!data)
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-900 via-gray-900 to-black">
        <p className="text-indigo-300 animate-pulse text-lg">
          Loading Dashboard...
        </p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-gray-900 to-black text-gray-100 p-6 space-y-10">
      <h1 className="text-4xl font-extrabold text-center text-indigo-400 drop-shadow-lg">
        📊 Trading Analytics Dashboard
      </h1>

      {/* Button to expand metrics */}
      {!expanded && (
        <div className="flex justify-center">
          <button
            onClick={() => setExpanded(true)}
            className="px-6 py-3 rounded-xl bg-indigo-500 text-white font-semibold shadow-lg hover:bg-indigo-600 transition"
          >
            View Trading Overview ⬆️
          </button>
        </div>
      )}

      {/* ✅ Expanded Upper Metrics (only visible after click) */}
      <AnimatePresence>
        {expanded && (
          <div>
            <UpperMetrics data={data} />

            {/* Collapse button */}
            <div className="flex justify-center mt-6">
              <button
                onClick={() => setExpanded(false)}
                className="px-5 py-2 rounded-lg bg-red-500 text-white font-medium shadow hover:bg-red-600 transition"
              >
                Hide Trading Overview ⬇️
              </button>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* ✅ Always visible sections (charts + recent trades) */}
      <LowerSections data={data} />
    </div>
  );
}
