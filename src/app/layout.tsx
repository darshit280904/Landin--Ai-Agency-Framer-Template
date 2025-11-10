import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["100","200","300","400", "500","600", "700"], // choose the weights you use
  variable: "--font-dm-sans", // CSS variable name
  display: "swap", // improves page speed
});

export const metadata: Metadata = {
  title: "My Next.js App",
  description: "Using DM Sans font from Google Fonts",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
