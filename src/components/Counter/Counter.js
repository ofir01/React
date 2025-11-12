import { useState } from 'react';

export default function Counter() {

    const [counter, setCounter] = useState(0);
    function add() {
        setCounter(counter => counter + 1);
    }
    function minus() {
        if (counter > 0) {
            setCounter(counter => counter - 1);
        }
    }
    return (
        <div>
            <button onClick={add}>+</button>
            <div>{counter}</div>
            <button onClick={minus}>-</button>
        </div>
    );
}







