// ThemeToggle.js
import React from 'react';
import { useTheme } from './ThemeContext';

const ThemeToggle = () => {
  // Lấy theme và hàm toggle từ Context (không cần truyền props)
  const { theme, toggleTheme } = useTheme();

  const themeStyle = theme === 'light' 
    ? { background: '#fff', color: '#000', padding: '10px', border: '1px solid #000' }
    : { background: '#333', color: '#fff', padding: '10px', border: '1px solid #fff' };

  return (
    <div style={themeStyle}>
      <h2>🎨 Theme Toggle (Context API)</h2>
      <p>Current theme: <strong>{theme}</strong></p>
      <button onClick={toggleTheme}>Toggle Theme</button>
      <small>Component này dùng Context, không cần nhận props từ cha.</small>
    </div>
  );
};

export default ThemeToggle;
