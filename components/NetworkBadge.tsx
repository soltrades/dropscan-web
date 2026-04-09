import { getChain } from "@/lib/chains";

export default function NetworkBadge({ chainId }: { chainId: number }) {
  const chain = getChain(chainId);
  
  return (
    <span 
      className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border"
      style={{ 
        color: chain.color, 
        borderColor: `${chain.color}44`,
        backgroundColor: `${chain.color}11` 
      }}
    >
      {chain.label}
    </span>
  );
}
