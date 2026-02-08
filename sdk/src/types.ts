// Butler Monad Type Definitions

export interface TreasuryConfig {
  rpcUrl: string;
  privateKey: string;
  treasuryAddress: string;
}

export interface AgentWallet {
  address: string;
  dailyLimit: bigint;
  spent: bigint;
  lastReset: number;
}

export interface CircleConfig {
  apiKey: string;
  entitySecret: string;
  walletSetId?: string;
}

export interface CCTPConfig {
  tokenMessenger: string;
  messageTransmitter: string;
  domain: number;
}

export interface TransferResult {
  success: boolean;
  txHash?: string;
  error?: string;
}

export interface WalletBalance {
  address: string;
  balance: bigint;
  symbol: string;
}
