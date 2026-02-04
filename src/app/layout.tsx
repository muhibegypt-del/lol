import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Life Time Visualizer | See Your Remaining Time",
  description: "Visualize how your remaining life will be spent across sleep, work, and free time. Enter your age and see your life in perspective.",
  keywords: ["life expectancy", "time visualization", "life calculator", "time remaining"],
  authors: [{ name: "Life Time Visualizer" }],
  openGraph: {
    title: "Life Time Visualizer",
    description: "See your remaining life in months, beautifully visualized",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
