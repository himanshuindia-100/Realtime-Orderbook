"use client";
import React from "react";

interface OrderBookSideProps {
  type: "bid" | "ask";
  data: { price: number; amount: number; total: number }[];
}

const OrderBookSide: React.FC<OrderBookSideProps> = React.memo(({ type, data }) => {
  const maxTotal = React.useMemo(() => Math.max(...data.map(d => d.total), 1), [data]);

  return (
    <div className="flex-1">
      <div className="grid grid-cols-3 text-xs text-gray-400 border-b border-gray-700 pb-1 mb-1">
        <div>Price</div>
        <div className="text-right">Amount</div>
        <div className="text-right">Total</div>
      </div>

      <div className="space-y-0.5">
        {data.map((row, i) => {
          const { price, amount, total } = row;
          const barWidth = (total / maxTotal) * 100;

          return (
            <div
              key={i}
              className="relative grid grid-cols-3 text-sm font-mono px-2 py-0.5"
            >
              {/* Depth background */}
              <div
                className={`absolute top-0 left-0 h-full opacity-40 ${
                  type === "bid" ? "bg-green-500" : "bg-red-500"
                }`}
                style={{ width: `${barWidth}%` }}
              />

              {/* Row content */}
              <div className={`z-10 ${type === "bid" ? "text-green-400" : "text-red-400"}`}>
                {price.toFixed(2)}
              </div>
              <div className="z-10 text-right text-gray-200">{amount.toFixed(5)}</div>
              <div className="z-10 text-right text-gray-400">{total.toFixed(5)}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
});

OrderBookSide.displayName = "OrderBookSide";
export default OrderBookSide;
