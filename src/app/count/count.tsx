// import React from 'react'

// const count = () => {

//  function formatUnixTimestamp(unixTimestamp: number) {

//   const date = new Date(unixTimestamp * 1000);

//   return date.toLocaleString("en-IN", {
//     weekday: "long", 
//     year: "numeric",
//     month: "long", 
//     day: "numeric", 
//     hour: "2-digit",
//     minute: "2-digit", 
//     second: "2-digit",
//     hour12: false,  
//     timeZone: "Asia/Kolkata", 
//   });
// }

// const timestamp = 1821417593; 
//   const formatted = formatUnixTimestamp(timestamp);


//   return (
//  <div className="text-center text-5xl font-bold tracking-wide ">
//       <div className="flex justify-center gap-6 p-7 mt-5 text-4xl text-center items-center">

//         <div >
//            <h1 className='w-33 h-32 border-2 border-purple-500 text-7xl font-mono flex items-center justify-center '>{timeLeft.days}</h1> 
//             <p className='text-2xl text-center m-5'>{day}</p>
//         </div>
       
//         <div>
//             <h1 className='w-32 h-32 border-2 border-purple-500 text-7xl font-mono flex items-center justify-center'>{timeLeft.hours}</h1>
//            <p className='text-2xl text-center m-5'>{hours}</p>
//             </div>
//         <div>
//             <h1 className='w-32 h-32 border-2 border-purple-500 text-7xl font-mono flex items-center justify-center'>{timeLeft.minutes} </h1> 
//             <p className='text-2xl text-center  m-5'>{minute}</p>
//             </div>
//         <div>
//             <h1 className='w-32 h-32 border-2 border-purple-500 text-7xl font-mono flex items-center justify-center'>{timeLeft.seconds}</h1>
//             <p className='text-2xl text-center  m-5'>{second}</p>
//             </div>
//       </div>
//     </div>
//   )
// }

// export default count







"use client"; 

import React, { useEffect, useState } from "react";
import { contractAbi,contractAddress } from "../abi/abi";
import { useReadContract } from "wagmi";
const Countdown = () => {

    const data =[];

    const {data:closingTime} = useReadContract ({
      abi:contractAbi,
      address:contractAddress,
      functionName:'closingTime'
    })



const targetTimestamp = closingTime;
 data.push(targetTimestamp)
const targetDate = new Date(data * 1000).getTime();


  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutes = Math.floor(
          (difference % (1000 * 60 * 60)) / (1000 * 60)
        );
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="text-center text-5xl font-bold tracking-wide  ">
      <div className="flex justify-center gap-6 p-7 mt-5 text-4xl text-center items-center">
        <div>
          <h1 className="w-37 h-32 border-2 border-purple-500 text-7xl font-mono flex items-center justify-center">
            {timeLeft.days}
          </h1>
          <p className="text-2xl text-center m-5">Days</p>
        </div>

        <div>
          <h1 className="w-37 h-32 border-2 border-purple-500 text-7xl font-mono flex items-center justify-center">
            {timeLeft.hours}
          </h1>
          <p className="text-2xl text-center m-5">Hours</p>
        </div>

        <div>
          <h1 className="w-37 h-32 border-2 border-purple-500 text-7xl font-mono flex items-center justify-center">
            {timeLeft.minutes}
          </h1>
          <p className="text-2xl text-center m-5">Minutes</p>
        </div>

        <div>
          <h1 className="w-37 h-32 border-2 border-purple-500 text-7xl font-mono flex items-center justify-center">
            {timeLeft.seconds}
          </h1>
          <p className="text-2xl text-center m-5">Seconds</p>
        </div>
      </div>
    </div>
  );
};

export default Countdown;
