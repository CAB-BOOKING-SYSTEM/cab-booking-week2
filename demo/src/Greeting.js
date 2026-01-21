// Greeting.js
import React from 'react';

// Đây là một Functional Component (Stateless)
const Greeting = (props) => {
  // Nhận props từ component cha
  const { name, message } = props;

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
      <h2>👋 Hello, {name}!</h2>
      <p>{message}</p>
      <small>Component này không có state riêng.</small>
    </div>
  );
};

export default Greeting;