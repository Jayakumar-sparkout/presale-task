export const vestedAbi = [
  {
    type: "function",
    name: "getTotalGrantClaimed",
    stateMutability: "view",
    inputs: [
      { name: "recipent", type: "address" }
    ],
    outputs: [
    
      { name: " ", type: "uint256" },
      {name:" " , type:"uint256"}
      
    ]
  },{
    type:'function',
    name:'nextClaimDate',
    stateMutability:'view',
    inputs:[{name:'address',type:'address'}],
    outputs:[{name:'',type:'uint256'}]
  },
  {
    type:'function',
    name:'getGrantStartTime',
    stateMutability:'view',
    inputs:[{name:'address',type:'address'}],
    outputs:[{name:'',type:'uint256'}]
  },{
    name:'getGrantDetails',
    type:'function',
    stateMutability:'view',
    inputs:[
      {name:' ',type:'address'}
    ],
    outputs:[
      {name:'amount',type:'uint256'},
      {name:'vesting',type:'uint256'},
      {name:'startTime',type:'uint256'},
      {name:'month',type:'uint256'},
      {name:'total',type:'uint256'},
      {name:'remainingAmount',type:'uint256'},
      {name:'nextclaim',type:'uint256'},
      {name:'isfounder',type:'bool'}
    ]
  }
] as const


export const vestedAddress ='0xCA143B62D7ec55180c962Dc6664C350ff095F36B';