import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { Toaster } from "@/components/ui/sonner";
import ThemeProvider from "@/providers/ThemeProvider";
import ReduxProvider from "@/providers/ReduxProvider";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SupportFlow | Customer Support Platform",
    template: "%s | SupportFlow",
  },
  description:
    "A modern customer support workspace to manage tickets, conversations, and customer relationships.",
  applicationName: "SupportFlow",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
          scriptProps={{ type: "application/json" }}
        >
          <ReduxProvider>
            {children}
            <Toaster position="top-right" richColors closeButton />
          </ReduxProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
