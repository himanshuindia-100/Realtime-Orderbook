# 📊 Real-Time Binance Order Book Visualizer

A high-performance, real-time **BTC/USDT Order Book and Recent Trades Visualizer**, built using **Next.js **, **TypeScript**, and **Tailwind CSS**.  
This project connects directly to the **Binance WebSocket API** to stream live market data and render an efficient, responsive, and visually clear trading interface.

---

## ⚙️ Features

✅ **Live WebSocket Integration**
- Streams *real-time* order book (depth) and trade updates from Binance API.  
- Automatically parses and updates bid/ask data with minimal lag.  

✅ **Efficient State Management**
- Uses optimized React hooks and memoization for non-blocking UI updates.  
- Bids and Asks update independently to avoid unnecessary re-renders.  

✅ **Order Book**
- Displays live **bids** (green) and **asks** (red) side-by-side.  
- Includes **Spread** calculation (difference between lowest ask and highest bid).  
- Depth visualization: proportional highlight bars show liquidity per price level.  

✅ **Recent Trades**
- Shows the 50 most recent trades in real time.  
- Trades scroll automatically with smooth updates.  
- Color-coded for quick buy/sell identification.

✅ **Responsive UI**
- Binance-style clean layout.
- Works seamlessly on desktops and large screens.

---

## 🧰 Tech Stack

| Category | Technology |
|-----------|-------------|
| Framework | **Next.js** |
| Language | **TypeScript** |
| Styling | **Tailwind CSS** |
| Data Source | **Binance WebSocket API** |
| Deployment | **Vercel** |

---

## 🪄 Design Choices & Trade-offs

- **Next.js with TypeScript** was chosen for scalability and clarity in type safety.  
- **Tailwind CSS** was used for rapid, consistent, and responsive UI design.  
- **WebSocket hooks** directly handle streaming instead of third-party libraries for more control.  
- **React state management (useReducer)** was used instead of Zustand — since only two data streams (depth + trades) needed handling, keeping dependencies light.  
- **Memoization and partial updates** prevent heavy recomputation of the entire order book.

---



## 🚀 Installation & Running Locally

```bash
# 1️⃣ Clone the repository
git clone https://github.com/your-username/realtime-orderbook.git
cd realtime-orderbook

# 2️⃣ Install dependencies
npm install

# 3️⃣ Run the development server
npm run dev

Then open http://localhost:3000 in your browser.

```

### 🌐 Live Demo
Hosted On Vercel: https://realtime-orderbook-one.vercel.app/


### 🧑‍💻 Author

Himanshu Gupta
Built with ❤️ using Next.js and Tailwind CSS