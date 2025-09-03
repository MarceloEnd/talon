import { useState } from 'react';
import './App.css';
import { Header } from './components/header';
import { MiniRouter } from './components/miniRouter';

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  
  return (
    <div className="App">
      <Header />
      <MiniRouter path={currentPath} />
    </div>
  );
}

export default App;
