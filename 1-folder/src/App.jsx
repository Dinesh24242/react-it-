//to check jsx result=  http://localhost:5173/
import React from 'react'

//<> called Empty Tag or Fragwents, you can also use div expext this but if you do not wany to mention div in Element so you can use this </>
const App = () => {
  return (
    <>                       
    <div id='chacha'>
      <h1>This Is My First Component</h1>
      <h2>HELLO</h2>
    </div>
    <div id='mama'> 
      <h1>This Is My Second Component</h1>
      <h2>HEY</h2>
    </div>
    </>
  )
}

export default App

   