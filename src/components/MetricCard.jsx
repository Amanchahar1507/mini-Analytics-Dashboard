import React from "react";

export default function MetricCard({ title, value, positive }) {
  const color =
    positive === undefined
      ? "text-gray-100"
      : positive
      ? "text-green-400"
      : "text-red-400";

  return (
    <div className="backdrop-blur-md bg-white/10 p-5 rounded-xl border border-white/20 shadow-md hover:shadow-2xl hover:scale-105 transition transform duration-300 ease-out">
      <p className="text-sm text-gray-300">{title}</p>
      <p className={`text-3xl font-bold mt-1 ${color}`}>{value}</p>
    </div>
  );
}
