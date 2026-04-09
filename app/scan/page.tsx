'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { api, ScanResponse } from '@/lib/api';
import ResultsTable from '@/components/ResultsTable';
import Link from 'next/link';
import { Suspense } from 'react';

function ScanContent() {
  const searchParams = useSearchParams();
  const addressList = searchParams.getAll('addresses');
  const addressKey = addressList.join(',');
  
  const [data, setData] = useState<ScanResponse['data'] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (addressList.length === 0) {
      setLoading(false);
      return;
    }

    const performScan = async () => {
      try {
        setLoading(true);
        const result = await api.scanWallets(addressList);
        setData(result.data);
      } catch (err) {
        console.error(err);
        setError('Failed to scan wallets. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    performScan();
  }, [addressKey]);

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-10 w-64 bg-card rounded" />
        <div className="space-y-4">
          <div className="h-48 bg-card rounded-lg" />
          <div className="h-48 bg-card rounded-lg" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-center">
        {error}
      </div>
    );
  }

  if (!data || addressList.length === 0) {
    return (
      <div className="text-center py-20 space-y-6">
        <h2 className="text-3xl font-bold">No addresses provided</h2>
        <p className="text-gray-400">Go back home and enter your wallet addresses to scan.</p>
        <Link href="/" className="inline-block btn-accent">Go Home</Link>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Scan Results</h1>
          <p className="text-gray-400">Showing eligibility across {addressList.length} monitored wallets.</p>
        </div>
        
        <Link href="/alerts" className="bg-white/5 border border-border px-6 py-3 rounded-xl hover:text-accent transition-colors flex items-center gap-2 group">
          <span>Get alerts for these wallets</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </Link>
      </div>

      <ResultsTable results={data} />
    </div>
  );
}

export default function ScanPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Suspense fallback={<div>Loading scan engine...</div>}>
        <ScanContent />
      </Suspense>
    </div>
  );
}
