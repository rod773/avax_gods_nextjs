import { ADDRESS, ABI } from '@/contract';

export const FUJI_CHAIN_ID = 43113;
export const MIN_BALANCE_AVAX = 0.2;

declare global {
  interface Window {
    ethereum?: {
      request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
      on?: (event: string, handler: (...args: unknown[]) => void) => void;
      removeListener?: (event: string, handler: (...args: unknown[]) => void) => void;
      chainId?: string | number;
      providers?: unknown[];
      isMetaMask?: boolean;
      isCore?: boolean;
      isCoinbaseWallet?: boolean;
      isRabby?: boolean;
      isBraveWallet?: boolean;
      isTrust?: boolean;
    };
  }
}

function isEthereum() {
  return typeof window !== 'undefined' && !!window.ethereum;
}

export function getChainID() {
  if (!isEthereum()) return 0;
  const ethereum = window.ethereum!;
  const chainId = ethereum.chainId;
  if (typeof chainId === 'string' && chainId.startsWith('0x')) {
    return parseInt(chainId, 16);
  }
  return Number(chainId || 0);
}

async function handleConnection(accounts: unknown[]) {
  if (!Array.isArray(accounts) || accounts.length === 0) {
    const ethereum = window.ethereum!;
    const fetchedAccounts = await ethereum.request({
      method: 'eth_requestAccounts',
    });
    return Array.isArray(fetchedAccounts) ? (fetchedAccounts as string[]) : [];
  }
  return accounts as string[];
}

export async function requestAccount() {
  let currentAccount = '0x0';
  if (isEthereum() && getChainID() !== 0) {
    try {
      const ethereum = window.ethereum!;
      const accounts = await ethereum.request({
        method: 'eth_accounts',
      });
      const connected = await handleConnection(accounts as unknown[]);
      currentAccount = connected[0] || '0x0';
    } catch {
      return '0x0';
    }
  }
  return currentAccount;
}

export async function requestBalance(currentAccount: string) {
  let currentBalance = 0;
  if (isEthereum()) {
    try {
      const ethereum = window.ethereum!;
      const hexBalance = await ethereum.request({
        method: 'eth_getBalance',
        params: [currentAccount, 'latest'],
      });
      currentBalance = parseInt(String(hexBalance), 16) / 1e18;
      return { currentBalance, err: false };
    } catch {
      return { currentBalance, err: true };
    }
  }
  return { currentBalance, err: true };
}

export interface GetParamsResponse {
  isError: boolean;
  message: string;
  step: number;
  balance: number;
  account: string;
}

export async function GetParams(): Promise<GetParamsResponse> {
  const response: GetParamsResponse = {
    isError: false,
    message: '',
    step: -1,
    balance: 0,
    account: '0x0',
  };

  if (!isEthereum()) {
    response.step = 0;
    return response;
  }

  const currentAccount = await requestAccount();
  if (currentAccount === '0x0') {
    response.step = 1;
    return response;
  }

  response.account = currentAccount;

  if (getChainID() !== FUJI_CHAIN_ID) {
    response.step = 2;
    return response;
  }

  const { currentBalance, err } = await requestBalance(currentAccount);
  if (err) {
    response.isError = true;
    response.message = 'Error fetching balance!';
    return response;
  }
  response.balance = currentBalance;

  if (currentBalance < MIN_BALANCE_AVAX) {
    response.step = 3;
    return response;
  }

  return response;
}

export async function SwitchNetwork() {
  const ethereum = window.ethereum;
  if (!ethereum) return;
  await ethereum
    .request({
      method: 'wallet_addEthereumChain',
      params: [
        {
          chainId: '0xA869',
          chainName: 'Fuji C-Chain',
          nativeCurrency: {
            name: 'AVAX',
            symbol: 'AVAX',
            decimals: 18,
          },
          rpcUrls: ['https://api.avax-test.network/ext/bc/C/rpc'],
          blockExplorerUrls: ['https://testnet.snowtrace.io'],
        },
      ],
    })
    .catch((error: unknown) => {
      console.log(error);
    });
}

export type ContractAbi = typeof ABI;

export { ADDRESS, ABI };
