import { ScanResponse } from "@/lib/api";
import { formatUSD, formatAmount, shortenAddress } from "@/lib/format";
import NetworkBadge from "./NetworkBadge";
import ClaimButton from "./ClaimButton";

interface ResultsTableProps {
  results: ScanResponse['data'];
}

export default function ResultsTable({ results }: ResultsTableProps) {
  const walletAddresses = Object.keys(results);

  if (walletAddresses.length === 0) {
    return (
      <div className="text-center py-12 bg-card border border-border rounded-lg">
        <p className="text-gray-400">No eligibility data found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {walletAddresses.map((address: string) => {
        const walletResults = results[address].filter(r => r.is_eligible);
        
        return (
          <div key={address} className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center text-accent text-xs font-bold">
                W
              </div>
              <h2 className="text-xl font-mono text-gray-200">{shortenAddress(address)}</h2>
              <span className="text-sm text-gray-500">
                ({walletResults.length} eligible airdrops)
              </span>
            </div>

            {walletResults.length === 0 ? (
              <div className="p-8 bg-card border border-border rounded-lg text-center">
                <p className="text-gray-500 italic">No unclaimed airdrops found for this wallet.</p>
              </div>
            ) : (
              <div className="overflow-x-auto border border-border rounded-lg">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-black/40 text-gray-400 text-xs uppercase tracking-wider">
                      <th className="px-6 py-4 font-semibold">Project</th>
                      <th className="px-6 py-4 font-semibold">Token</th>
                      <th className="px-6 py-2 font-semibold">Network</th>
                      <th className="px-6 py-4 font-semibold">Amount</th>
                      <th className="px-6 py-4 font-semibold">USD Value</th>
                      <th className="px-6 py-4 font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-card">
                    {walletResults.map((item) => (
                      <tr key={item.contract_id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="px-6 py-4 font-medium">{item.project_name}</td>
                        <td className="px-6 py-4">
                          <span className="text-accent font-mono">{item.token_symbol}</span>
                        </td>
                        <td className="px-6 py-4">
                          <NetworkBadge chainId={item.chain_id} />
                        </td>
                        <td className="px-6 py-4 font-mono text-sm">
                          {formatAmount(item.amount_raw)}
                        </td>
                        <td className="px-6 py-4 font-mono text-sm text-accent">
                          {formatUSD(item.usd_value)}
                        </td>
                        <td className="px-6 py-4">
                          <ClaimButton 
                            claimUrl={item.claim_url} 
                            contractAddress="CHECK_MAPPING" // In a real app we'd pass total contract info
                            projectName={item.project_name}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
