import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import FloatingContact from "@/components/Common/FloatingContact";
import { company } from "@/data/company";
export const metadata: Metadata = { title: `${company.name} | ${company.tagline}`, description: company.description };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Navbar />{children}<Footer /><FloatingContact /></body></html>;
}
