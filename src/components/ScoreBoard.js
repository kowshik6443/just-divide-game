import { motion } from 'framer-motion';
import '../styles/scoreboard.css';

/**
 * ScoreBoard Component
 * Displays game statistics - score and level
 * @param {number} score - Current game score
 * @param {number} level - Current game level
 */
function ScoreBoard({ score = 0, level = 1 }) {
  return (
    <div className="score-box">
      <motion.div 
        className="score-item"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h3>Score</h3>
        <motion.p 
          className="score-value"
          key={score}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          {score}
        </motion.p>
      </motion.div>

      <motion.div 
        className="score-item"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <h3>Level</h3>
        <motion.p 
          className="score-value"
          key={level}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          {level}
        </motion.p>
      </motion.div>
    </div>
  );
}

export default ScoreBoard;