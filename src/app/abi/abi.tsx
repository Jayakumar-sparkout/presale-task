import { initialize } from "next/dist/server/lib/render-server";

export const contractAbi = [
  {
    name:'getGrantAmount',
     type:'function',
    outputs:[{name:'',type:'uint256'}],
    inputs:[{name:'account',type:'address'}],
    stateMutability:'view'
},{
    name:'name',
    type:'function',
    inputs:[],
    outputs:[{name:'',type:'string'}],
    stateMutability:"view"
  },
  {
    name:'symbol',
    type:'function',
    inputs:[],
    outputs:[{name:'',type:'string'}],
    stateMutability:'view'
  },
  {
    name:'approve',
    type:'function',
    inputs:[
      {name:'spender',type:'address'},
      {name:'amount', type:'uint256'}
    ],
    outputs: [{name:'',type:'bool'}],
    stateMutability:'nonpayable'
  },
  {
    name:'vestedAmount',
    type:'function',
    inputs:[{name:'address',type:'address'}],
    outputs:[{name:'',type:'uint256'}],
    stateMutability:'view'
  },
  {
    name:'vestingMonths',
    type:'function',
    inputs:[],
    outputs:[{name:'',type:'uint256'}],
    stateMutability:'view'
  },
   {
  inputs: [
      { internalType:" address", name: "user", type: "address" }
    ],
    name: "vestingMonths",
    outputs: [
      { internalType: "uint256", name: "", type: "uint256" }
    ],
    stateMutability: "view",
    type: "function"
  },
  {
    type: "function",
    name: "rate",
    stateMutability: "view",
    inputs: [],
    outputs: [{ name:'',type: "uint256" }],
  },
  {
    type:'function',
    name:'closingTime',
    stateMutability:'view',
    inputs:[],
    outputs:[{name:'',type:'uint256'}]
  },
   {
    inputs: [{ name: "account", type: "address" }],
    name: "balanceOf",
    outputs: [{ type: "uint256" }],
    stateMutability: "view",
    type: "function",
   },
   {
    inputs:[],
    name:'claimVestedTokens',
    stateMutability:'nonpayable',
    outputs:[{name:'',type:'uint256'}],
    type:'function'
   },
   {
  inputs: [],
  name: "buyTokens",
  outputs: [],
  stateMutability: "payable",
  type: "function"
},
{
  inputs:
  [{name:'from',type:'address'},
    {name:'amount',type:'uint256'}
  ],
  name:'buyToken',
  outputs:[{name:'',type:'bool'}],
  stateMutability:'nonpayable',
  type:'function'
}


];



export const contractAddress = "0xc1CF0d627a4132bcD589307B3A7bA1249a10B580";