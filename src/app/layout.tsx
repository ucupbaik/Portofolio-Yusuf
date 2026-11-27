import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Yusuf Habibi — Portofolio",
  description:
    "Portofolio Muhammad Yusuf Habibi — Produksi siaran, live production, event technical direction, multimedia dan audiovisual.",
};

export const viewport: Viewport = {
  themeColor: "#0b0c0f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
