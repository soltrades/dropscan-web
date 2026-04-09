'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function WalletSearch() {
  const router = useRouter();
  const [wallets, setWallets] = useState<string[]>(['']);
  const [errors, setErrors] = useState<string[]>([]);

  const validateAddress = (addr: string) => {
    return /^0x[a-fA-F0-9]{40}$/.test(addr);
  };

  const handleAddWallet = () => {
    if (wallets.length < 5) {
      setWallets([...wallets, '']);
      setErrors([...errors, '']);
    }
  };

  const handleUpdateWallet = (index: number, value: string) => {
    const newWallets = [...wallets];
    newWallets[index] = value;
    setWallets(newWallets);

    const newErrors = [...errors];
    if (value && !validateAddress(value)) {
      newErrors[index] = 'Invalid EVM address';
    } else {
      newErrors[index] = '';
    }
    setErrors(newErrors);
  };

  const handleRemoveWallet = (index: number) => {
    setWallets(wallets.filter((_, i) => i !== index));
    setErrors(errors.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validAddresses = wallets.filter(addr => validateAddress(addr));
    
    if (validAddresses.length === 0) {
      alert('Please enter at least one valid address.');
      return;
    }

    const query = validAddresses.map(addr => `addresses=${addr}`).join('&');
    router.push(`/scan?${query}`);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl space-y-4">
      {wallets.map((wallet, index) => (
        <div key={index} className="space-y-1">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="0x..."
              value={wallet}
              onChange={(e) => handleUpdateWallet(index, e.target.value)}
              className={`flex-1 bg-card border ${errors[index] ? 'border-red-500' : 'border-border'} p-3 rounded text-white focus:outline-none focus:border-accent transition-colors`}
            />
            {wallets.length > 1 && (
              <button
                type="button"
                onClick={() => handleRemoveWallet(index)}
                className="px-3 text-gray-500 hover:text-red-500 transition-colors"
              >
                ✕
              </button>
            )}
          </div>
          {errors[index] && (
            <p className="text-red-500 text-xs pl-1">{errors[index]}</p>
          )}
        </div>
      ))}

      <div className="flex gap-4 pt-2">
        {wallets.length < 5 && (
          <button
            type="button"
            onClick={handleAddWallet}
            className="text-gray-400 hover:text-accent text-sm transition-colors"
          >
            + Add another wallet
          </button>
        )}
      </div>

      <button type="submit" className="w-full btn-accent py-4 text-lg">
        Check Eligibility
      </button>
    </form>
  );
}
