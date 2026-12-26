import { useEffect, useState } from "react";
import { axiosInstance } from "../config/axiosInstance"

export const useUsers = ()=>{
const [users, setUsers] = useState([]);
const [isLoading, setisLoading] = useState(true)
  //To fetch the user from fakestore api.
  const getAllUsers = async () => {
    try {
        const response = await axiosInstance.get("/users");
        setUsers(response.data);
    } catch (error) {
      console.log("Error while fetching users",error)
    }
    finally{
      setisLoading(false);
    }
  }
  
  //To prevent the above function from every render.
  useEffect(()=>{
    getAllUsers();
  },[])

  return {
users,setUsers,isLoading,setisLoading
  }
}
