// FILE: app/health/page.tsx
import { storageKind } from '@/lib/storage';
import { base, zora } from 'viem/chains';
import { createPublicClient, http } from 'viem';


export default async function HealthPage() {
const chain = process.env.NEXT_PUBLIC_CHAIN === 'base' ? base : zora;
// ping the RPC for a block number
let rpcOk = true; let block = 0n;
try {
const client = createPublicClient({ chain, transport: http() });
block = await client.getBlockNumber();
} catch { rpcOk = false; }


const env = {
NEXT_PUBLIC_CHAIN: process.env.NEXT_PUBLIC_CHAIN,
NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL,
PRIMEMATES_CONTRACT_ADDRESS: process.env.PRIMEMATES_CONTRACT_ADDRESS ? 'set' : 'unset',
ML_INFERENCE_URL: process.env.ML_INFERENCE_URL ? 'set' : 'unset',
};


return (
<div className="mx-auto max-w-3xl space-y-4 p-4">
<h1 className="text-2xl font-bold">Health</h1>
<div className="rounded-xl border border-neutral-800 p-4">
<h2 className="font-semibold">Environment</h2>
<pre className="mt-2 overflow-x-auto rounded-lg bg-neutral-900 p-3 text-sm">{JSON.stringify(env, null, 2)}</pre>
</div>
<div className="rounded-xl border border-neutral-800 p-4">
<h2 className="font-semibold">Storage</h2>
<p className="opacity-80">{storageKind()}</p>
</div>
<div className="rounded-xl border border-neutral-800 p-4">
<h2 className="font-semibold">RPC</h2>
<p className="opacity-80">Chain: {chain.name} · RPC OK: {rpcOk ? 'yes' : 'no'} · Block: {block.toString()}</p>
</div>
</div>
);
}
