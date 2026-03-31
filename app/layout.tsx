import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NovaPay | Fintech Infrastructure",
  description: "Modern financial infrastructure for payments, treasury, and compliance."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
