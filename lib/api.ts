export interface Contract {
  id: string;
  created_at: string;
  updated_at: string;
  chain_id: number;
  contract_address: string;
  token_address: string | null;
  token_symbol: string | null;
  token_name: string | null;
  claim_method: string | null;
  deadline: string | null;
  project_name: string | null;
  project_url: string | null;
  claim_url: string | null;
  status: 'active' | 'expired' | 'unverified';
  verified: boolean;
}

export interface ScanResultItem {
  contract_id: string;
  project_name: string;
  token_symbol: string;
  chain_id: number;
  claim_url: string;
  amount_raw: string;
  is_eligible: boolean;
  usd_value: number;
  already_claimed: boolean;
}

export interface ScanResponse {
  status: string;
  data: {
    [walletAddress: string]: ScanResultItem[];
  };
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'https://dropscan-api-production.up.railway.app';

async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!res.ok) {
    throw new Error(`API Error: ${res.statusText}`);
  }

  return res.json();
}

export const api = {
  async scanWallets(addresses: string[]): Promise<ScanResponse> {
    return fetchAPI<ScanResponse>('/scan', {
      method: 'POST',
      body: JSON.stringify({ addresses }),
    });
  },

  async getFeed(): Promise<Contract[]> {
    const data = await fetchAPI<{ status: string; data: Contract[] }>('/feed');
    return data.data;
  },

  async getAirdrops(): Promise<Contract[]> {
    const data = await fetchAPI<{ status: string; data: Contract[] }>('/airdrops');
    return data.data;
  },

  async registerWallet(address: string, telegram_username: string): Promise<void> {
    await fetchAPI('/wallets', {
      method: 'POST',
      body: JSON.stringify({ address, telegram_username }),
    });
  },
};
