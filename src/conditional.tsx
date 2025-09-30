import React, { useState } from "react";


export default function ToggleMessage() {
    const [show, setShow] = useState<boolean>(false);
    return (
        <div>
        <button onClick={() => setShow(!show)}>
            {show ? "Hide" : "Show"} Message
        </button>
            {show && <p>This is a secret message ■</p>}
        </div>
    );
    }