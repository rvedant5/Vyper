// Storage utility functions for Vyper game

export const saveGameStats = (gameMode, score) => {
  const key = `vyper-stats-${gameMode}`;
  const stats = JSON.parse(localStorage.getItem(key) || '{"scores": [], "totalGames": 0}');
  
  stats.scores.push(score);
  stats.totalGames += 1;
  
  // Keep only last 5 scores
  if (stats.scores.length > 5) {
    stats.scores = stats.scores.slice(-5);
  }
  
  localStorage.setItem(key, JSON.stringify(stats));
};

export const getGameStats = (gameMode) => {
  const key = `vyper-stats-${gameMode}`;
  const stats = JSON.parse(localStorage.getItem(key) || '{"scores": [], "totalGames": 0}');
  const highScore = parseInt(localStorage.getItem(`vyper-highScore-${gameMode}`)) || 0;
  
  const averageScore = stats.scores.length > 0
    ? Math.round(stats.scores.reduce((a, b) => a + b, 0) / stats.scores.length)
    : 0;
  
  return {
    totalGames: stats.totalGames,
    highScore: highScore,
    averageScore: averageScore,
    recentScores: [...stats.scores].reverse(), // Show most recent first
  };
};

export const clearAllStats = () => {
  const modes = ['normal', 'infinity', 'reverse'];
  
  modes.forEach(mode => {
    localStorage.removeItem(`vyper-stats-${mode}`);
    localStorage.removeItem(`vyper-highScore-${mode}`);
  });
};
