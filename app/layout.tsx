import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Using Inter as Geist is default but Inter is safer for system font fallback
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DropScan | Free EVM Airdrop Checker",
  description: "Scan multiple wallets for unclaimed airdrops across Ethereum, Base, Arbitrum, Optimism and Polygon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-background text-foreground min-h-screen flex flex-col`}>
        <nav className="border-b border-border bg-black/50 backdrop-blur-md sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-accent flex items-center justify-center text-black font-bold">D</div>
                <span className="text-xl font-bold tracking-tighter">DROPSCAN</span>
              </Link>
              
              <div className="hidden md:flex items-center gap-8">
                <Link href="/directory" className="text-sm text-gray-400 hover:text-white transition-colors">Directory</Link>
                <Link href="/alerts" className="text-sm text-gray-400 hover:text-white transition-colors">Alerts</Link>
                <Link href="/scan" className="px-4 py-2 rounded-full border border-accent/20 text-accent text-sm hover:bg-accent/5 transition-colors">Check Wallets</Link>
              </div>
            </div>
          </div>
        </nav>

        <main className="flex-1">
          {children}
        </main>

        <footer className="border-t border-border bg-card/50 py-12 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-accent flex items-center justify-center text-black text-xs font-bold">D</div>
                  <span className="font-bold tracking-tighter">DROPSCAN</span>
                </div>
                <p className="text-sm text-gray-500">
                  The fastest, free airdrop checker for Ethereum and L2s. 
                  Zero cost, zero tracking, just your drops.
                </p>
              </div>
              
              <div>
                <h4 className="text-sm font-semibold mb-4 uppercase text-gray-400">Project</h4>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li><Link href="/directory" className="hover:text-accent">Airdrop Directory</Link></li>
                  <li><Link href="/alerts" className="hover:text-accent">Email Alerts</Link></li>
                  <li><Link href="/scan" className="hover:text-accent">Multiscan</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold mb-4 uppercase text-gray-400">Transparency</h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  DropScan is a free tool. We do not store your private keys and will never ask for them. 
                  All eligible claim links point directly to the officially verified project domains.
                </p>
              </div>
            </div>
            <div className="border-t border-border/50 mt-12 pt-8 text-center text-xs text-gray-600">
              © {new Date().getFullYear()} DropScan. Not financial advice.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
