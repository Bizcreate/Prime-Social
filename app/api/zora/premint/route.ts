// FILE: app/api/zora/premint/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { defaultReferrer } from '@/lib/primeMatesConfig';


const Body = z.object({
name: z.string().min(1),
description: z.string().default(''),
image: z.string().url().optional(),
animationUrl: z.string().url().optional(),
maxSupply: z.number().int().positive().optional(),
priceEth: z.string().optional(),
chain: z.enum(['zora','base','apechain','abstract']).default('zora'),
referrer: z.string().regex(/^0x[0-9a-fA-F]{40}$/).optional(),
});


export async function POST(req: NextRequest){
let body: any; try { body = Body.parse(await req.json()); } catch(e:any){ return NextResponse.json({error:e?.message||'Invalid'}, {status:400}); }
const chainId = body.chain==='zora'?7777777: body.chain==='base'?8453: body.chain==='apechain'?33139: Number(process.env.NEXT_PUBLIC_ABSTRACT_CHAIN_ID||11124);
const referral = body.referrer || defaultReferrer();


if (body.chain==='zora' && process.env.ZORA_CREATOR_PRIVATE_KEY) {
try {
const { CreatorClient } = await import('@zoralabs/protocol-sdk');
// @ts-ignore minimal example; configure as per SDK docs
const creator = new CreatorClient({ chainId, account: process.env.ZORA_CREATOR_ACCOUNT, privateKey: process.env.ZORA_CREATOR_PRIVATE_KEY });
// @ts-ignore minimal; real fields depend on SDK version
const res = await creator.create1155Premint({ name: body.name, description: body.description, image: body.image, animationUrl: body.animationUrl, maxSupply: body.maxSupply, price: body.priceEth, referral });
const deep = new URL(`https://zora.co/collect/${chainId}/${res.premintId}`);
if (referral) deep.searchParams.set('referrer', referral);
return NextResponse.json({ premintId: res.premintId, chainId, deepLink: deep.toString() });
} catch(e:any){ /* fall through to mock */ }
}
const premintId = `premint-${Date.now()}`;
const u = new URL(`https://zora.co/collect/${chainId}/${premintId}`);
if (referral) u.searchParams.set('referrer', referral);
return NextResponse.json({ premintId, chainId, deepLink: u.toString(), mocked:true });
}