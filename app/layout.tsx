import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'UsahaKu Blog',
  description: 'A modern blog platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="bg-blue-600 text-white shadow-lg">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="text-2xl font-bold">
                UsahaKu Blog
              </Link>
              <div className="flex gap-6">
                <Link href="/" className="hover:text-blue-200">
                  Home
                </Link>
                <Link href="/blogs" className="hover:text-blue-200">
                  Blogs
                </Link>
                <Link href="/categories" className="hover:text-blue-200">
                  Categories
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <main className="min-h-screen bg-gray-50">
          {children}
        </main>

        <footer className="bg-gray-800 text-white py-8">
          <div className="container mx-auto px-4 text-center">
            <p>&copy; 2024 UsahaKu Blog. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}