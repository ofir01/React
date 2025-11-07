
import {useState,useEffect} from 'react';

let timer =0;

function Counter(props) {
const [count, setCount] = useState(0);
useEffect(()=>{
    console.log( `${++timer}`);
},[count]);

const onClickButton = () => {
    setCount(prev=>prev + 1);
}

  return (
    <div className="Counter">
        <button onClick={onClickButton}>{props.buttonText}</button>
        <span>{count}</span>
        <button>Stop</button>       
    </div>
  );
}

export default Counter;