import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AquaSphere — From Pond to Profit | Smart Shrimp Farming & Direct Trading",
  description:
    "Manage your Vannamei shrimp farms, understand your crop economics, connect directly with buyers, and make confident harvest decisions — all in one platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#0B2545]">
        {children}
      </body>
    </html>
  );
}
