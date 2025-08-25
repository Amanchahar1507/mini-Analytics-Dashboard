import React from "react";

export default function RecentTrades({ trades }) {
  return (
    <div className="backdrop-blur-md bg-white/10 p-6 rounded-xl border border-white/20 shadow-md hover:shadow-xl transition duration-300">
      <h2 className="text-xl font-semibold mb-3 text-indigo-300">
        📝 Recent 10 Trades
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-indigo-800/30 text-left text-indigo-200">
              <th className="py-2 px-3">Date</th>
              <th className="py-2 px-3">Symbol</th>
              <th className="py-2 px-3">P/L (%)</th>
            </tr>
          </thead>
          <tbody>
            {trades.map((t, i) => (
              <tr
                key={i}
                className="border-t border-gray-700 hover:bg-indigo-800/30 transition"
              >
                <td className="py-2 px-3">{t.date}</td>
                <td className="py-2 px-3 font-semibold text-indigo-300">
                  {t.symbol}
                </td>
                <td
                  className={`py-2 px-3 font-medium ${
                    t.pl > 0 ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {t.pl}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
