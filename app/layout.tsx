import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Proficiency Survey — DecentraPlanet",
  description: "Help us design AI workshops that match your actual needs.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
