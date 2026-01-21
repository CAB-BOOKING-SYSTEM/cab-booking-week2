// Counter.js
import React, { useState } from 'react';

// Đây là Functional Component nhưng CÓ state (dùng useState Hook)
const Counter = () => {
  // Khai báo state
  const [count, setCount] = useState(0);

  return (
    <div style={{ border: '1px solid #4CAF50', padding: '10px', margin: '10px 0' }}>
      <h2>🔢 Counter Component</h2>
      <p>Count: <strong>{count}</strong></p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
      <button onClick={() => setCount(0)}>Reset</button>
      <small>Component này có state riêng (dùng useState Hook).</small>
    </div>
  );
};

export default Counter;