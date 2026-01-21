import logo from './logo.svg';
import './App.css';
import Greeting from './Greeting';
import Counter from './Counter';
import ThemeToggle from './ThemeToggle';
import { ThemeProvider } from './ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        

        {/* Demo Components Section */}
        <div className="demo-section">
          <h1 style={{ color: '#61dafb', marginTop: '50px' }}>
            📚 React Components Demo
          </h1>
          
          {/* Component 1: Greeting */}
          <Greeting name="Alice" message="Welcome to React World!" />
          
          {/* Component 2: Counter */}
          <Counter />
          
          {/* Component 3: Theme Toggle */}
          <ThemeToggle />
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;