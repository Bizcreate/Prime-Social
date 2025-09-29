// components/providers.tsx (REPLACE)
'use client';
import '@rainbow-me/rainbowkit/styles.css';
import { RainbowKitProvider, getDefaultConfig } from '@rainbow-me/rainbowkit';
import { WagmiProvider } from 'wagmi';
import { zora, base } from 'viem/chains';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';


const config = getDefaultConfig({
appName: 'Prime Social',
projectId: 'prime-social-dev', // WalletConnect ID not required for dev
chains: [zora, base],
});
const queryClient = new QueryClient();


export function Providers({ children }: { children: React.ReactNode }){
return (
<WagmiProvider config={config}>
<QueryClientProvider client={queryClient}>
<RainbowKitProvider>{children}</RainbowKitProvider>
</QueryClientProvider>
</WagmiProvider>
);
}
