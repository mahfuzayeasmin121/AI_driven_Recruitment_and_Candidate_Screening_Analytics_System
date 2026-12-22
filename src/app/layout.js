import { GeistSans as geistSans } from "geist/font/sans";
import { GeistMono as geistMono } from "geist/font/mono";

import "./globals.css";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import { getCurrentUser } from "@/lib/auth";
import Footer from "@/components/Footer";
import AiChat from "@/components/ai-chat/AiChat";

export const metadata = {
  title: "HireFlow - Recruiter System",
  description:
    "A premium recruiter dashboard and public job listing experience built with Next.js and Tailwind CSS.",
};

export default async function RootLayout({ children }) {
  const user = await getCurrentUser();

  const isAuthenticated = !!user;
  const isAdmin = user?.role === "ADMIN";

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-100 text-slate-950">
        <Navbar isAuthenticated={isAuthenticated} isAdmin={isAdmin} />
        <main>
          {process.env.GROQ_API_KEY && <AiChat />}
          <Toaster position="top-center" />
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
