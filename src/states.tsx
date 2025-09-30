import React, { useState } from "react";


function Counter() {
    const [count, setCount] = useState<number>(0);
    return (
    <div>
    <h2>Count: {count}</h2>
    <button onClick={() => setCount(count + 1)}>Increment</button>
    <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
    );
}

export default function NameInput() {
    const [name, setName] = useState<string>("");
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
    };
    return (
        <div>
        <input type="text" value={name} onChange={handleChange} />
        <p>Hello, {name || "stranger"}!</p>
        </div>
    );
}