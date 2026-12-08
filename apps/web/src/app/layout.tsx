import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CryptoX | Exchange infrastructure",
  description:
    "CryptoX is building a secure foundation for a digital asset exchange."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
