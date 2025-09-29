// FILE: lib/gating.ts
import { createPublicClient, http } from 'viem';
import type { Address } from 'viem';
import { chainFromKey } from './chains';


const ERC1155_ABI = [
{ type: 'function', name: 'balanceOf', stateMutability: 'view', inputs: [ { name: 'account', type: 'address' }, { name: 'id', type: 'uint256' } ], outputs: [ { name: '', type: 'uint256' } ] }
] as const;


export async function holds1155(opts: { chain: 'zora'|'base'|'apechain'|'abstract'; contract: Address; tokenId: bigint; account?: Address }) {
if (!opts.account) return false;
const client = createPublicClient({ chain: chainFromKey(opts.chain), transport: http() });
try {
const bal = await client.readContract({ address: opts.contract, abi: ERC1155_ABI as any, functionName: 'balanceOf', args: [opts.account, opts.tokenId] }) as bigint;
return bal > 0n;
} catch { return false; }
}