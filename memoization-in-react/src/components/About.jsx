import React from 'react'

const About = () => {
  console.log("About page rendering...")
  return (
    <div>
      <h1>This is about page....</h1>
    </div>
  )
}

export default React.memo(About);
