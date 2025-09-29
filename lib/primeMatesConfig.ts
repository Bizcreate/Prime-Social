// FILE: lib/primeMatesConfig.ts
import { getAddress, isAddress } from 'viem';
const FALLBACK = '0xc44c35139a47b8c183b4f8714f0626bb3c1c85a3' as const;
export function defaultReferrer(): `0x${string}` {
const env = process.env.NEXT_PUBLIC_REFERRER as `0x${string}` | undefined;
const addr = env && isAddress(env) ? getAddress(env) : getAddress(FALLBACK);
return addr;
}

