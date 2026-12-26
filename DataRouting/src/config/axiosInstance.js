import axios from "axios";

export const axiosInstance = axios.create({
  baseURL:"https://fakestoreapi.com"
})


//response-interceptor
axiosInstance.interceptors.response.use(
  (response)=>{
    console.log("Interceptor-Response->",response);
    return response;
  },
  (error)=>{
    console.log("Interceptor-response-error",error)
    return error;
  }
)
//request-interceptor
// axiosInstance.interceptors.request.use(
//   ()=>{},
//   ()=>{}
// )
