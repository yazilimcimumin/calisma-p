/**
 * Format a date to a readable string
 * @param {Date} date - The date to format
 * @returns {string} Formatted date string
 */
export const formatDate = (date) => {
  if (!date) return '';
  
  const d = new Date(date);
  return d.toLocaleDateString('tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

/**
 * Format time in seconds to MM:SS format
 * @param {number} seconds - Time in seconds
 * @returns {string} Formatted time string
 */
export const formatTime = (seconds) => {
  if (!seconds && seconds !== 0) return '00:00';
  
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes < 10 ? '0' : ''}${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
};

/**
 * Truncate text if it exceeds a certain length
 * @param {string} text - The text to truncate
 * @param {number} maxLength - Maximum length before truncation
 * @returns {string} Truncated text
 */
export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  
  return text.substring(0, maxLength) + '...';
};

/**
 * Calculate score based on correct answers
 * @param {number} correct - Number of correct answers
 * @param {number} total - Total number of questions
 * @returns {number} Score as a percentage
 */
export const calculateScore = (correct, total) => {
  if (!correct || !total) return 0;
  return Math.round((correct / total) * 100);
};

/**
 * Get color based on score
 * @param {number} score - Score as a percentage
 * @returns {string} Color name (success, warning, error)
 */
export const getScoreColor = (score) => {
  if (score >= 70) return 'success';
  if (score >= 50) return 'warning';
  return 'error';
};

/**
 * Convert question type to readable format
 * @param {string} type - Question type
 * @returns {string} Readable question type
 */
export const formatQuestionType = (type) => {
  const types = {
    'çoktan_seçmeli': 'Çoktan Seçmeli',
    'doğru_yanlış': 'Doğru/Yanlış',
    'boşluk_doldurma': 'Boşluk Doldurma',
    'açık_uçlu': 'Açık Uçlu'
  };
  
  return types[type] || type;
};

/**
 * Convert education level to readable format
 * @param {string} level - Education level
 * @returns {string} Readable education level
 */
export const formatLevel = (level) => {
  const levels = {
    'ortaokul': 'Ortaokul',
    'lise': 'Lise',
    'üniversite': 'Üniversite'
  };
  
  return levels[level] || level;
};

/**
 * Generate a random ID
 * @returns {string} Random ID
 */
export const generateId = () => {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};

/**
 * Check if a string is a valid email
 * @param {string} email - Email to validate
 * @returns {boolean} Whether the email is valid
 */
export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

/**
 * Check if a password is strong enough
 * @param {string} password - Password to validate
 * @returns {boolean} Whether the password is strong enough
 */
export const isStrongPassword = (password) => {
  return password && password.length >= 6;
};
