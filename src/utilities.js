
// src/utilities.js

/**
 * Returns a random integer between min and max (inclusive).
 * Example: randomInt(18, 26) -> 18..26
 */
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Basic temperature validation for this lab.
 * You can adjust the allowed range if your instructor prefers different bounds.
 */
function isValidTemperature(value, { min = 10, max = 35 } = {}) {
  if (typeof value !== 'number' || Number.isNaN(value)) return false;
  return value >= min && value <= max;
}

/** Title-case a string for nicer display */
function toTitleCase(str) {
  return String(str)
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map(w => w[0].toUpperCase() + w.slice(1))
    .join(' ');
}

module.exports = {
  randomInt,
  isValidTemperature,
  toTitleCase,
};
