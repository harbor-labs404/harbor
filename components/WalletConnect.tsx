"use client";

import { useAccount, useConnect, useDisconnect } from "wagmi";
import { Button } from "./Button";

export function WalletConnect() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-4">
        <div className="font-mono text-xs text-harbor-text/60">
          {address.slice(0, 6)}...{address.slice(-4)}
        </div>
        <Button variant="outline" onClick={() => disconnect()}>
          Disconnect
        </Button>
      </div>
    );
  }

  // Only show ONE connect button — use first available connector
  const connector = connectors[0];

  return (
    <Button
      variant="outline"
      onClick={() => connector && connect({ connector })}
    >
      Connect Wallet
    </Button>
  );
}
