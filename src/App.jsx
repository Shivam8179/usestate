import { useState } from "react";

function App() {
let [count, setCount] = useState(0);

const addVal = () => {
    setCount(count + 1);
};

const removeVal = () => {
    setCount(count - 1);
};

return (
    <div>
        <h1>count : {count}</h1>
        <p>count : {count}</p>
        <button onClick={addVal}>add</button>
        <button onClick={removeVal}>remove</button>
    </div>
);
}

export default App;