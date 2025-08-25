import React from "react";
import MetricCard from "./MetricCard";
import RecentTrades from "./RecentTrades";
import PnLChart from "./PnLChart";
import PnLBarChart from "./PnLBarChart";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";


import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};
const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

export function UpperMetrics({ data }) {
  return (
    <motion.div
      className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={item}>
        <MetricCard
          title="Win Rate (%)"
          value={`${data.winRate}%`}
          positive={data.winRate > 50}
        />
      </motion.div>
      <motion.div variants={item}>
        <MetricCard
          title="Profit Factor"
          value={data.profitFactor}
          positive={data.profitFactor >= 1}
        />
      </motion.div>
      <motion.div variants={item}>
        <MetricCard
          title="Average Return (%)"
          value={`${data.avgReturn}%`}
          positive={data.avgReturn > 0}
        />
      </motion.div>
      <motion.div variants={item}>
        <MetricCard
          title="Max Drawdown (%)"
          value={`${data.maxDrawdown}%`}
          positive={data.maxDrawdown < 20}
        />
      </motion.div>
      <motion.div variants={item}>
        <MetricCard title="Total Trades" value={data.totalTrades} />
      </motion.div>
      <motion.div variants={item}>
        <MetricCard title="Winning Trades" value={data.winningTrades} positive />
      </motion.div>
      <motion.div variants={item}>
        <MetricCard
          title="Losing Trades"
          value={data.losingTrades}
          positive={false}
        />
      </motion.div>
      <motion.div variants={item}>
        <MetricCard
          title="Longest Win Streak"
          value={data.longestWinStreak}
        />
      </motion.div>
      <motion.div variants={item}>
        <MetricCard
          title="Longest Loss Streak"
          value={data.longestLossStreak}
        />
      </motion.div>
      <motion.div variants={item}>
        <MetricCard
          title="Sharpe Ratio"
          value={data.sharpeRatio}
          positive={data.sharpeRatio > 1}
        />
      </motion.div>
    </motion.div>
  );
}


export function LowerSections({ data }) {
  const pieData = [
    { name: "Winning Trades", value: data.winningTrades },
    { name: "Losing Trades", value: data.losingTrades },
  ];
  const COLORS = ["#4ade80", "#f87171"];

  return (
    <div className="space-y-8">

      <PnLBarChart
        pnlData={data.pnlBreakdown}
        plCurrency={data.plCurrency}
        plPercent={data.plPercent}
      />

      <PnLChart
        pnlData={data.pnlBreakdown}
        plCurrency={data.plCurrency}
        plPercent={data.plPercent}
      />


      <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-bold mb-4 text-indigo-300">
          Winning vs Losing Trades
        </h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

    
      <RecentTrades trades={data.recentTrades} />
    </div>
  );
}
