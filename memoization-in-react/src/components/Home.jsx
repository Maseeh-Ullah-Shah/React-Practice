import React from 'react'

const Home = React.memo(() => {
  console.log("Home rendering...");
  return (
    <div>
      <h1>This is home page...</h1>
    </div>
  )
})

export default Home
