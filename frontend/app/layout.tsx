import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from 'next/link';
import MobileNav from './components/MobileNav';
import { primaryNavLinks } from './nav-links';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
title: "YBM - SAT, IELTS & University Admissions Platform",
description: "Comprehensive preparation platform for SAT, IELTS, and university admissions guidance for USA, Europe, and Hong Kong",
keywords: "SAT prep, IELTS preparation, university admissions, study abroad, education platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
    <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <nav className="relative container mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="font-bold text-xl">YBM</Link>
            <div className="hidden md:flex items-center space-x-8">
            {primaryNavLinks.map((link) => (
                <Link key={link.href} href={link.href} className="hover:text-blue-600 transition-colors">
                {link.label}
                </Link>
            ))}
            <Link href="/login" className="px-4 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors">Login</Link>
            </div>
            <MobileNav links={primaryNavLinks} />
        </nav>
        </header>
        <main className="min-h-screen">
        {children}
        </main>
        <footer className="bg-gray-50 border-t">
        <div className="container mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
                <h3 className="font-bold mb-4">YBM</h3>
                <p className="text-gray-600">Empowering students worldwide to achieve their academic goals.</p>
            </div>
            <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2">
                <li><Link href="/sat" className="text-gray-600 hover:text-blue-600">SAT Preparation</Link></li>
                <li><Link href="/ielts" className="text-gray-600 hover:text-blue-600">IELTS Training</Link></li>
                <li><Link href="/universities" className="text-gray-600 hover:text-blue-600">University Guide</Link></li>
                </ul>
            </div>
            <div>
                <h4 className="font-semibold mb-4">Community</h4>
                <ul className="space-y-2">
                <li><Link href="/community" className="text-gray-600 hover:text-blue-600">Forums</Link></li>
                <li><Link href="/community/events" className="text-gray-600 hover:text-blue-600">Events</Link></li>
                <li><Link href="/blog" className="text-gray-600 hover:text-blue-600">Blog</Link></li>
                </ul>
            </div>
            <div>
                <h4 className="font-semibold mb-4">Contact</h4>
                <ul className="space-y-2">
                <li><Link href="/contact" className="text-gray-600 hover:text-blue-600">Get in Touch</Link></li>
                <li><Link href="/support" className="text-gray-600 hover:text-blue-600">Support</Link></li>
                </ul>
            </div>
            </div>
            <div className="mt-8 pt-8 border-t text-center text-gray-600">
            <p>&copy; {new Date().getFullYear()} YBM. All rights reserved.</p>
            </div>
        </div>
        </footer>
    </body>
    </html>
  );
}
