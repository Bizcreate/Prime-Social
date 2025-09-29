import { createPublicClient, getAddress, http } from 'viem';
import { base, zora } from 'viem/chains';


const erc721Abi = [
{ "constant": true, "inputs": [{"name":"owner","type":"address"}], "name":"balanceOf", "outputs": [{"name":"","type":"uint256"}], "type":"function" }
] as const;


export async function hasPrimeMatesToken(wallet?: string) {
const addr = process.env.PRIMEMATES_CONTRACT_ADDRESS;
if (!addr || !wallet) return false;
const chain = process.env.NEXT_PUBLIC_CHAIN === 'base' ? base : zora;
const client = createPublicClient({ chain, transport: http() });
try {
const bal = await client.readContract({ address: addr as `0x${string}`, abi: erc721Abi, functionName: 'balanceOf', args: [getAddress(wallet)] });
return BigInt(bal as unknown as string) > 0n;
} catch { return false; }
}
