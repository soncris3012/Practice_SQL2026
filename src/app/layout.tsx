import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SQL Server Workbench — Thực hành Cơ sở dữ liệu & T-SQL',
  description: 'Môi trường thực hành viết truy vấn SQL Server (SSMS Desktop Workbench) chạy SQLite WASM trực tiếp trên trình duyệt.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className="overflow-hidden select-none sm:select-auto">{children}</body>
    </html>
  );
}
