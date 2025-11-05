import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Real-Time Order Book Visualizer",
  description: "A live Binance order book using Next.js, Tailwind CSS v4, and useReducer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-900 text-slate-100 font-sans">
        <main className="min-h-screen flex flex-col items-center justify-center p-6">
          {children}
        </main>
      </body>
    </html>
  );
}
