// import { useState } from "react";

// function timmer() {
//     const [time , settime] = useState(0);
//     const  [intervalId,setIntervalId] = useState(null);
//     const [canResume, setCanResume] = useState(false);

//     const start = () => {
//         if(intervalId !== null) return;

//         settime(0);
//         const id =  setIntervalId(() => {
//             settime((prev) => prev+1);
//         },1000);
//         setIntervalId(id);
//         setCanResume(false);
//     };

//     const pause = () => {
//         clearInterval(intervalId);
//         setIntervalId(null);
//         setCanResume(true); 
//     };

//     const resume = () => {
//         if (intervalId !== null) return;

//     const id = setInterval(() => {
//       settime((prev) => prev + 1);
//     }, 1000);

//     setIntervalId(id);
//     setCanResume(false);
//     };

//     const restart = () => {
//         clearInterval(intervalId);
//         setIntervalId(null);
//         settime(0);
//         setCanResume(false);
//     };

//     return(
//         <>
//         <h1>Time:: {time}</h1>
//         <button onClick={start}>start</button>
//         <button onClick={pause}>pause</button>
//         <button onClick={restart}>restart</button>
//         <button onClick={resume}>resume</button>
//         </>
//     )
// }

import  {useState,useRef} from  "react"

function timer(){

    const [time,settime] = useState(0);
    const ref = useRef(NULL);

    const start = () => {
        ref.current = setInterval(() => {
            settime((prev) => prev + 1)
        }, 1000);
    }

    const end = () => {
        clearInterval(ref.current)
        ref.current = NUll
    }

    const restart = () => {
        end();
        settime(0);
    }

    const resume = () => {
        start();
    }

    return(
        <>
        <h1>krutagya  stopwatch</h1>

        <button onClick={start}>Start</button>
        <button onClick={end}>END</button>
        <button onClick={restart}>END</button>
        <button onClick={resume}>resume</button>
        </>
    )
    
}   