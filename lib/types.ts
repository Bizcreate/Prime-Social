// FILE: lib/types.ts (augmented with monetization)
export type Trick = {
    id: string;
    title: string;
    stance: 'regular'|'goofy'|'switch'|'nollie'|'fakie';
    difficulty: 'beginner'|'intermediate'|'advanced'|'pro';
    tags: string[];
    videoUrl: string;
    coverImage?: string;
    lesson: { step: number; text: string }[];
    authorAddress?: string;
    createdAt: string;
    monetization?: { chainKey: 'zora'|'base'|'apechain'|'abstract'; contract: `0x${string}`; tokenId: string };
    };