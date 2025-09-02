// import React from 'react';

// interface Data {
//   address: string;
// }

// const TokenInfo = ({ address }: Data) => {
//   const vested = 0;
//   return (
//     <div className="bg-black text-white min-h-screen p-6 flex items-center justify-center">
//      <div className="w-full max-w-2xl bg-[#121212] border-2 border-purple-600 rounded-xl p-6 shadow-lg">
//         <h1 className="text-2xl font-bold text-white-500 mb-6">Token Info</h1>

//         <h3 >Token Name</h3>
//         <h4 className="text-lg font-medium text-white mb-3">BlockchainX Token</h4>
//         <hr />

//         <h3 className='mt-3'>Token Symbol</h3>
//         <h4 className="text-lg font-medium text-white mb-3">BX</h4>
//         <hr />

//         <h3 className="mt-3">Token Contract Address</h3>
//         <h4 className="text-lg font-medium text-white mb-3">0x17c806yjskwu2668736wsckkkddd223lk222</h4>
//         <hr  />

//         <h3 className="mt-3">Sale Price</h3>
//         <h4 className="text-lg font-medium text-white mb-3">1 USDT = 500 BlockchainX</h4>
//         <hr />

//         <h3 className="mt-3">Available for Presale</h3>
//         <h4 className="text-lg font-medium text-white mb-3">999997794500 BX</h4>
//         <hr />

//         <h1 className="text-2xl font-bold text-white-500 mt-10 mb-6">Wallet Info</h1>

//         <h3 className="mt-3">Current Wallet</h3>
//         {address ? (
//         <h4 className="text-lg font-medium text-white mb-3">{address}</h4>
//       ):(
//         <h4>-</h4>
//       )}
//         <hr/>

//         <h3 className="mt-3">No Of Token Purchased</h3>
//         <h4 className="text-lg font-medium text-white mb-3">0 BX</h4>
//         <hr  />

//         <h1 className='text-2xl font-bold text-white-500 mt-10 mb-6'>Vesting Info</h1>

//         <h3 className="mt-3">Total Vested Token</h3>
//         <h4 className="text-lg font-medium text-white mb-3">{vested} BX</h4>
//         <hr  />

//         <h3 className="mt-3">Claimed Tokens</h3>
//         <h4 className="text-lg font-medium text-white mb-3">0 BX</h4>
//         <hr/>

//         <h3 className="mt-3">Next Claim Date</h3>
//         <h4 className="text-lg font-medium text-white mb-3">Date</h4>
//         <hr  />

//         <h3 className="mt-3">Vesting Duration</h3>
//         <h4 className="text-lg font-medium text-white mb-3">10</h4>
//         <hr/>
// {/* 
//         <button disabled={vested===0} className="w-full bg-white text-black font-semibold py-3 rounded-lg shadow hover:bg-gray-100 transition cursor-pointer hover:bg-purple-600 mt-6 "> */}

//         <button disabled={vested===0}  className=" w-full bg-white text-black font-semibold py-3 rounded-lg shadow hover:bg-gray-100 transition cursor-pointer hover:bg-purple-600 mt-5 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-100 disabled:hover:bg-purple-600 cursor-pointer">
//           Claim Token
//         </button>
//       </div>
//     </div>
//   );
// };

// export default TokenInfo;



