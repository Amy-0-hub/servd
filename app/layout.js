import { Inter } from 'next/font/google'; // is used to import the Inter font directly from Google Fonts in a Next.js application. 
import "./globals.css";
import Header from '../components/Header';

const inter = Inter({ subsets: ['latin']});

export const metadata = {
  title: "Served - AI Recipes Platform",
  description: "AI-powered recipe platform for developers",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressContentEditableWarning>
      <body className={`${inter.className}`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <footer className="py-8 px-4 border-t">
          <div className="max-w-6xl mx-auto flex justify-center items-center">
            <p className="text-stone-500 text-sm">
              Made with  ❤️  by RoadsideCoder
            </p>
          </div>
        </footer>
        </body>
    </html>
  );
}
