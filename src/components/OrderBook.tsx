"use client";
import React from "react";
import OrderBookSide from "./OrderBookSide";

interface Order {
  price: number;
  amount: number;
  total: number;
}

interface OrderBookProps {
  bids: Order[];
  asks: Order[];
}

const OrderBook: React.FC<OrderBookProps> = ({ bids, asks }) => {
  const highestBid = bids[0]?.price || 0;
  const lowestAsk = asks[0]?.price || 0;
  const spread = lowestAsk && highestBid ? lowestAsk - highestBid : 0;

  return (
    <div className="bg-gray-900 text-white p-4 rounded-2xl shadow-xl border border-gray-800 max-w-5xl mx-auto">
      <h2 className="text-xl font-bold mb-4 text-center text-gray-200">
        Live Order Book
      </h2>

      <div className="flex justify-between items-start space-x-6">
        {/* Bids (left) */}
        <div>
        <h3 className="text-green-400 font-semibold mb-4 text-center">Bids (Buy Orders)</h3>
        <br/>
        <OrderBookSide type="bid" data={bids} />
        </div>
        {/* Spread (middle) */}
        <div className="flex flex-col items-center justify-center min-w-[120px] text-center">
          <div className="text-gray-400 text-sm mb-1">Spread</div>
          <div className="text-yellow-400 text-lg font-semibold">
            {spread.toFixed(2)}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            ({((spread / lowestAsk) * 100).toFixed(3)}%)
          </div>
        </div>

        {/* Asks (right) */}
        <div>
        <h3 className="text-red-400 font-semibold mb-4 text-center">Asks (Sell Orders)</h3>
        <br/>
        <OrderBookSide type="ask" data={asks} />
        </div>
      </div>
    </div>
  );
};

export default OrderBook;
