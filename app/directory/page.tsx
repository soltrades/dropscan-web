'use client';

import { useEffect, useState } from 'react';
import { api, Contract } from '@/lib/api';
import NetworkBadge from '@/components/NetworkBadge';
import ClaimButton from '@/components/ClaimButton';

export default function DirectoryPage() {
  const [airdrops, setAirdrops] = useState<Contract[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchAirdrops = async () => {
      try {
        const data = await api.getAirdrops();
        setAirdrops(data);
      } catch (error) {
        console.error('Failed to fetch airdrops:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAirdrops();
  }, []);

  const filtered = airdrops.filter((d) => 
    d.project_name?.toLowerCase().includes(search.toLowerCase()) || 
    d.token_symbol?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-pulse">
        <div className="h-10 w-64 bg-card rounded" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-64 bg-card rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="space-y-6">
        <h1 className="text-4xl font-bold tracking-tight">Airdrop Directory</h1>
        <div className="max-w-md">
          <input
            type="text"
            placeholder="Search by project or token..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-card border border-border p-3 rounded-xl focus:outline-none focus:border-accent transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((drop) => (
          <div key={drop.id} className="bg-card border border-border p-6 rounded-2xl space-y-6 hover:border-accent/30 transition-colors flex flex-col">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <h3 className="text-xl font-bold">{drop.project_name}</h3>
                <span className="text-accent text-sm font-mono tracking-wider">{drop.token_symbol}</span>
              </div>
              <NetworkBadge chainId={drop.chain_id} />
            </div>

            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span className="text-accent font-bold">Status:</span>
                <span className="uppercase text-[10px] tracking-widest">{drop.status}</span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed line-clamp-2">
                Eligible users can claim {drop.token_symbol} on the {drop.project_name} platform.
              </p>
            </div>

            <div className="pt-4 border-t border-border">
              <ClaimButton 
                claimUrl={drop.claim_url ?? "#"} 
                contractAddress={drop.contract_address} 
                projectName={drop.project_name ?? "Unknown"} 
              />
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="col-span-full py-20 text-center border border-dashed border-border rounded-2xl">
            <p className="text-gray-500">No airdrops found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
