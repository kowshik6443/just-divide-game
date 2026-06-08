import { useState, useCallback } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import './styles/app.css';
import Board from './components/Board';
import ScoreBoard from './components/ScoreBoard';
import { initializeBoard, calculateLevel } from './utils/gameLogic';

/**
 * App Component
 * Main container for the Just Divide game
 */
function App() {
  const [tiles, setTiles] = useState(() => initializeBoard());
  const [score, setScore] = useState(0);
  const [gameHistory, setGameHistory] = useState([
    { tiles: initializeBoard(), score: 0 }
  ]);

  const updateBoard = useCallback((newTiles, scoreIncrease = 0) => {
    setTiles(newTiles);
    setScore(prev => {
      const newScore = prev + scoreIncrease;
      return newScore;
    });

    // Add to history for undo functionality
    setGameHistory(prev => [...prev, { tiles: newTiles, score: score + scoreIncrease }]);
  }, [score]);

  const handleUndo = useCallback(() => {
    if (gameHistory.length > 1) {
      const newHistory = gameHistory.slice(0, -1);
      const previousState = newHistory[newHistory.length - 1];
      
      setTiles(previousState.tiles);
      setScore(previousState.score);
      setGameHistory(newHistory);
    }
  }, [gameHistory]);

  const handleRestart = useCallback(() => {
    const initialTiles = initializeBoard();
    setTiles(initialTiles);
    setScore(0);
    setGameHistory([{ tiles: initialTiles, score: 0 }]);
  }, []);

  const level = calculateLevel(score);

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="app">
        <header className="app-header">
          <h1 className="app-title">Just Divide</h1>
          <p className="app-subtitle">Divide numbers to solve the puzzle</p>
        </header>

        <ScoreBoard score={score} level={level} />

        <Board 
          tiles={tiles} 
          onBoardUpdate={updateBoard}
          onUndo={handleUndo}
          onRestart={handleRestart}
          canUndo={gameHistory.length > 1}
        />
      </div>
    </DndProvider>
  );
}

export default App;