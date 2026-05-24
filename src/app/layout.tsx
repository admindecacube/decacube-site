import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Deca Cube Ltd — Software Company",
  description: "Deca Cube Ltd is a software company registered in England and Wales. We build tools for the construction industry.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={{ fontFamily: inter.style.fontFamily }}>
      <body style={{ margin: 0, padding: 0, background: "#ede9e0" }}>
        {children}
      </body>
    </html>
  );
}
