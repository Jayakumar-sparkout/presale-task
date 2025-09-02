'use client'

import React, { useEffect } from 'react'
import CountdownTimer from './count/count'
import Blockchain from './block/blockchain'
import Footer from './footer/footer'
import { contractAbi,contractAddress } from './abi/abi'
import { Toaster } from 'react-hot-toast'
import Map from './roadmap/map'
import { useAccount, useReadContract , useBalance,useWalletClient } from 'wagmi'
import '@fortawesome/fontawesome-free/css/all.min.css';
import './globals.css'
import { signMessage } from 'wagmi/actions'


const Page = () => {
  const { address, isConnected ,chain} = useAccount()

  const {data:walletMessage} = useWalletClient()
const handleSign = async()=>{
  if(!walletMessage){
    return
  }
  try{
   const signMessage = await walletMessage.signMessage({
    account: walletMessage.account,
    message:'hello jayakumar',
   
   })
  }catch(error:any){
     console.log(error.message)
  }
   console.log(signMessage)
}

handleSign()

  console.log('chain',chain)

  console.log('contractAddress'+contractAddress)

   const {data:tokenBalance,isFetched} = useReadContract({
    abi:contractAbi,
    address:"0xF10812C79E074d7D81C8848ab3F5E4E26484e377",
    functionName:'balanceOf',
    args:[address!]
  })



   const {data: nativeToken} = useBalance({
     address:address,
     unit: 'ether'
  })  




// const {data:tokenName,isLoading} = useReadContract({
//   address:"0xF10812C79E074d7D81C8848ab3F5E4E26484e377",
//   abi:contractAbi,
//   functionName:'name'
// })


// console.log('tokenName',tokenName)

// const {data: symbol,isEnabled} =useReadContract({
//   address:"0xF10812C79E074d7D81C8848ab3F5E4E26484e377",
//   abi:contractAbi,
//   functionName:'symbol'
// })


const tokenAddress = "0x17c8504dddC6575D3E6966e07440270b98eAfc63";

const vestedTokenAddress ='0xCA143B62D7ec55180c962Dc6664C350ff095F36B'

// 0x17c8504dddC6575D3E6966e07440270b98eAfc63

  const { data: tokenName } = useReadContract({
    address: tokenAddress,
    abi: contractAbi,
    functionName: 'name',
  });

  const { data: tokenSymbol } = useReadContract({
    address: tokenAddress,
    abi: contractAbi,
    functionName: 'symbol',
  });


 const {data:tokenAvg} = useBalance({
    address: contractAddress,
  })

  console.log('avgToken',tokenAvg)

 console.log('symbol',tokenSymbol)
 console.log('tokenName',tokenName)

 const { data:vestedToken} = useReadContract({
     address: vestedTokenAddress,
     abi:contractAbi,
     functionName:'getGrantAmount',
     args:[address],
 })

 console.log('vestedAmount',vestedToken)
 
  return (
    <div className="min-h-screen bg-black text-white">
      <div className='flex item-center justify-between'>
        <img src="/logo-white.png" alt="Logo" className='h-12 mt-5 ml-20 ' />
        {isConnected ===true && (
          <>
        <p className='mt-5'>{address?.codePointAt}</p>
        </>
      )}
        <w3m-button className='m-6 mr-20 '/>
      </div>

      <div>
      <div>
       <h1 className="text-center text-5xl font-bold tracking-wide pt-8 pt-7">Presale Ends In</h1>
         
       <CountdownTimer/>
       <Blockchain 
       address={address}
       tokenBalance={tokenBalance} 
       isConnected={isConnected} 
       contractAddress={contractAddress}
       isFetched={isFetched}
       tokenSymbol={tokenSymbol}
       tokenAddress= {tokenAddress}
       tokenName={tokenName}
       vestedToken={vestedToken}
       />
      <Toaster position="top-right" 
       toastOptions={{
       error: {
      style: {
        background: '#ef4444', 
        color: '#ffffff',
        cursor: 'pointer'
      },
      iconTheme: {
        primary: '#ffffff', 
        secondary: '#ef4444',  
      },
     
    },
      }} />

     <Map/>
     

    <Footer />
       </div>
      </div>
 
    </div>
  )
}

export default Page











