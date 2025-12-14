import { useState } from 'react'
import './App.css'

function App() {
  // State to hold the count value
  const [count, setCount] = useState(0);

  // Handler function to increment the count
  const increment = () => setCount(count + 1);

  // Handler function to decrement the count
  const decrement = () => setCount(count - 1);

  return (
    <div>
      <h1>Counter App</h1>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
    </div>
  );
}

export default App;
