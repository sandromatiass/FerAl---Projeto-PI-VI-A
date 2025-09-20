import { useState, useEffect } from 'react';
import LoadingPage from './screens/LoadingPage/LoadingPage';
import LoginPage from './screens/LoginPage/LoginPage';
import './App.css'

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 5000); 

  
    return () => clearTimeout(timer);
  }, []); 

  return (
    <div className="App">
      {isLoading ? <LoadingPage /> : <LoginPage />}
    </div>
  );
}

export default App;