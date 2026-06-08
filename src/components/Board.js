import { useCallback } from 'react';
import { motion } from 'framer-motion';
import Tile from './Tile';
import { performDivision, isValidDivision } from '../utils/gameLogic';
import '../styles/board.css';

/**
 * Board Component
 * Displays a 4x4 grid of game tiles with drag and drop functionality
 * @param {array} tiles - Array of tile objects with id and value
 * @param {function} onBoardUpdate - Callback to update board state
 * @param {function} onUndo - Callback to undo last move
 * @param {function} onRestart - Callback to restart game
 * @param {boolean} canUndo - Whether undo is available
 */
function Board({ tiles, onBoardUpdate, onUndo, onRestart, canUndo }) {
  const handleTileDrop = useCallback(
    (sourceId, targetId, sourceValue, targetValue) => {
      // Check if source and target are the same
      if (sourceId === targetId) return;

      // Check if tiles are equal (both disappear)
      if (sourceValue === targetValue) {
        const newTiles = tiles.filter(tile => tile.id !== sourceId && tile.id !== targetId);
        onBoardUpdate(newTiles, sourceValue * 2);
        return;
      }

      // Check if division is valid
      if (isValidDivision(sourceValue, targetValue)) {
        const divisionResult = performDivision(sourceValue, targetValue);
        if (divisionResult) {
          // Update board: remove source, replace target with result
          const newTiles = tiles.map(tile => {
            if (tile.id === targetId) {
              return { ...tile, value: divisionResult.result };
            }
            return tile;
          }).filter(tile => tile.id !== sourceId);

          onBoardUpdate(newTiles, divisionResult.score);
        }
      } else if (isValidDivision(targetValue, sourceValue)) {
        // Reverse division
        const divisionResult = performDivision(targetValue, sourceValue);
        if (divisionResult) {
          const newTiles = tiles.map(tile => {
            if (tile.id === sourceId) {
              return { ...tile, value: divisionResult.result };
            }
            return tile;
          }).filter(tile => tile.id !== targetId);

          onBoardUpdate(newTiles, divisionResult.score);
        }
      }
      // If not valid, move is ignored (no animation)
    },
    [tiles, onBoardUpdate]
  );

  return (
    <div className="board-container">
      <div className="board">
        {tiles.map((tile) => (
          <Tile
            key={tile.id}
            id={tile.id}
            value={tile.value}
            onDrop={handleTileDrop}
          />
        ))}
      </div>

      <div className="board-controls">
        <motion.button
          className="control-btn undo-btn"
          onClick={onUndo}
          disabled={!canUndo}
          whileHover={canUndo ? { scale: 1.05 } : {}}
          whileTap={canUndo ? { scale: 0.95 } : {}}
        >
          ↶ Undo
        </motion.button>

        <motion.button
          className="control-btn restart-btn"
          onClick={onRestart}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          ⟲ Restart
        </motion.button>
      </div>

      <p className="board-instructions">Drag a tile onto another to divide</p>
    </div>
  );
}

export default Board;