import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pokémon Gallery",
  description: "Pokemon Gallery that displays pokemon images",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="flex min-h-full flex-col bg-background">
        <header className="border-b border-border bg-primary-foreground">
          <div className="mx-auto flex w-full max-w-6xl items-center px-4 py-4 sm:px-6">
            <Link
              href="/"
              className="flex items-center gap-2 text-lg font-bold tracking-tight"
            >
              <div className="bord h-4 w-4 shrink-0 border-2 bg-red-500"></div>
              <span>Pokemon Gallery</span>
            </Link>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
