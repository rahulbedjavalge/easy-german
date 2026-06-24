import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { BottomNav } from "@/components/BottomNav";
import { Navbar } from "@/components/Navbar";
import { Sidebar } from "@/components/Sidebar";
import { SpeechWarmup } from "@/components/SpeechWarmup";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DeutschFlow AI",
  description: "Learn German through real-life stories, vocabulary, quizzes, and AI tutor practice."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SpeechWarmup />
        <Sidebar />
        <Navbar />
        <main className="min-h-screen pb-24 lg:ml-72 lg:pb-0">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
