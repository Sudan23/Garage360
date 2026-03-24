import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Himalayan Motors Workshop",
  description: "Workshop management portal for Himalayan Motors Pvt. Ltd.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-slate-100 transition-colors duration-300`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen bg-background text-foreground">
            <header className="sticky top-0 z-50 border-b border-border bg-background/70 backdrop-blur">
              <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-sky-500/80 shadow-lg shadow-sky-500/20" />
                  <div className="flex flex-col leading-tight">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground line-clamp-1">
                      Himalayan Motors
                    </span>
                    <span className="text-sm font-bold text-foreground">
                      Workshop Portal
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground sm:flex">
                    <Link href="/" className="transition-colors hover:text-sky-400">
                      Overview
                    </Link>
                    <Link href="/dashboard" className="transition-colors hover:text-sky-400">
                      Dashboard
                    </Link>
                    <Link href="/inventory" className="transition-colors hover:text-sky-400">
                      Inventory
                    </Link>
                    <Link href="/job-order" className="transition-colors hover:text-sky-400">
                      Job Order
                    </Link>
                    <Link href="/portal" className="transition-colors hover:text-sky-400">
                      Customer Portal
                    </Link>
                    <Link href="/admin" className="transition-colors hover:text-sky-400">
                      Admin
                    </Link>
                  </nav>
                  <ThemeToggle />
                </div>
              </div>
            </header>
            <main className="mx-auto max-w-6xl px-4 py-6 sm:py-8">{children}</main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
