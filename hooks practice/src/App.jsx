import React, { useState } from 'react'

const App = () => {
  const [count, setCount] = useState({ user: "khizar", age: 21 })

  const btnclick = () => {
    const newcount = {...count} ;
    newcount.user = "hashmi"
    newcount.age= 22
    setCount(newcount)
  }

  return (
    <div>
      <h1>{count.user} {count.age}</h1>
      <button onClick={btnclick}>Click</button>
    </div>
  )
}

export default App
