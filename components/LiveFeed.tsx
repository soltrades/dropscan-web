'use client';

import { useEffect, useState } from 'react';
import { api, Contract } from '@/lib/api';
import { getRelativeTime } from '@/lib/format';
import NetworkBadge from './NetworkBadge';

export default function LiveFeed() {
  const [items, setItems] = useState<Contract[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFeed = async () => {
    try {
      const data = await api.getFeed();
      setItems(data);
    } catch (error) {
      console.error('Failed to fetch feed:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeed();
    const interval = setInterval(fetchFeed, 60000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-20 bg-card/50 border border-border animate-pulse rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Live Discovery</h3>
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
          <span className="text-[10px] text-accent font-bold uppercase">Live</span>
        </div>
      </div>
      
      {items.map((item) => (
        <div 
          key={item.id} 
          className="bg-card border border-border p-4 rounded-lg flex items-center justify-between transition-all hover:border-accent/40 animate-slide-in"
        >
          <div>
            <h4 className="font-semibold text-gray-200">{item.project_name}</h4>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-accent text-xs font-mono">{item.token_symbol}</span>
              <span className="text-gray-600 px-1">•</span>
              <span className="text-gray-500 text-[10px]">{getRelativeTime(item.updated_at)}</span>
            </div>
          </div>
          <NetworkBadge chainId={item.chain_id} />
        </div>
      ))}

      {items.length === 0 && (
        <div className="p-8 text-center bg-card/50 border border-dashed border-border rounded-lg">
          <p className="text-gray-600 text-sm italic">Scanning for new drops...</p>
        </div>
      )}
    </div>
  );
}
