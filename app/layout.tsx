import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "คู่มือการติดตั้ง Git",
  description: "เรียนรู้การติดตั้งและใช้งาน Git เบื้องต้นแบบครบจบในที่เดียว",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
