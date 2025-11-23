import type { Metadata } from "next";
import { Tajawal, Cairo } from "next/font/google";
import "./globals.css";

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  variable: "--font-display"
});

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: "أنماط القيادة الإدارية",
  description:
    "منصة تفاعلية تستعرض أنماط القيادة الإدارية وأساليب تطوير القادة في بيئات العمل الحديثة."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${tajawal.variable} ${cairo.variable} bg-slate-950 text-slate-50`}
      >
        {children}
      </body>
    </html>
  );
}
