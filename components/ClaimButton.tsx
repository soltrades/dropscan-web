'use client';

import { useState } from 'react';

interface ClaimButtonProps {
  claimUrl: string;
  contractAddress: string;
  projectName: string;
}

export default function ClaimButton({ claimUrl, contractAddress, projectName }: ClaimButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleContinue = () => {
    window.open(claimUrl, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="btn-accent text-sm"
      >
        Claim
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="bg-card border border-border p-6 rounded-lg max-w-md w-full animate-slide-in">
            <h2 className="text-xl font-bold mb-4 text-accent">Security Warning</h2>
            <p className="text-gray-300 mb-4">
              You are leaving DropScan to visit the official <strong>{projectName}</strong> claim page.
            </p>
            <div className="bg-black/40 p-3 rounded mb-4 text-xs font-mono break-all border border-border">
              <span className="text-gray-500 block mb-1">Contract Address:</span>
              <span className="text-accent">{contractAddress}</span>
            </div>
            <p className="text-sm text-gray-400 mb-6 italic">
              Always verify the contract address and website URL before connecting your wallet to any application.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setIsOpen(false)}
                className="flex-1 py-2 px-4 rounded border border-border text-gray-300 hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleContinue}
                className="flex-1 btn-accent"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
