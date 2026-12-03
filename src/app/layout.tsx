import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";
import Loader from "@/components/layout/Loader";
import CustomCursor from "@/components/motion/CustomCursor";
import Backdrop from "@/components/layout/Backdrop";
import ScrollProgress from "@/components/layout/ScrollProgress";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-serif", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  title: "Holy's Portfolio — iOS Developer · Product Manager & Designer",
  description:
    "Building meaningful digital products through iOS engineering, product thinking, and human-centered design.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${mono.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <Loader />
        <CustomCursor />
        <Backdrop />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
