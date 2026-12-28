import React, { useCallback, useMemo, useState } from 'react'
import Home from './components/Home';
import About from './components/About';

const App = () => {
  const [count, setCount] = useState(0)
  const [user, setUser] = useState({name:"Maseeh Ullah Shah",age:23})
  console.log("App rendering...");
const greet = useCallback(()=>{
  console.log("Welcome Dear Students....")
},[])
const totalSum = useMemo(()=>{
  let sum = 0;
  for(let i = 0;i<=1000000000;i++){
    sum += i;
  }
  console.log("Sum is : ",sum);
  return sum;
},[])
  return (
    <div className='p-3'>
      <h2>count is : {count}</h2>
      <h1>Hello kaise ho bhaiya....</h1> <br />
      <button
      onClick={()=>setUser({...user,name:"Kifayat Ullah Jan"})}
      className='bg-green-500 p-1 rounded-xl cursor-pointer hover:bg-green-600'>Change Name</button> <br />
      <button
      className='bg-pink-500 p-1 rounded-xl cursor-pointer hover:bg-pink-600'
      onClick={()=>setCount(count + 1)}>Increment</button>
      <p>Total sum is : {totalSum}</p>
      <Home greet = {greet}/>
      <About greet = {greet}/>
    </div>
  )
}

export default App
