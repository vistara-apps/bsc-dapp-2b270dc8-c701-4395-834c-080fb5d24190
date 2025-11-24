'use client';

import { useWallet, useConnection } from '@solana/wallet-adapter-react';
import { LAMPORTS_PER_SOL } from '@solana/web3.js';
import { useState, useEffect } from 'react';

export function useSolanaWallet() {
  const { connection } = useConnection();
  const { publicKey, connected, connecting, disconnect, select, wallets, wallet } = useWallet();
  const [balance, setBalance] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (publicKey && connected) {
      fetchBalance();
    } else {
      setBalance(null);
    }
  }, [publicKey, connected]);

  const fetchBalance = async () => {
    if (!publicKey) return;
    
    setIsLoading(true);
    try {
      const balance = await connection.getBalance(publicKey);
      setBalance(balance / LAMPORTS_PER_SOL);
    } catch (error) {
      console.error('Error fetching balance:', error);
      setBalance(null);
    } finally {
      setIsLoading(false);
    }
  };

  const getShortAddress = () => {
    if (!publicKey) return '';
    const address = publicKey.toString();
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  };

  return {
    publicKey,
    connected,
    connecting,
    disconnect,
    select,
    wallets,
    wallet,
    balance,
    isLoading,
    fetchBalance,
    getShortAddress,
    address: publicKey?.toString(),
  };
}
