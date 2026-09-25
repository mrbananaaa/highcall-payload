import BaseLayout from "@/components/layouts/base-layout";
import "@/styles/global.css";
import type { Metadata } from "next";
import { Anybody, Hanken_Grotesk } from "next/font/google";
import AppProvider from "./provider";

const anybody = Anybody({
  subsets: ["latin"],
  variable: "--font-anybody",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
});

export const metadata: Metadata = {
  title: "Highcall | DJ & Producer",
  description: "Official Electronic Press Kit (EPK) for Highcall.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${anybody.variable} ${hankenGrotesk.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="bg-background text-white">
        <AppProvider>
          <BaseLayout>{children}</BaseLayout>
        </AppProvider>
      </body>
    </html>
  );
}
