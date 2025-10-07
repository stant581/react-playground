
import React, { useState } from "react";

function useCounter(initial: number = 0) {
    const [count, setCount] = useState<number>(initial);
    const increment = () => setCount((c) => c + 1);
    return { count, increment };
}
export default function CounterFunction() {
    const {count, increment} = useCounter(1);
    return (
    <div>
    <h2>Count: {count}</h2> 
    <button onClick={increment}>Increment</button>
    </div>
    );
}