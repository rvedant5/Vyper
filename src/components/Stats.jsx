import { useEffect, useState } from 'react';
import { getGameStats, clearAllStats } from '../utils/storage';
import { Trophy, Target, TrendingUp, History } from 'lucide-react';

function Stats({ theme }) {
  const [stats, setStats] = useState({
    normal: { totalGames: 0, highScore: 0, averageScore: 0, recentScores: [] },
    infinity: { totalGames: 0, highScore: 0, averageScore: 0, recentScores: [] },
    reverse: { totalGames: 0, highScore: 0, averageScore: 0, recentScores: [] },
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = () => {
    setStats({
      normal: getGameStats('normal'),
      infinity: getGameStats('infinity'),
      reverse: getGameStats('reverse'),
    });
  };

  const handleClearStats = () => {
    if (window.confirm('Are you sure you want to clear all statistics? This cannot be undone.')) {
      clearAllStats();
      loadStats();
    }
  };

  const cardClass = `p-6 rounded-lg ${
    theme === 'light'
      ? 'bg-white shadow-lg'
      : theme === 'retro'
      ? 'bg-retro-dark border-2 border-retro-border shadow-[0_0_15px_#00ff00]'
      : 'bg-gray-800'
  }`;

  const titleClass = `text-2xl font-bold mb-2 ${theme === 'retro' ? 'text-retro-green' : ''}`;
  const subtitleClass = `text-lg font-semibold mb-4 ${theme === 'retro' ? 'text-retro-green' : ''}`;
  const textClass = theme === 'retro' ? 'text-retro-green' : '';

  const renderModeStats = (mode, modeStats) => {
    const modeNames = {
      normal: '🎮 Normal Mode',
      infinity: '♾️ Infinity Mode',
      reverse: '🔄 Reverse Mode',
    };

    return (
      <div key={mode} className={cardClass}>
        <h3 className={subtitleClass}>{modeNames[mode]}</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center">
            <div className={`flex items-center justify-center mb-2 ${textClass}`}>
              <Trophy className="mr-2" size={20} />
            </div>
            <p className={`text-sm ${theme === 'retro' ? 'text-retro-green' : 'text-gray-500'}`}>
              High Score
            </p>
            <p className="text-2xl font-bold">{modeStats.highScore}</p>
          </div>

          <div className="text-center">
            <div className={`flex items-center justify-center mb-2 ${textClass}`}>
              <Target className="mr-2" size={20} />
            </div>
            <p className={`text-sm ${theme === 'retro' ? 'text-retro-green' : 'text-gray-500'}`}>
              Total Games
            </p>
            <p className="text-2xl font-bold">{modeStats.totalGames}</p>
          </div>

          <div className="text-center">
            <div className={`flex items-center justify-center mb-2 ${textClass}`}>
              <TrendingUp className="mr-2" size={20} />
            </div>
            <p className={`text-sm ${theme === 'retro' ? 'text-retro-green' : 'text-gray-500'}`}>
              Average Score
            </p>
            <p className="text-2xl font-bold">{modeStats.averageScore}</p>
          </div>

          <div className="text-center">
            <div className={`flex items-center justify-center mb-2 ${textClass}`}>
              <History className="mr-2" size={20} />
            </div>
            <p className={`text-sm ${theme === 'retro' ? 'text-retro-green' : 'text-gray-500'}`}>
              Games Played
            </p>
            <p className="text-2xl font-bold">{modeStats.recentScores.length}</p>
          </div>
        </div>

        {modeStats.recentScores.length > 0 && (
          <div>
            <h4 className={`text-md font-semibold mb-3 ${textClass}`}>
              📊 Last 5 Scores
            </h4>
            <div className="flex flex-wrap gap-2">
              {modeStats.recentScores.map((score, index) => (
                <div
                  key={index}
                  className={`px-4 py-2 rounded ${
                    theme === 'light'
                      ? 'bg-gray-100'
                      : theme === 'retro'
                      ? 'bg-retro-dark border border-retro-border'
                      : 'bg-gray-700'
                  }`}
                >
                  <span className="font-semibold">{score}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {modeStats.totalGames === 0 && (
          <div className={`text-center py-4 ${theme === 'retro' ? 'text-retro-green' : 'text-gray-500'}`}>
            No games played yet in this mode
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <h1 className={titleClass}>📊 Game Statistics</h1>
        <p className={`${theme === 'retro' ? 'text-retro-green' : 'text-gray-500'}`}>
          Track your progress across all game modes
        </p>
      </div>

      {renderModeStats('normal', stats.normal)}
      {renderModeStats('infinity', stats.infinity)}
      {renderModeStats('reverse', stats.reverse)}

      {/* Clear Stats Button */}
      <div className="flex justify-center pt-4">
        <button
          onClick={handleClearStats}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            theme === 'light'
              ? 'bg-red-500 hover:bg-red-600 text-white'
              : theme === 'retro'
              ? 'bg-retro-dark border-2 border-retro-border text-retro-green hover:bg-retro-green hover:text-retro-dark'
              : 'bg-red-600 hover:bg-red-700 text-white'
          }`}
        >
          🗑️ Clear All Statistics
        </button>
      </div>
    </div>
  );
}

export default Stats;
