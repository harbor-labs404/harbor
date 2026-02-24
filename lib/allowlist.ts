/**
 * Access control for Dock Room
 * In production, this could be replaced with:
 * - Token balance check
 * - On-chain credential verification
 * - NFT ownership
 */

export const ALLOWLIST_ADDRESSES: string[] = [
  // Add addresses here
  // Example: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
];

export function isAddressAllowed(address: string | undefined): boolean {
  if (!address) return false;
  
  const normalizedAddress = address.toLowerCase();
  return ALLOWLIST_ADDRESSES.some(
    (allowedAddress) => allowedAddress.toLowerCase() === normalizedAddress
  );
}

/**
 * Future expansion: Token-gated access
 */
export interface TokenGateConfig {
  tokenAddress: string;
  minBalance: bigint;
  chainId: number;
}

export async function checkTokenBalance(
  userAddress: string,
  config: TokenGateConfig
): Promise<boolean> {
  // Placeholder for future token balance check
  // Would use viem/wagmi to check ERC-20 balance
  return false;
}
