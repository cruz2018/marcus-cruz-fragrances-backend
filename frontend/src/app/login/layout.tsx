import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../../app/globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Logga in | Marcus Cruz",
  description: "Logga in på Marcus Cruz Fragrances",
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${inter.variable} antialiased bg-[#f5f5f5] min-h-screen w-full flex flex-col items-center justify-center`}>
      {children}
    </div>
  );
}
