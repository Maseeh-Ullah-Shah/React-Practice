import { useState } from "react";
import { createContext } from "react";

export const CounterStore = createContext();

export const CounterProvider = ({ children }) => {
const [count, setCount] = useState(0)
  return (
    <CounterStore.Provider value={{ count, setCount}}>
      {children}
    </CounterStore.Provider>
  );
};
