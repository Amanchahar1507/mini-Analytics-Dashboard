import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function PnLBarChart({ pnlData, plCurrency, plPercent }) {
  return (
    <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg">
      <h2 className="text-xl font-bold mb-4 text-indigo-300">
        📊 P/L Breakdown (Cumulative - Bar Chart)
      </h2>
      <p className="mb-2 text-gray-300">
        Total:{" "}
        <span className="font-semibold text-green-400">
          ${plCurrency} ({plPercent}%)
        </span>
      </p>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={pnlData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="trade" stroke="#bbb" />
            <YAxis stroke="#bbb" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1f2937",
                borderRadius: "8px",
                border: "none",
                color: "#fff",
              }}
            />
            <Legend />
            <Bar dataKey="profit" fill="#60a5fa" name="Profit/Loss ($)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
