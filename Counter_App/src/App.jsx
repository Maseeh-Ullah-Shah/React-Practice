import React from "react";
import { useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h1>Count is : {count}</h1>
      <button onClick={() => setCount(0)}>Reset</button>
      <button onClick={() => setCount(count + 1)}>increment</button>
      <button
        onClick={() => {
          setCount((prev) => {
            if (prev > 0) {
              return prev - 1;
            }
            return prev;
          });
        }}
      >
        Decrement
      </button>
    </div>
  );
};

export default App;
