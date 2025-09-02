// import { WagmiAdapter } from "@reown/appkit-adapter-wagmi";
// import { mainnet,arbitrum, holesky } from "@reown/appkit/networks";
// import { cookieStorage,createStorage } from "wagmi";

// export const projectId = '4c03855bbad4db31915e30f7f744cce8'

// if(!projectId){
//     throw new Error('projectID s not defined')
// }
// export const networks = [mainnet,arbitrum,holesky]
// export const wagmiAdapter =  new WagmiAdapter({
//     storage:createStorage({
//         storage:cookieStorage
//     }),
//     ssr:true,
//     projectId,
//     networks
// })

// export const config = wagmiAdapter.wagmiConfig
//


import {mainnet, bscTestnet} from '@reown/appkit/networks';
import {WagmiAdapter} from '@reown/appkit-adapter-wagmi';
import { createStorage,cookieStorage } from 'wagmi';
export const projectId = '4c03855bbad4db31915e30f7f744cce8';

if(!projectId){
 throw new Error('plz create the projectId first')
}

 export const networks=[mainnet,bscTestnet]
export const wagmiAdapter = new WagmiAdapter({
    storage: createStorage({
        storage:cookieStorage
    }),
    ssr:true,
    projectId,
    networks
})

export const  config = wagmiAdapter.wagmiConfig;