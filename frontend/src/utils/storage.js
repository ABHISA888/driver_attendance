const STORAGE_KEY = 'driverAttendanceApp_v1';

/**
 * Load application state from localStorage
 * @returns {Object} - { drivers, attendance, advances }
 */
export function loadState() {
  try {
    const serializedState = localStorage.getItem(STORAGE_KEY);
    if (serializedState === null) {
      return null;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    console.error('Error loading state:', err);
    return null;
  }
}

/**
 * Save application state to localStorage
 * @param {Object} state - { drivers, attendance, advances }
 */
export function saveState(state) {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, serializedState);
  } catch (err) {
    console.error('Error saving state:', err);
  }
}

/**
 * Clear all application data from localStorage
 */
export function clearState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Error clearing state:', err);
  }
}

/**
 * Export state as JSON for download
 * @param {Object} state
 * @returns {string}
 */
export function exportToJSON(state) {
  return JSON.stringify(state, null, 2);
}

/**
 * Import state from JSON string
 * @param {string} jsonString
 * @returns {Object|null}
 */
export function importFromJSON(jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch (err) {
    console.error('Error parsing JSON:', err);
    return null;
  }
}
