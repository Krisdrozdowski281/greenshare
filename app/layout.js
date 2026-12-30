import { Suspense } from "react";
import { Geist } from "next/font/google";
import NavBar from "@/components/NavBar";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata = {
  title: { default: "GreenShare", template: "%s | GreenShare" },
  description: "Borrow tools and sustainability equipment from your community libraries.",
};

export default function RootLayout({ children }) {
  return (
    // Browser extensions can add attributes to <html>; this silences only that element's mismatch.
    <html lang="en" className={`${geistSans.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col">
        <header className="flex items-center gap-6 border-b border-zinc-300 px-6 py-3 dark:border-zinc-700">
          <span className="text-lg font-semibold text-emerald-700 dark:text-emerald-400">GreenShare</span>
          {/* Reads the session cookie, so it streams in behind a boundary. */}
          <Suspense fallback={null}>
            <NavBar />
          </Suspense>
        </header>
        <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
