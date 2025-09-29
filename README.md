# README.md


## TL;DR
A minimal, compilable Next.js 14 app (App Router + Tailwind + Wagmi/RainbowKit) for a community-driven skateboard trick library. Skaters submit trick videos (by URL), annotate metadata, publish tutorials, optionally create a Zora 1155 premint for monetization, and share via Farcaster Frames and social links. Prime Mates token-gated lessons are supported via a configurable ERC-721 contract.


---


## Pseudocode / Plan (detailed list)


1. **Project Goals**
1. Build a trick library where users: upload/share video links, label the trick, add lesson steps, and tag stance/difficulty.
2. Enable creators to monetize via Zora (1155 premint / mint) and social sharing (Farcaster Frame + X share).
3. Involve Prime Mates community via token-gated content and curation.
4. Future: optional ML auto-tagging using Skateboard-AI microservice.


2. **Core Entities**
1. Trick { id, title, stance, difficulty, tags[], videoUrl, coverImage?, lesson[], authorAddress?, createdAt }
2. Monetization { zoraContract?, zoraTokenId?, premintId?, chainId }
3. Social { farcasterFrameUrl, shareUrls{ warpcast, x } }


3. **High-Level Architecture**
1. Next.js 14 (App Router) + Tailwind UI.
2. Wagmi + RainbowKit for wallet connect on Zora/Base.
3. Lightweight storage adapter: file-backed JSON (Node fs) with in-memory fallback.
4. API routes:
- `POST /api/tricks` create trick; returns trick + derived social links.
- `GET /api/tricks` list tricks.
- `POST /api/zora/premint` build premint with `@zoralabs/protocol-sdk` (requires env keys); returns deep-link for mint.
- `POST /api/ml/classify` proxy to optional Skateboard-AI inference URL (env) to suggest trick labels.
5. Farcaster Frames endpoint: `GET /frames/trick/[id]` returns HTML with `fc:frame*` meta tags + image.
6. Token gating: Prime Mates ERC-721 balance check using viem readContract. Gated sections render when balance > 0.


4. **User Flows**
1. Creator connects wallet → Upload form (video URL + metadata) → Submit → Optional "Create Premint" → Share.
2. Learner browses feed → Filters (stance/difficulty/tags) → Watch → If holder, unlock “Pro walkthrough”.
3. Community curation: upvote/save/share (stored locally for MVP; pluggable to onchain attestations later).


5. **Web3 Details (Zora)**
1. Preferred: 1155 premint on Zora or Base using `@zoralabs/protocol-sdk` `createPremint()` style helper.
2. Store premint id + chain; surface "Mint" button (collector mints paying gas). Optional protocol rewards/referrals.


6. **Security & DX**
1. No private keys on client. Server route uses `ZORA_CREATOR_PRIVATE_KEY` only if present.
2. CORS limited to same origin. Input validation with zod.


7. **Extensibility**
1. Replace file storage with Postgres/Supabase by implementing `StorageAdapter`.
2. Replace ML proxy with real inference (e.g., FastAPI service around Skateboard-AI) when available.
3. Replace share links with true Farcaster compose API (Neynar) when key provided.


8. **Edge Cases**
1. Invalid video URLs → validation error.
2. Premint unsupported (no env) → graceful notice; app still compiles.
3. Frames unfurl on Warpcast only if accessible via HTTPS → display warning in UI.