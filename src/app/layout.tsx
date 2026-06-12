import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Responsive Dashboard | Full Stack Squad",
  description: "A modern responsive dashboard built with Next.js and Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}