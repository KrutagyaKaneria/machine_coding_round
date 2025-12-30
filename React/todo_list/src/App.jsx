import { useRef } from "react";
import { useState,useEffect } from "react";

function stopwatch() {
  const [timer,settimer] = useState(0);
  const ref = useRef(null);


  const start = () => {
    if(ref.current){
      return
    }
    settimer(0);
    ref.current = setInterval(() => {
      settimer((prev) => prev + 1)
    }, 1000);
  }


  const stop = () => {
    clearInterval(ref.current);
    ref.current = null;
  }

  const restart = () => {
    stop();
    settimer(0);
  }

  const resume = () => {
    if(ref.current){
      return
    }
    ref.current = setInterval(() => {
      settimer((cnt) => cnt+1)
    },1000)
  }


  return (
    <>``
    <h1>Stop Watch</h1>

    <h1>{timer}</h1>

    <button onClick={start}>start</button>
    <button onClick={stop}>stop</button>
    <button onClick={restart}>restart</button>
    <button onClick={resume}>resume</button>
    </>
  )
}

export default stopwatch