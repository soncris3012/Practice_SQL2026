import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Học Cơ Sở Dữ Liệu & SQL Playground Trực Tuyến 2026',
  description: 'Nền tảng học tập Cơ sở dữ liệu và thực hành SQL tương tác, dựa trên toàn bộ 13 bài giảng PDF của Học viện Kỹ thuật Quân sự.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
