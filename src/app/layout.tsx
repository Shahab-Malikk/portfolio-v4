import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import StatusBar from "@/components/layout/StatusBar";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Shahab Malik | Software Engineer",
  description:
    "Portfolio of Shahab Malik — Software Engineer with 3+ years of experience building web and mobile applications with React, Next.js, Vue.js, Flutter.",
  keywords: ["Shahab Malik", "Software Engineer", "Portfolio", "React", "Flutter", "Next.js"],
  authors: [{ name: "Shahab Malik" }],
  openGraph: {
    title: "Shahab Malik | Software Engineer",
    description: "Software Engineer with 3+ years of experience building web and mobile applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
      <body className="bg-surface-950 text-text-primary min-h-screen flex">
        <Sidebar />
        <div className="flex-1 flex flex-col ml-0 md:ml-16 lg:ml-56">
          <main className="flex-1 overflow-y-auto">{children}</main>
          <StatusBar />
        </div>
      </body>
    </html>
  );
}
