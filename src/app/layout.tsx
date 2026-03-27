import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flavored — Premium Coffee Experience",
  description:
    "Discover the finest coffee blends at Flavored. From Americano to Cappuccino, experience coffee crafted to perfection. Reserve a table or order through our app.",
  keywords: ["coffee", "cafe", "premium coffee", "latte", "cappuccino", "americano", "coffee shop"],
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
