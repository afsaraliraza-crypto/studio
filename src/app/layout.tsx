
import type { Metadata } from 'next';
import './globals.css';
import { Inter } from 'next/font/google';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { AppContextProvider } from '@/context/app-context';
import MainNav from '@/components/main-nav';

const inter = Inter({ subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  title: 'RMC Pharmacy Database',
  description: 'RMC Pharmacy Database Management System',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn('font-body antialiased h-full', inter.variable)}>
        <AppContextProvider>
          <div className="min-h-screen bg-background p-4 sm:p-8">
            <div className="max-w-7xl mx-auto">
              <MainNav />
              <main>
                {children}
              </main>
            </div>
          </div>
          <Toaster />
        </AppContextProvider>
      </body>
    </html>
  );
}
