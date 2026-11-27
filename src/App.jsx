import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h1>Welcome to My React App</h1>
      <p>Built and retested by Jenkins!</p>
      <button onClick={() => setCount(count + 1)}>
        Click Me - clicked {count} times
      </button>
    </div>
  );
}

export default App;
