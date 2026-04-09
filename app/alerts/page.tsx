'use client';

import { useState } from 'react';
import { api } from '@/lib/api';

export default function AlertsPage() {
  const [address, setAddress] = useState('');
  const [telegram, setTelegram] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const validateAddress = (addr: string) => /^0x[a-fA-F0-9]{40}$/.test(addr);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!validateAddress(address)) {
      setError('Invalid EVM wallet address');
      return;
    }

    if (!telegram || telegram.length < 3) {
      setError('Please enter a valid Telegram username');
      return;
    }

    try {
      setLoading(true);
      await api.registerWallet(address, telegram);
      setSuccess(true);
    } catch (err) {
      console.error(err);
      setError('Failed to register for alerts. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="max-w-md mx-auto space-y-6 animate-slide-in">
          <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center text-accent text-3xl mx-auto">
            ✓
          </div>
          <h1 className="text-4xl font-bold">Successfully Registered!</h1>
          <p className="text-gray-400">
            We will now monitor <strong>{address.slice(0, 6)}...</strong> 24/7. 
            You&apos;ll receive a message on Telegram @{telegram} whenever a new airdrop is discovered.
          </p>
          <button 
            onClick={() => setSuccess(false)}
            className="text-accent underline hover:opacity-80 transition-opacity"
          >
            Register another wallet
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <h1 className="text-5xl font-bold tracking-tighter">
            Smart Alerts. <br />
            <span className="text-accent">Zero Friction.</span>
          </h1>
          <p className="text-xl text-gray-400">
            Don&apos;t check manually every day. Register your wallet and we&apos;ll ping you on Telegram 
            the moment we find a new distribution you&apos;re eligible for.
          </p>
          
          <ul className="space-y-4 pt-4">
            <li className="flex gap-3 text-sm text-gray-400">
              <span className="text-accent">✔</span> 24/7 background monitoring
            </li>
            <li className="flex gap-3 text-sm text-gray-400">
              <span className="text-accent">✔</span> Instant Telegram notifications
            </li>
            <li className="flex gap-3 text-sm text-gray-400">
              <span className="text-accent">✔</span> Multiple wallet support
            </li>
          </ul>
        </div>

        <div className="bg-card border border-border p-8 rounded-2xl shadow-2xl space-y-8">
          <div className="space-y-1">
            <h2 className="text-xl font-bold">Sign up for alerts</h2>
            <p className="text-sm text-gray-500">Fast, free, and secure registration.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase text-gray-500 tracking-wider">Wallet Address</label>
              <input
                type="text"
                placeholder="0x..."
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-black/40 border border-border p-4 rounded text-white focus:outline-none focus:border-accent transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase text-gray-500 tracking-wider">Telegram Username</label>
              <div className="relative">
                <span className="absolute left-4 top-4 text-gray-600">@</span>
                <input
                  type="text"
                  placeholder="username"
                  value={telegram}
                  onChange={(e) => setTelegram(e.target.value.replace('@', ''))}
                  className="w-full bg-black/40 border border-border p-4 pl-10 rounded text-white focus:outline-none focus:border-accent transition-colors"
                />
              </div>
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-accent py-4 text-lg"
            >
              {loading ? 'Registering...' : 'Enable Alerts'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
