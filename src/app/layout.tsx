import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import PageLoader from "@/components/PageLoader";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import ThreeBackground from "@/components/ThreeBackground";
import AppBackground from "@/components/AppBackground";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Jayesh Karadkhele | Software Engineer",
  description: "Portfolio of Jayesh Karadkhele, a Software Engineer and Full Stack Developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} bg-[#0a0a0a] text-foreground antialiased min-h-screen relative overflow-x-hidden`}>
        <SmoothScroll>
          <AppBackground />
          <ThreeBackground />
          <CustomCursor />
          <ScrollProgress />
          <PageLoader />
          <Navbar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
