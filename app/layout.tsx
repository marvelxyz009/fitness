import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fitness Planner — Ăn uống • Đi bộ • Tập luyện",
  description: "Kế hoạch ăn uống và tập luyện 52 tuần, bắt đầu 04/05/2026",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
