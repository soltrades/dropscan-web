export interface ChainInfo {
  name: string;
  label: string;
  color: string;
  explorer: string;
}

export const CHAINS: Record<number, ChainInfo> = {
  1: {
    name: "Ethereum",
    label: "ETH",
    color: "#627EEA",
    explorer: "https://etherscan.io",
  },
  8453: {
    name: "Base",
    label: "Base",
    color: "#0052FF",
    explorer: "https://basescan.org",
  },
  42161: {
    name: "Arbitrum",
    label: "ARB",
    color: "#28A0F0",
    explorer: "https://arbiscan.io",
  },
  10: {
    name: "Optimism",
    label: "OP",
    color: "#FF0420",
    explorer: "https://optimistic.etherscan.io",
  },
  137: {
    name: "Polygon",
    label: "Polygon",
    color: "#8247E5",
    explorer: "https://polygonscan.com",
  },
};

export function getChain(chainId: number): ChainInfo {
  return CHAINS[chainId] || {
    name: "Unknown",
    label: "???",
    color: "#888888",
    explorer: "",
  };
}
