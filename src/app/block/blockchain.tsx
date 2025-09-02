// 'use clinit'
// import React, { useState } from "react";
// import toast, { Toaster } from "react-hot-toast";
// import '../globals.css'
// interface BlockProps {
//   address: string;
//   isConnected: boolean;
// }
// export default function Blockchain({address,isConnected}: BlockProps) {
//     const [usdt,setUsdt] = useState<number|null>(null)
//    const [bxt,setBxt] = useState<number|null>(null)
//    const defaultValue = 500;
//    const walletNative = 0;
  

//   const handleConnect = async()=>{
//     if(!isConnected || (usdt===null|| bxt===null)){
//       toast.error('Connect your Wallet')
//     }
//   }

  
//   return (
//     <div className="min-h-screen flex flex-start-right items-center justify-center bg-black ">
      
//       <div className="border-2  border-purple-500  rounded-xl p-10 pt-20 pb-35" >
//         <h1 className="text-white text-4xl font-bold mb-8  leading-tight">
//           BlockchainX <br /> Crowdsale
//         </h1>

//         <div className="bg-white rounded-lg p-5 mb-4 flex items-center justify-between shadow-md p-10 w-120">
//           <input
//             type="number"
//             placeholder="USDT"
//             defaultValue='null'
//             className="w-full text-2xl font-semibold outline-none bg-transparent text-black no-spinner"
//              value={usdt}
//             onChange={(e) => {
//                     const newUsdt = Number(e.target.value);
//                     setUsdt(newUsdt);

//                     if (newUsdt > 0) {
//                     let value = 0;
//                     for (let i = 1; i <= newUsdt; i++) {
//                         value = i * defaultValue;
//                     }
//                     setBxt(value);
//                     }else{
//                       setBxt(0)
//                     }
//                 }}
//             required
//           />
//           <div className="flex flex-col items-end">
//             <div className="flex items-center bg-emerald-400 px-4 pr-17 py-1 rounded-md text-white font-medium">
//               <img
//                 src="/usdt.svg"
//                 alt="USDT"
//                 className="w-10 h-10  cursor-pointer mr-2"
//               />
//               USDT
//             </div>
//             <span className="text-xs text-gray-500 cursor-pointer mt-1">Balance :{walletNative}</span>
//           </div>
//         </div>

 
//         <div className="bg-white rounded-lg p-10 mb-6 h-30 shadow-md">
//           <input
//             type="number"
//             placeholder="BXT"
//             className="w-full text-2xl font-semibold text-black outline-none  no-spinner bg-transparent"
//             value={bxt}
//             onChange={(e)=>{
//                 const newBxt = Number(e.target.value)
//                        setBxt(newBxt)
//                     if (newBxt > 0) {
//                     let value = 0;
//                     for (let i = 1; i <= newBxt; i++) {
//                         value = i / defaultValue;
//                     }
//                     setUsdt(value);
//                     }else{
//                       setUsdt(0)
//                     }
//              }}
//             required
//             />
//         </div>
//          {isConnected === true && (
//         <button 
//         disabled={walletNative === 0 || usdt===null || bxt===null}
//         className=" w-full bg-white text-black font-semibold py-3 rounded-lg shadow hover:bg-gray-100 transition cursor-pointer hover:bg-purple-600 mt-5 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-100 disabled:hover:bg-purple-600 cursor-pointer" >
//           Switch Network
//         </button>
//          )}
//          {isConnected === false && (
//         <button
//             disabled={usdt === null || bxt === null || bxt===0 || usdt===null}
//           onClick={handleConnect}
//             className=" w-full bg-white text-black font-semibold py-3 rounded-lg shadow hover:bg-gray-100 transition cursor-pointer hover:bg-purple-600 mt-5 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-100 disabled:hover:bg-purple-600 cursor-pointer" >
//             Buy Now
//         </button>
//          )}

       

        
//       </div>
//     </div>
//   );
// }










  



