import {useState} from 'react'

 const min = 0;
 const max = 50;

function counter(){
  const [count,setcount] = useState(0);

  const increment = () => {
    if(count < max){
      setcount(count+1);
    }
  };

  const decrement = () => {
    if(count > min){
      setcount(count-1);
    }
  };

  const reset = () => {
    setcount(0);
  }

  return(
  <>
  <h1>hello everyone this is the counter</h1>
  <p style={{ textAlign: "center", marginTop: "50px" }}>current counter {count}</p>

  <button onClick={increment} disabled={count == max}> increment </button>
  <button onClick={decrement} disabled={count == min}> decrement</button>
  <button onClick={reset}>reset</button>
  
  </>
)
};

export default counter


