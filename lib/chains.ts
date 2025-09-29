// FILE: lib/chains.ts
import { defineChain } from 'viem';
import { base, zora } from 'viem/chains';


export const apechain = defineChain({
id: 33139,
name: 'ApeChain',
nativeCurrency: { name: 'ApeCoin', symbol: 'APE', decimals: 18 },
rpcUrls: { default: { http: [process.env.NEXT_PUBLIC_APECHAIN_RPC || 'https://rpc.apechain.com'] } },
blockExplorers: { default: { name: 'ApeScan', url: process.env.NEXT_PUBLIC_APECHAIN_EXPLORER || 'https://apescan.io' } },
});


export const abstract = defineChain({
id: Number(process.env.NEXT_PUBLIC_ABSTRACT_CHAIN_ID || 0) || 11124,
name: process.env.NEXT_PUBLIC_ABSTRACT_NAME || 'Abstract',
nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
rpcUrls: { default: { http: [process.env.NEXT_PUBLIC_ABSTRACT_RPC || 'https://rpc.abstract.xyz'] } },
blockExplorers: { default: { name: 'Explorer', url: process.env.NEXT_PUBLIC_ABSTRACT_EXPLORER || 'https://explorer.abstract.xyz' } },
});


export type ChainKey = 'zora' | 'base' | 'apechain' | 'abstract';
export const chainMap: Record<ChainKey, any> = { zora, base, apechain, abstract };
export function chainFromKey(key: ChainKey) { return chainMap[key]; }
export const supportedChains = [zora, base, apechain, abstract];

