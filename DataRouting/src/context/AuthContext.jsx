import { createContext, useState } from "react";

export const Auth = createContext();

export const AuthProvider = ({ children }) => {
  const [registerUsers, setRegisterUsers] = useState(()=>{
    return JSON.parse(localStorage.getItem("registerUsers") || [])
  });
  const [loggedInUser, setLoggedInUser] = useState(()=>{
    return JSON.parse(localStorage.getItem("loggedInUser"));
  });
  console.log("Register Users : ",registerUsers)
  console.log("Login User : ",loggedInUser);
  return (
    <Auth.Provider
      value={{ registerUsers, setRegisterUsers, loggedInUser, setLoggedInUser }}
    >
      {children}
    </Auth.Provider>
  );
};