'use clinit'
import React, { useState,useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import '../globals.css'
import { contractAddress,contractAbi } from "../abi/abi";
import { config } from "../config";
import { vestedAbi,vestedAddress } from "../abi/vested";
import {  formatUnits , parseUnits} from 'viem'
import { bscTestnet } from 'wagmi/chains'
 import { useBalance, useReadContract, useWriteContract,useReadContracts , useWaitForTransactionReceipt } from "wagmi";
 import { writeContract } from "@wagmi/core";



interface BlockProps {
  address: string;
  isConnected: boolean;
  tokenBalance: uint256;
   contractAddress:string;
   tokenSymbol:string;
   tokenAddress:string
    tokenName:string;
   isFetched:boolean;
   vestedToken:uint256;
  
}
import { Loader2Icon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { waitForTransactionReceipt } from "viem/actions";


export default function Blockchain({address,isConnected,tokenBalance,isFetched,tokenSymbol,tokenAddress,tokenName,vestedToken}: BlockProps) {
    const [usdt,setUsdt] = useState<number|null>()
   const [bxt,setBxt] = useState<number|null>()
   const tokenmain:Number =[];
   const [connect,setConnect] = useState<boolean>()
   const [claimShow,setClaimShow] = useState<boolean>()
   const [hash,setHash] = useState<`0x${string}` | undefined>(undefined)
   const [loading,setLoading] =useState<boolean>()

   const defaultValue = 500;
   const walletNative = 0;
  const vested = 0;



  

  const {writeContract,isError} = useWriteContract()

  const [contri,setContri] = useState<boolean>(true)

// const handleApprove = async()=>{

//   if(!tokenBalance){
//     toast.error('No USDT balance')
//     throw new Error('no usdt balance')
//   }

//   setLoading(false)
//   console.log('this is writecontract')
//   try{
    
//   const txHash = await writeContract({
//     abi: contractAbi,
//     functionName:'approve',
//      address:'0xF10812C79E074d7D81C8848ab3F5E4E26484e377',
//     args:[
//       '0xc1CF0d627a4132bcD589307B3A7bA1249a10B580', //  crowsale contract address
//        parseUnits(usdt?.toString()||'0', 6)
//     ]
//   }) 

//   console.log('transaction txhash',txHash)

//   const result = await useWaitForTransactionReceipt({hash:txHash})

//   if(result.status ==='success'){
//     toast.success('transaction success!')
//     console.log('approve transaction completed!')
//     await transferForm()
//   }else{
//     toast.error('Error ')
//   }
//   setLoading(true)
// }catch(error:any){
//   console.log(error.message)
//   setLoading(true)
// }

//  }


const {data:receipt,status} = useWaitForTransactionReceipt({
  hash,

})

const handleApprove = async () => {
  if(tokenBalance<usdt){
    toast.error('Your balance insifficient')
  }
  try {
    setLoading(true)


      writeContract({
      address: '0xF10812C79E074d7D81C8848ab3F5E4E26484e377', 
      abi: contractAbi,
      functionName: 'approve',
      args: [
        contractAddress, 
        parseUnits(usdt?.toString() ||  '0',6)
      ],
    },{
      onSuccess:(txHash)=>{
         setHash(txHash)
         toast.success('Approve is completed!')
         transferForm()
      },
      onError: (error:any)=>{
        if(error?.message?.includes('User denied transaction') || error?.code === 4001){
          toast.error('user rejected the Approve')
        }
      }


    },
  
    )

    

  } catch (err: any) {
    console.error( err.message)
    // toast.error(err.message)
  } finally {
    setLoading(false)
    // await transferForm()
  }
}





 const transferForm= async()=>{
  try{
   writeContract({
    abi:contractAbi,
    address:contractAddress,
    functionName:'buyToken',
    args:[address,parseUnits(usdt?.toString() ||  '0',6)]
  },{
     onSuccess:(txHash)=>{
      
      setHash(txHash)
      console.log(hash)
      toast.success('The Crowdsale completed')
     },
      onError: (error:any) => {

        if (error?.message?.includes('User denied transaction') || error?.code === 4001) {
          toast.error(
          "User denied transaction",
          
   )}
  }
  })

  }catch(error:any){

       console.log('error',error.message)
  }
 }


  
// const handleApprove = async()=>{
//   console.log('transfer!')
//   writeContract({
//     abi:contractAbi,
//     address:contractAddress,
//     functionName:'buyTokens',
//     args:[
//        parseUnits(usdt.toString(), 6)
//     ]
//   })
// }


//contribute


// const handleApprove = async () => {
//   if (!tokenBalance) {
//     toast.error('No USDT balance');
//     throw new Error('No USDT balance');
//   }

//   try {
//     setLoading(true);

//     console.log('Approving USDT...');

//     // Step 1: Approve tokens
//     const approveTx = await writeContract({
//       abi: contractAbi,
//       functionName: 'approve',
//       address: '0xF10812C79E074d7D81C8848ab3F5E4E26484e377', // USDT contract
//       args: [
//         '0xc1CF0d627a4132bcD589307B3A7bA1249a10B580', // crowdsale contract
//         parseUnits(usdt.toString(), 6), // amount
//       ],
//     });

//     // wait for approval confirmation
//     // await useWaitForTransactionReceipt({ hash: approveTx.hash });
//     console.log('Approval confirmed ');

//     // Step 2: Call changeToken
//     console.log('Calling changeToken...');
//     const changeTx = await writeContract({
//       abi: contractAbi,
//       address: contractAddress,
//       functionName: 'changeToken',
//       args: [tokenAddress],
//     });

//     // await waitForTransactionReceipt({ hash: changeTx.hash });
//     console.log('changeToken confirmed');

//     toast.success('Token approval and change successful!');
//   } catch (error: any) {
//     console.error(error.message);
//     toast.error(error.message || 'Transaction failed');
//   } finally {
//     setLoading(false);
//   }
// };

useEffect (()=>{
  if(isConnected){
    setConnect(true)
  }
const contribute = async()=>{
  try{
    if(address){
       if(!vestedToken){
        setContri(true)
       }else{
        setContri(false)
      
       }
    }
  }catch(error:any){
    console.log(error.message)
  }
}

contribute()

})






const {data:contractBalance}  = useReadContract({
  abi:contractAbi,
  address:'0xF6D3FAcd79284E64eaB547BeE31Db9e2C1663eE7',
  functionName:'balanceOf',
})


console.log('contractBalance',contractBalance)
console.log('contractBalance',contractBalance)
  const handleConnect = async()=>{
    if(!isConnected || (usdt===null|| bxt===null)){
      toast.error('Connect your Wallet')
    }
  }

   const preventInvalidChars = async(e:any)=> {
    const invalidChars = ["e", "E", "+", "-"];
    if (invalidChars.includes(e.key)) {
      e.preventDefault();
      return false;
    }
    return true;
  }
  


const { data } = useReadContract({
  abi:contractAbi,
  address: contractAddress,
  functionName: "vestingMonths",
});

// vestedAddress


const {data:tokenGrant} = useReadContract({
   abi:vestedAbi,
   address:vestedAddress,
   functionName:'getTotalGrantClaimed',
   args:[address] //walletaddress
})

const totalClaim =  tokenGrant?.[1] // remainingClaim
const remDuration:string = tokenGrant?.[0]
  let remAmount = tokenGrant?.[1]  
console.log('remAmount',remAmount)

console.log('remduration',remDuration)


const claimed = async()=>{

  console.log('check!')
     writeContract({
        abi:contractAbi,
        address:'0xCA143B62D7ec55180c962Dc6664C350ff095F36B',
        functionName:'claimVestedTokens'
     })
  
}

console.log('vestingMonths',data)

const {data:rate} = useReadContract({
  abi:contractAbi,
  // address: '0x9c695ffa7839e8fcb991fcc65ed6d656e4e0d352',
  address:contractAddress,
  functionName:'rate'
})


const { data: nextClaim } = useReadContract({
  abi: vestedAbi,
  address: vestedAddress,
  functionName: "nextClaimDate",
  args: [address],
});


const targetTimestamp = Number(nextClaim); 
const targetDate = targetTimestamp * 1000; 

const nextClaimTime = Number(nextClaim)

const formatDateTime = (timestamp: number) => {
  const date = new Date(timestamp);

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); 
  const year = date.getFullYear();


  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  const claimDuration = ` ${hours}:${minutes}:${seconds}`  

  // console.log('hours',hours)
  // console.log('minutes',minutes)
  // console.log('seconds',seconds)

 

  return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;


 
};

const formattedDate = targetDate ? formatDateTime(targetDate) : null;


// remaining Amount




  // const claimDuration = `${hours}:${minutes}:${seconds}`

const nowCurrent = new Date()
const nowHour = nowCurrent.getHours()
const nowMin = nowCurrent.getMinutes()
const nowSec = nowCurrent.getSeconds() 

console.log('formattedDate',formattedDate)

// useEffect(()=>{
// const getCurrentTime = new Date();
// const currentTime = Math.floor(getCurrentTime.getTime()/1000)

// console.log('currentTime',currentTime)

// if(currentTime>=nextClaimTime )

// })





//getGrantStartTime

const {data:startTime} = useReadContract({
  abi: vestedAbi,
  address:vestedAddress,
   functionName:'getGrantStartTime',
   args:[address] 
})


//

console.log('startTime',startTime)

  // contract Holding Token
const {data:tokenCon} = useBalance({
  address:contractAddress,
  token:'0x17c8504dddC6575D3E6966e07440270b98eAfc63',
})

console.log('tokenCon',tokenCon?.value)

tokenmain.push(tokenCon?.value)

console.log('rate',rate)
  return (

<div className="min-h-screen bg-black grid grid-cols-1 md:grid-cols-2 gap-6  ml-30 mr-30">

 
  <div className="flex items-center justify-center">
    <div className="border-2 border-purple-500 rounded-xl p-6 pt-20 pb-35  w-full max-w-3xl pl-10 pr-10">
      <div className="text-white text-4xl font-bold mb-8 leading-tight">
        BlockchainX <h1>CrowdSale</h1>
      </div>

      <div className="bg-white rounded-lg p-5 mb-6 flex items-center justify-between shadow-md">
        <input
          type="number"
          placeholder="USDT"
          defaultValue="null"
          className="w-full text-2xl font-semibold outline-none bg-transparent text-black no-spinner text-start"
          value={usdt??' '}
           onKeyDown={(e)=>preventInvalidChars(e)}
          onChange={(e) => {
            const newUsdt = Number(e.target.value);
            setUsdt(newUsdt);

            if (newUsdt > 0) {
              let value = 0;
              for (let i = 1; i <= newUsdt; i++) {
                value = i * defaultValue;
              }
              setBxt(value);
            } else {
              setBxt(0);
            }
          }}
          required
        />
        <div className="flex flex-col items-end">
          <div className="flex items-center bg-emerald-400 px-4 py-1 rounded-md text-white font-medium p-7 ">
            {/* <img
              src="/usdt.svg"
              alt="USDT"
              className="w-15 h-12 p-7 pr-1 cursor-pointer mr-2"
            /> */}
            <img 
             src='/usdt.svg'
             alt="USDT"
            className="mr-4 h-13"
            />
           <p className="pr-10 pl-0 font-bold text-2xl">USDT</p> 
          </div>
           <span className="text-xs text-gray-500 cursor-pointer mt-1">
           Balance: {
            tokenBalance
              ? parseFloat(formatUnits(tokenBalance as bigint, 6)) 
              : '0 Token'
          }
          </span> 
        </div>
      </div>

    
      <div className="bg-white rounded-lg p-5 mb-6 shadow-md">
        <input
          type="number"
          placeholder="BXT"
             onKeyDown={(e)=>preventInvalidChars(e)}
          className="w-full text-2xl p-6 font-semibold text-black outline-none no-spinner bg-transparent "
          value={bxt}
          onChange={(e) => {
            const newBxt = Number(e.target.value);
            setBxt(newBxt);
            if (newBxt > 0) {
              let value = 0;
              for (let i = 1; i <= newBxt; i++) {
                value = i / defaultValue;
              }
              setUsdt(value);
            } else {
              setUsdt(0);
            }
          }}
          required
        />
      </div>
         
            {isConnected && (totalClaim !== vestedToken ||!vestedToken)   ? (
        <button
          // disabled={(tokenBalance === 0 || usdt === 0 || bxt === 0 || usdt===null || bxt === null || formattedDate!=null || tokenBalance < usdt)}

            disabled={tokenBalance < usdt}
          onClick={handleApprove}
          className="w-full bg-white cursor-pointer text-black font-semibold py-3 rounded-lg shadow transition mt-5 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-600"
         >
         
          Buy Now
        </button>
            ):(null)}
        
      
     
      
        {!isConnected ?(
        <button
          disabled={usdt === null || bxt === null || bxt === 0}
          onClick={handleConnect}
          className="w-full bg-white text-black font-semibold py-3 rounded-lg shadow transition mt-5 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-600 cursor-pointer"
        >
          Buy Now
        </button>
        ):(null)}




      { totalClaim === vestedToken && vestedToken ? (
        <>
              <h1 className="font-medium  text-center text-pink-500">You Already Participate the Crowdsale</h1>

        </>
      ):(null)}
    </div>
  </div>


  <div className="flex items-center justify-center">
    <div className="w-full max-w-4xl bg-[#121212] border-2 border-purple-600 rounded-xl p-6 shadow-lg ">
      <h1 className="text-2xl font-bold mb-6">Token Info</h1>

      <h3>Token Name</h3>
      {tokenName ? (
      <h4 className="text-lg font-medium mb-3">{tokenName} Token</h4>
      ):(
        <h4>-</h4>
      )}
      <hr />

      <h3 className="mt-3">Token Symbol</h3>
      <h4 className="text-1l font-medium mb-3">{tokenSymbol}</h4>
      <hr />

      <h3 className="mt-3">Token Contract Address</h3>
      <h4 className=" font-medium mb-3">{tokenAddress}</h4>
      <hr />

      <h3 className="mt-3">Sale Price</h3>
      <h4 className="text-ll font-medium mb-3">1 USDT = {rate} {tokenName}</h4>
      <hr />

      <h3 className="mt-3">Available for Presale</h3>
      <h4 className="text-ll font-medium mb-3">
          {
            tokenCon
              ? parseFloat(formatUnits(tokenCon.value as bigint ,18)) + 'BX'
              : '0 BX'
          } 
      </h4>
      <hr />

      <h1 className="text-2xl font-bold mt-10 mb-6">Wallet Info</h1>

      <h3 className="mt-3">Current Wallet</h3>
      {address ? (
        // <h4 className="text-1g font-medium mb-3">{address}</h4>

        <p className=" mb-3 text-1g">{address}</p>
      ) : (
        <h4>-</h4>
      )}
      <hr />

      <h3 className="mt-3">No Of Token Purchased</h3>
      <h4 className="text-1l font-medium mb-3">
         {
            vestedToken
              ? parseFloat(formatUnits(vestedToken as bigint ,18)) + 'BX'
              : '0 BX'
          }
      </h4>
      <hr />

      <h1 className="text-2xl font-bold mt-10 mb-6">Vesting Info</h1>

      <h3 className="mt-3">Total Vested Token</h3>
      <h4 className="text-1l font-medium mb-3">
        {
            vestedToken
              ? parseFloat(formatUnits(vestedToken as bigint ,18)) + 'BX'
              : '0 BX'
          }
      </h4>
      <hr />

      <h3 className="mt-3">Claimed Tokens</h3>
      {isConnected === true   && (
        <>
         
        <h4 className="text-1l font-medium mb-3">{
         totalClaim
              ? parseFloat(formatUnits(totalClaim as bigint ,18))
              : 0}{tokenSymbol}</h4>
          <hr />
       
          </>
      )}
      {isConnected===false && (
        <>
        <h4 className="text-1l font-medium mb-3">0{tokenSymbol}</h4>
          <hr />
          </>
      )}
     
    

      <h3 className="mt-3">Next Claim Date</h3>
      {!address || !vestedToken ? (
      
      <h4 className="text-1l font-medium mb-3">Date</h4>
      ):
      (
         <>
          {totalClaim === vestedToken  ? (
             <h4 className="text-1l font-medium mb-3">Already Claimed</h4>
          ):(
               <h4 className="text-1l font-medium mb-3">{formattedDate}</h4>
          )}

         </>
      )}
      <hr />

      <h3 className="mt-3">Vesting Duration</h3>
      {data ? (
      <h4 className="text-1l font-medium mb-3">{data}</h4>
      ):(
        <h4 className="text-1l font-medium mb-3">-</h4>
      )}
      <hr />

      <button
        // disabled={totalClaim ==0 && remAmount==0  || totalClaim === vestedToken   }
        //  disabled={ (totalClaim === vestedToken) && claimShow===false }

        disabled={claimShow===true || totalClaim===vestedToken }
        onClick={claimed}
        className="w-full bg-white text-black font-semibold py-3 rounded-lg shadow mt-5 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-600 cursor-pointer"
      >
        Claim Token
      </button>
    </div>
  </div>
</div>

  );
}










  












//









