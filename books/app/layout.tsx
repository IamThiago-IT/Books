import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { BooksProvider } from "./context/BooksContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Editora Online – Escreva seu livro",
  description: "Plataforma para escrever e publicar seus livros online",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <BooksProvider>
          <nav className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
            <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
              <a href="/" className="text-xl font-bold tracking-tight flex items-center gap-2">
                <span className="text-2xl">📖</span> Editora Online
              </a>
              <a
                href="/escrever"
                className="bg-accent hover:bg-accent-hover text-white px-5 py-2 rounded-full text-sm font-medium transition-colors"
              >
                + Novo Livro
              </a>
            </div>
          </nav>
          <main className="max-w-5xl mx-auto px-6 py-8">
            {children}
          </main>
        </BooksProvider>
      </body>
    </html>
  );
}
