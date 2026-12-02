import type { Metadata } from "next";
import "./globals.css";
import Loader from "@/components/Loader";
import Cursor from "@/components/Cursor";

export const metadata: Metadata = {
  title: "Holpras — Portfolio",
  description: "Personal portfolio of Holpras",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,800,900&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col font-sans"><Loader />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
