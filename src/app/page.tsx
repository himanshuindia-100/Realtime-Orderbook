"use client";
import React, { useEffect, useReducer, useMemo, useState } from "react";
import OrderBook from "@/components/OrderBook";
import RecentTrades from "@/components/RecentTrades";

type OrderMap = Map<number, number>;

interface OrderState {
  bids: OrderMap;
  asks: OrderMap;
}

type Action =
  | { type: "RESET"; bids: [string, string][]; asks: [string, string][] }
  | { type: "UPDATE_BIDS"; updates: [string, string][] }
  | { type: "UPDATE_ASKS"; updates: [string, string][] };

const orderReducer = (state: OrderState, action: Action): OrderState => {
  switch (action.type) {
    case "RESET":
      return {
        bids: new Map(action.bids.map(([p, q]) => [parseFloat(p), parseFloat(q)])),
        asks: new Map(action.asks.map(([p, q]) => [parseFloat(p), parseFloat(q)])),
      };
    case "UPDATE_BIDS": {
      const bids = new Map(state.bids);
      for (const [p, q] of action.updates) {
        const price = parseFloat(p);
        const qty = parseFloat(q);
        if (qty === 0) bids.delete(price);
        else bids.set(price, qty);
      }
      return { ...state, bids };
    }
    case "UPDATE_ASKS": {
      const asks = new Map(state.asks);
      for (const [p, q] of action.updates) {
        const price = parseFloat(p);
        const qty = parseFloat(q);
        if (qty === 0) asks.delete(price);
        else asks.set(price, qty);
      }
      return { ...state, asks };
    }
    default:
      return state;
  }
};

export default function Home() {
  const [state, dispatch] = useReducer(orderReducer, { bids: new Map(), asks: new Map() });
  const [trades, setTrades] = useState<any[]>([]);

  // Binance Order Book WS
  useEffect(() => {
    const ws = new WebSocket("wss://stream.binance.com:9443/ws/btcusdt@depth20@100ms");
    ws.onmessage = (e) => {
      const data = JSON.parse(e.data);
      if (data.bids && data.asks) {
        dispatch({ type: "RESET", bids: data.bids, asks: data.asks });
      } else {
        if (data.b) dispatch({ type: "UPDATE_BIDS", updates: data.b });
        if (data.a) dispatch({ type: "UPDATE_ASKS", updates: data.a });
      }
    };
    return () => ws.close();
  }, []);

  // Binance Trades WS
  useEffect(() => {
    const tradeWS = new WebSocket("wss://stream.binance.com:9443/ws/btcusdt@trade");
    tradeWS.onmessage = (event) => {
      const trade = JSON.parse(event.data);
      setTrades((prev) => [
        { price: parseFloat(trade.p), qty: parseFloat(trade.q), isBuyerMaker: trade.m, time: trade.T },
        ...prev.slice(0, 40), // keep only last 40 trades
      ]);
    };
    return () => tradeWS.close();
  }, []);

  const bids = useMemo(() => {
    const sorted = Array.from(state.bids.entries())
      .filter(([, qty]) => qty > 0)
      .sort((a, b) => b[0] - a[0]);
    let total = 0;
    return sorted.map(([price, amount]) => {
      total += amount;
      return { price, amount, total };
    });
  }, [state.bids]);

  const asks = useMemo(() => {
    const sorted = Array.from(state.asks.entries())
      .filter(([, qty]) => qty > 0)
      .sort((a, b) => a[0] - b[0]);
    let total = 0;
    return sorted.map(([price, amount]) => {
      total += amount;
      return { price, amount, total };
    });
  }, [state.asks]);

  return (
    <main className="min-h-screen bg-gray-950 flex flex-col items-center justify-start p-8 space-y-6">
      <h1 className="text-3xl font-bold text-blue-400 mb-2">BTC/USDT Live Dashboard</h1>
      <div>
      <OrderBook bids={bids.slice(0, 20)} asks={asks.slice(0, 20)} /> 
      <RecentTrades trades={trades} />
      </div>
    </main>
  );
}
