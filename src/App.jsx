import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Game from './components/Game';
import Stats from './components/Stats';

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('vyper-theme') || 'dark';
  });

  useEffect(() => {
    localStorage.setItem('vyper-theme', theme);
  }, [theme]);

  const getThemeClasses = () => {
    switch (theme) {
      case 'light':
        return 'bg-gray-100 text-gray-900';
      case 'retro':
        return 'bg-retro-dark text-retro-green retro-font';
      default:
        return 'bg-gray-900 text-white';
    }
  };

  return (
    <Router>
      <div className={`min-h-screen ${getThemeClasses()} transition-colors duration-300`}>
        <nav className={`${theme === 'retro' ? 'border-retro-border' : 'border-gray-700'} border-b`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link to="/" className="flex items-center space-x-2">
                <span className="text-2xl font-bold">🐍 VYPER</span>
              </Link>
              <div className="flex items-center space-x-4">
                <Link 
                  to="/" 
                  className={`px-4 py-2 rounded ${theme === 'retro' ? 'hover:bg-retro-green hover:text-retro-dark' : 'hover:bg-gray-700'} transition-colors`}
                >
                  Play
                </Link>
                <Link 
                  to="/stats" 
                  className={`px-4 py-2 rounded ${theme === 'retro' ? 'hover:bg-retro-green hover:text-retro-dark' : 'hover:bg-gray-700'} transition-colors`}
                >
                  Stats
                </Link>
                <select
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  className={`px-3 py-2 rounded ${
                    theme === 'light' 
                      ? 'bg-white border border-gray-300 text-gray-900' 
                      : theme === 'retro'
                      ? 'bg-retro-dark border border-retro-border text-retro-green'
                      : 'bg-gray-800 border border-gray-700 text-white'
                  }`}
                >
                  <option value="dark">Dark</option>
                  <option value="light">Light</option>
                  <option value="retro">Retro</option>
                </select>
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<Game theme={theme} />} />
            <Route path="/stats" element={<Stats theme={theme} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
