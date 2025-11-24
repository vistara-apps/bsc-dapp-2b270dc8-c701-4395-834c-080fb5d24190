import { Connection, PublicKey, LAMPORTS_PER_SOL, ParsedAccountData } from '@solana/web3.js';
import { TOKEN_PROGRAM_ID } from '@solana/spl-token';

// Solana RPC connection configuration
export const SOLANA_RPC_ENDPOINT = process.env.NEXT_PUBLIC_SOLANA_RPC_ENDPOINT || 'https://api.mainnet-beta.solana.com';
export const connection = new Connection(SOLANA_RPC_ENDPOINT, 'confirmed');

/**
 * Get SOL balance for a wallet address
 */
export async function getSolBalance(walletAddress: string): Promise<number> {
  try {
    const publicKey = new PublicKey(walletAddress);
    const balance = await connection.getBalance(publicKey);
    return balance / LAMPORTS_PER_SOL;
  } catch (error) {
    console.error('Error fetching SOL balance:', error);
    return 0;
  }
}

/**
 * Get token accounts for a wallet
 */
export async function getTokenAccounts(walletAddress: string) {
  try {
    const publicKey = new PublicKey(walletAddress);
    const tokenAccounts = await connection.getParsedTokenAccountsByOwner(publicKey, {
      programId: TOKEN_PROGRAM_ID,
    });

    return tokenAccounts.value.map((accountInfo) => {
      const accountData = accountInfo.account.data as ParsedAccountData;
      const parsedInfo = accountData.parsed.info;
      return {
        mint: parsedInfo.mint,
        owner: parsedInfo.owner,
        tokenAmount: parsedInfo.tokenAmount,
      };
    });
  } catch (error) {
    console.error('Error fetching token accounts:', error);
    return [];
  }
}

/**
 * Get token metadata
 */
export async function getTokenMetadata(mintAddress: string) {
  try {
    // In production, this would fetch from Metaplex or another metadata service
    const publicKey = new PublicKey(mintAddress);
    const accountInfo = await connection.getParsedAccountInfo(publicKey);
    
    return {
      mint: mintAddress,
      accountInfo,
    };
  } catch (error) {
    console.error('Error fetching token metadata:', error);
    return null;
  }
}

/**
 * Monitor new token launches
 */
export async function monitorNewTokens(callback: (token: any) => void) {
  // Subscribe to token program accounts
  const subscriptionId = connection.onProgramAccountChange(
    TOKEN_PROGRAM_ID,
    (accountInfo) => {
      // Process new token account
      callback(accountInfo);
    },
    'confirmed'
  );

  return subscriptionId;
}

/**
 * Get token price from Jupiter
 */
export async function getTokenPrice(mintAddress: string): Promise<number | null> {
  try {
    const response = await fetch(`https://price.jup.ag/v4/price?ids=${mintAddress}`);
    const data = await response.json();
    return data.data[mintAddress]?.price || null;
  } catch (error) {
    console.error('Error fetching token price:', error);
    return null;
  }
}

/**
 * Analyze token security (basic checks)
 */
export async function analyzeTokenSecurity(mintAddress: string) {
  try {
    const publicKey = new PublicKey(mintAddress);
    const accountInfo = await connection.getParsedAccountInfo(publicKey);
    
    // Basic security checks
    const checks = {
      isInitialized: accountInfo.value !== null,
      isMintable: false, // Would check mint authority
      isFrozen: false, // Would check freeze authority
      hasMetadata: false, // Would check for Metaplex metadata
      liquidityScore: 0, // Would check DEX liquidity
    };

    // Calculate overall security score
    const score = Object.values(checks).filter(Boolean).length * 20;

    return {
      address: mintAddress,
      checks,
      score,
      timestamp: new Date(),
    };
  } catch (error) {
    console.error('Error analyzing token security:', error);
    return null;
  }
}

/**
 * Execute a token swap via Jupiter
 */
export async function executeSwap(params: {
  inputMint: string;
  outputMint: string;
  amount: number;
  slippageBps: number;
}) {
  try {
    // In production, this would use Jupiter API
    const { inputMint, outputMint, amount, slippageBps } = params;
    
    // Get quote
    const quoteResponse = await fetch(
      `https://quote-api.jup.ag/v6/quote?inputMint=${inputMint}&outputMint=${outputMint}&amount=${amount}&slippageBps=${slippageBps}`
    );
    const quoteData = await quoteResponse.json();
    
    return quoteData;
  } catch (error) {
    console.error('Error executing swap:', error);
    throw error;
  }
}

/**
 * Monitor wallet for transactions
 */
export async function monitorWallet(walletAddress: string, callback: (signature: string) => void) {
  const publicKey = new PublicKey(walletAddress);
  
  const subscriptionId = connection.onAccountChange(
    publicKey,
    (accountInfo, context) => {
      // Transaction detected
      callback(context.slot.toString());
    },
    'confirmed'
  );

  return subscriptionId;
}
