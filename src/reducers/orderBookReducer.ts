// src/reducers/orderBookReducer.ts
import type { AggTrade } from "../types";

export type OrderBookState = {
  bids: Map<string, number>;
  asks: Map<string, number>;
  trades: AggTrade[]; // newest first
};

export type Action =
  | { type: "SET_SNAPSHOT"; bids: Map<string, number>; asks: Map<string, number> }
  | { type: "BATCH_UPDATE"; bids: Map<string, number>; asks: Map<string, number> }
  | { type: "PUSH_TRADE"; trade: AggTrade };

export const initialState: OrderBookState = {
  bids: new Map(),
  asks: new Map(),
  trades: [],
};

export function orderBookReducer(state: OrderBookState, action: Action): OrderBookState {
  switch (action.type) {
    case "SET_SNAPSHOT":
      return { ...state, bids: new Map(action.bids), asks: new Map(action.asks) };
    case "BATCH_UPDATE":
      return { ...state, bids: new Map(action.bids), asks: new Map(action.asks) };
    case "PUSH_TRADE": {
      const next = [action.trade, ...state.trades];
      if (next.length > 50) next.length = 50;
      return { ...state, trades: next };
    }
    default:
      return state;
  }
}
