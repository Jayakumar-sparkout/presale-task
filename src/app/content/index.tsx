'use client'
import { wagmiAdapter,projectId } from "../config";
 import { mainnet,bscTestnet} from "@reown/appkit/networks";
import { WagmiProvider,cookieToInitialState, type Config } from "wagmi";
import React,{type ReactNode} from "react";
import { QueryClientProvider,QueryClient } from "@tanstack/react-query";
import { createAppKit, CreateAppKit } from "@reown/appkit";

if(!projectId){
    throw new Error('plz Create the projectID first!')
}

const queryClient = new QueryClient();


const metaData = {
    name:"reown-appkit",
    description:"Appkit example",
    url:"https://jaykumar.com",
    icons:["https://avatars.githubsercontent.com/6u/3778488"]

}

const modal = createAppKit({
    adapters:[wagmiAdapter],
    projectId,
      networks:[mainnet,bscTestnet],
    defaultNetwork: bscTestnet,
    features: {
      socials: false,
      email: false
    },
    themeMode:'light'
    
})

function ContextProvider({ children, cookies }: { children: ReactNode; cookies: string | null }) {
  const initialState = cookieToInitialState(wagmiAdapter.wagmiConfig as Config, cookies)

  return (
    <WagmiProvider config={wagmiAdapter.wagmiConfig as Config} initialState={initialState}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </WagmiProvider>
  )
}


export default ContextProvider

