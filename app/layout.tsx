import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Finans Paneli — Expense Management" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className="bg-zinc-50 text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-100">{children}</body>
    </html>
  );
}
