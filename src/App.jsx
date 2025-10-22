
import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(15)
  return (
    <div>
      <h1>Hello Vamsi</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <p>You have {count} new messages.</p>
    </div>
  )
}

export default App
