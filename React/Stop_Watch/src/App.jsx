import { useRef, useState } from "react"

function Timer() {
    const [time,settime] = useState(0);
    const ref = useRef(null);

    const Start = () => {
        if(ref.current) return;
        settime(0);
        ref.current = setInterval(() => {
            settime((prev) => prev + 1);
        },1000)
    };
    const pause = () => {
        clearInterval(ref.current);
        ref.current = null;
    }
    const reset = () => {
        pause();
        settime(0);
    }
    const resume = () => {
    if(ref.current) return;
      Start();                                                              
    }


    return(
        <>
        <h1>Timer</h1>

       <h2>{time}</h2>
       <button onClick={Start}>Start</button>
       <button onClick={pause}>Stop</button>
       <button onClick={reset}>Reset</button>
       <button onClick={resume}>resume</button> 
        </>
    )
}

export default Timer