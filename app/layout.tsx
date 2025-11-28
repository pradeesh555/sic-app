import type { Metadata } from "next";
import "./globals.css";
import { NavBar } from "./components/NavBar";

export const metadata: Metadata = {
  title: "SIC — Sharing Is Caring",
  description: "Exchange items for free with your local community.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-slate-950">
      <body className="text-slate-50">
        <NavBar />
        <div className="min-h-[calc(100vh-3.5rem)] flex justify-center px-4 py-6">
          <div className="w-full max-w-6xl">{children}</div>
        </div>
      </body>
    </html>
  );
}
