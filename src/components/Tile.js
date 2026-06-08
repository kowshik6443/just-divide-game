import { useDrag, useDrop } from 'react-dnd';
import { motion } from 'framer-motion';
import { getTileImageUrl } from '../utils/gameLogic';

/**
 * Tile Component
 * Represents a single tile in the game board with drag and drop functionality
 * @param {number} value - The numeric value displayed on the tile
 * @param {number} id - Unique identifier for the tile
 * @param {function} onDrop - Callback when another tile is dropped on this tile
 */
function Tile({ value, id, onDrop }) {
  const [{ isDragging }, drag] = useDrag(
    () => ({
      type: 'tile',
      item: { id, value },
      collect: (monitor) => ({
        isDragging: monitor.isDragging(),
      }),
    }),
    [id, value]
  );

  const [{ isOver }, drop] = useDrop(
    () => ({
      accept: 'tile',
      drop: (draggedItem) => {
        if (draggedItem.id !== id && onDrop) {
          onDrop(draggedItem.id, id, draggedItem.value, value);
        }
      },
      collect: (monitor) => ({
        isOver: monitor.isOver(),
      }),
    }),
    [id, value, onDrop]
  );

  const imageUrl = getTileImageUrl(value);

  return (
    <motion.div
      ref={(node) => drag(drop(node))}
      className={`tile ${isDragging ? 'dragging' : ''} ${isOver ? 'hover' : ''}`}
      data-id={id}
      style={{
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: isDragging ? 0.5 : 1,
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.2 }}
    >
      <div className="tile-overlay">
        <span className="tile-value">{value}</span>
      </div>
    </motion.div>
  );
}

export default Tile;
