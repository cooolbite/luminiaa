import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LUMINA - Premium Cinematic Optics & Custom Camera Configurator",
  description: "Configure and craft your Lumina Series One professional imaging setups. Hand-calibrated high-end mirrorless cameras, titanium housings, and f/1.2 precision lenses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
