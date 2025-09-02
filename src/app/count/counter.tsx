'use client'
import React, { useEffect, useState } from 'react';

const CountdownTimer = () => {
  const targetDate = new Date('2027-09-19T10:00:00').getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(interval);
        setTimeLeft({
          days: '00',
          hours: '00',
          minutes: '00',
          seconds: '00',
        });
      } else {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({
          days: String(days).padStart(2, '0'),
          hours: String(hours).padStart(2, '0'),
          minutes: String(minutes).padStart(2, '0'),
          seconds: String(seconds).padStart(2, '0'),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="text-center text-5xl font-bold tracking-wide ">
      <div className="flex justify-center gap-6 p-7 mt-5 text-4xl text-center items-center">

        <div >
           <h1 className='w-33 h-32 border-2 border-purple-500 text-7xl font-mono flex items-center justify-center '>{timeLeft.days}</h1> 
            <p className='text-2xl text-center m-5'>Days</p>
        </div>
       
        <div>
            <h1 className='w-32 h-32 border-2 border-purple-500 text-7xl font-mono flex items-center justify-center'>{timeLeft.hours}</h1>
           <p className='text-2xl text-center m-5'>Hours</p>
            </div>
        <div>
            <h1 className='w-32 h-32 border-2 border-purple-500 text-7xl font-mono flex items-center justify-center'>{timeLeft.minutes} </h1> 
            <p className='text-2xl text-center  m-5'>Minutes</p>
            </div>
        <div>
            <h1 className='w-32 h-32 border-2 border-purple-500 text-7xl font-mono flex items-center justify-center'>{timeLeft.seconds}</h1>
            <p className='text-2xl text-center  m-5'>Seconds</p>
            </div>
      </div>
    </div>

//     <div className="text-center text-5xl font-bold tracking-wide">
//   <div className="flex justify-center gap-6 mt-5 text-4xl items-center">

//     <div className="flex flex-col items-center">
//       <h1 className="w-32 h-32 border-2 border-purple-500 text-7xl font-mono flex items-center justify-center">
//         {timeLeft.days}
//       </h1>
//       <p className="text-2xl">Days</p>
//     </div>

//     <div className="flex flex-col items-center">
//       <h1 className="w-32 h-32 border-2 border-purple-500 text-7xl font-mono flex items-center justify-center">
//         {timeLeft.hours}
//       </h1>
//       <p className="text-2xl">Hours</p>
//     </div>

//     <div className="flex flex-col items-center">
//       <h1 className="w-32 h-32 border-2 border-purple-500 text-7xl font-mono flex items-center justify-center">
//         {timeLeft.minutes}
//       </h1>
//       <p className="text-2xl">Minutes</p>
//     </div>

//     <div className="flex flex-col items-center">
//       <h1 className="w-32 h-32 border-2 border-purple-500 text-7xl font-mono flex items-center justify-center">
//         {timeLeft.seconds}
//       </h1>
//       <p className="text-2xl">Seconds</p>
//     </div>

//   </div>
// </div>

  );
};

export default CountdownTimer;
