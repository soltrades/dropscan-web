import WalletSearch from "@/components/WalletSearch";
import LiveFeed from "@/components/LiveFeed";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Left Column: Hero & Search */}
        <div className="lg:col-span-7 space-y-12">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none">
              Find your <br />
              <span className="text-accent italic">unclaimed</span> airdrops.
            </h1>
            <p className="text-xl text-gray-400 max-w-lg">
              Check eligibility across 50+ contracts on 5 chains simultaneously. 
              Simple, fast, and 100% free.
            </p>
          </div>

          <div className="p-8 bg-card border border-border rounded-2xl shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-accent/10 transition-colors" />
            <div className="relative z-10">
              <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent" />
                Multi-Wallet Scan
              </h2>
              <WalletSearch />
              <p className="mt-6 text-xs text-gray-600">
                Supports up to 5 wallets per scan. No private keys required.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Live Feed */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-card/30 border border-border p-6 rounded-2xl">
            <LiveFeed />
          </div>
        </div>
      </div>

      {/* Features Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32">
        <div className="p-6 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-accent text-xl">⚡</div>
          <h3 className="font-bold">Lightning Fast</h3>
          <p className="text-sm text-gray-500 line-clamp-2">Concurrent Web3 calls fetch your results in seconds, not minutes.</p>
        </div>
        <div className="p-6 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-accent text-xl">🛡️</div>
          <h3 className="font-bold">Safety First</h3>
          <p className="text-sm text-gray-500 line-clamp-2">We only link to verified, official claim sites. No middle-man contracts.</p>
        </div>
        <div className="p-6 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-accent text-xl">🔔</div>
          <h3 className="font-bold">Always Monitoring</h3>
          <p className="text-sm text-gray-500 line-clamp-2">Our background crawlers scan for new distributions 24/7.</p>
        </div>
      </div>
    </div>
  );
}
