import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Responsive Dashboard | Full Stack Squad",
  description: "A modern responsive dashboard built with Next.js and Tailwind CSS",
  // ✅ Add this line below to fix the warning
  metadataBase: new URL("https://responsive-dashboard-murex.vercel.app/"),
  openGraph: {
    title: "Responsive Dashboard",
    description: "Check out my responsive dashboard!",
    images: [{
      url: "/og-image.png",
      width: 1200,
      height: 630,
    }],
  },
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