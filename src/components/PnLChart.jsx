import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function PnLChart({ pnlData, plCurrency, plPercent }) {
  return (
    <div className="backdrop-blur-md bg-white/10 p-6 rounded-xl border border-white/20 shadow-md hover:shadow-xl transition duration-300">
      <h2 className="text-xl font-semibold mb-3 text-indigo-300">
        📈 P/L Breakdown
      </h2>
      <p
        className={`mb-4 font-medium ${
          plPercent >= 0 ? "text-green-400" : "text-red-400"
        }`}
      >
        {plCurrency >= 0 ? `+$${plCurrency}` : `-$${Math.abs(plCurrency)}`} (
        {plPercent}%)
      </p>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={pnlData}>
          <CartesianGrid strokeDasharray="4 4" stroke="#4b5563" />
          <XAxis dataKey="trade" stroke="#a5b4fc" />
          <YAxis stroke="#a5b4fc" />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(17, 24, 39, 0.85)",
              border: "1px solid #6366f1",
              borderRadius: "0.5rem",
              color: "#fff"
            }}
          />
          <Line
            type="monotone"
            dataKey="profit"
            stroke="#6366f1"
            strokeWidth={3}
            dot={{ r: 4, fill: "#6366f1" }}
            activeDot={{ r: 6, stroke: "#22c55e", strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
