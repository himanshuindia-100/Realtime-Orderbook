"use client";
import React from "react";

interface Trade {
  price: number;
  qty: number;
  isBuyerMaker: boolean; // true = sell trade (red), false = buy trade (green)
  time: number;
}

interface RecentTradesProps {
  trades: Trade[];
}

const RecentTrades: React.FC<RecentTradesProps> = ({ trades }) => {
  return (
    <div className="bg-gray-900 text-white p-4 rounded-2xl shadow-xl border border-gray-800 mt-6 max-w-5xl mx-auto">
      <h2 className="text-lg font-semibold mb-3 text-gray-200 text-center">
        Recent Trades
      </h2>

      <div className="grid grid-cols-3 text-sm text-gray-400 border-b border-gray-700 pb-2">
        <div className="text-left">Price (USDT)</div>
        <div className="text-center">Amount (BTC)</div>
        <div className="text-right">Time</div>
      </div>

      <div className="max-h-64 overflow-y-auto mt-2 space-y-1">
        {trades.map((t, idx) => (
          <div
            key={idx}
            className={`grid grid-cols-3 text-sm py-1 rounded-md px-2 ${
              t.isBuyerMaker
                ? "text-red-400 bg-red-900/20"
                : "text-green-400 bg-green-900/20"
            }`}
          >
            <div className="text-left">{t.price.toFixed(2)}</div>
            <div className="text-center">{t.qty.toFixed(5)}</div>
            <div className="text-right text-gray-500">
              {new Date(t.time).toLocaleTimeString("en-US", {
                hour12: false,
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentTrades;
