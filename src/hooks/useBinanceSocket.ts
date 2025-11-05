// hooks/useBinanceSocket.ts
"use client";
import { useEffect, useReducer } from "react";

type Order = { price: number; amount: number };
type State = { bids: Order[]; asks: Order[] };

function reducer(state: State, action: any): State {
  switch (action.type) {
    case "UPDATE":
      return {
        bids: mergeOrders(state.bids, action.bids, "desc"),
        asks: mergeOrders(state.asks, action.asks, "asc"),
      };
    default:
      return state;
  }
}

function mergeOrders(oldOrders: Order[], updates: [string, string][], sort: "asc" | "desc") {
  const map = new Map(oldOrders.map(o => [o.price, o.amount]));
  for (const [p, q] of updates) {
    const price = parseFloat(p);
    const amount = parseFloat(q);
    if (amount === 0) map.delete(price);
    else map.set(price, amount);
  }
  const arr = Array.from(map, ([price, amount]) => ({ price, amount }));
  arr.sort((a, b) => (sort === "asc" ? a.price - b.price : b.price - a.price));
  return arr.slice(0, 20);
}

export default function useBinanceSocket(symbol = "btcusdt") {
  const [state, dispatch] = useReducer(reducer, { bids: [], asks: [] });

  useEffect(() => {
    const ws = new WebSocket(`wss://stream.binance.com:9443/ws/${symbol}@depth@100ms`);
    ws.onmessage = (e) => {
      const data = JSON.parse(e.data);
      dispatch({ type: "UPDATE", bids: data.b || [], asks: data.a || [] });
    };
    return () => ws.close();
  }, [symbol]);

  return state;
}
