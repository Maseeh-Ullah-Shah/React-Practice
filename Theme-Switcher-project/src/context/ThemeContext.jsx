import { useState } from "react";
import { createContext } from "react";

export const Theme = createContext();

export const ThemeContext = ({children})=>{
    const [lightMode, setLightMode] = useState(false);
  return <Theme.Provider value={{lightMode,setLightMode}} >
    {children}
  </Theme.Provider>
}
