/**
 * Game Logic Utilities for Just Divide
 */

/**
 * Check if a division is valid
 * @param {number} dividend - The number being divided
 * @param {number} divisor - The number dividing
 * @returns {boolean}
 */
export const isValidDivision = (dividend, divisor) => {
  return divisor !== 0 && dividend % divisor === 0;
};

/**
 * Perform division and calculate score
 * @param {number} dividend - The number being divided
 * @param {number} divisor - The number dividing
 * @returns {object} {result, score}
 */
export const performDivision = (dividend, divisor) => {
  if (!isValidDivision(dividend, divisor)) {
    return null;
  }

  const result = dividend / divisor;
  // Score calculation: larger divisions give higher score
  const score = Math.floor((dividend / divisor) * 10);

  return { result, score };
};

/**
 * Get background image for tile value
 * @param {number} value - The tile value
 * @returns {string} - Path to image
 */
export const getTileImageUrl = (value) => {
  const colors = {
    2: '/assets/blue.png',
    4: '/assets/pink.png',
    6: '/assets/orange.png',
    8: '/assets/red.png',
    10: '/assets/purpule.png',
    12: '/assets/orange.png',
    14: '/assets/pink.png',
    16: '/assets/blue.png',
    18: '/assets/red.png',
    20: '/assets/purpule.png',
    24: '/assets/orange.png',
    32: '/assets/pink.png',
    64: '/assets/red.png',
  };

  return colors[value] || '/assets/blue.png';
};

/**
 * Calculate level based on score
 * @param {number} score - Current score
 * @returns {number} - Level
 */
export const calculateLevel = (score) => {
  if (score >= 500) return 5;
  if (score >= 350) return 4;
  if (score >= 200) return 3;
  if (score >= 100) return 2;
  return 1;
};

/**
 * Initialize board with default tiles
 * @returns {array} - Array of tile objects with id and value
 */
export const initializeBoard = () => {
  const defaultTiles = [2, 4, 8, 16, 32, 64, 2, 8, 4, 12, 6, 10, 14, 18, 20, 24];
  return defaultTiles.map((value, index) => ({
    id: index,
    value: value,
  }));
};
