
// src/rooms.js
const { randomInt, isValidTemperature, toTitleCase } = require('./utilities');

// Module-scoped in-memory store (array of room objects)
const rooms = [];

/** Normalize name for case-insensitive matching */
function normalizeName(name) {
  return String(name).trim().toLowerCase();
}

/** Find a room by name (case-insensitive) */
function findRoomByName(name) {
  const key = normalizeName(name);
  return rooms.find(r => normalizeName(r.name) === key);
}

/** Add a new room with light off and random temperature 18-26°C */
function addRoom(name) {
  if (!name || !String(name).trim()) {
    return { ok: false, message: 'Room name cannot be empty.' };
  }
  const existing = findRoomByName(name);
  if (existing) {
    return { ok: false, message: `Room "${toTitleCase(name)}" already exists.` };
  }
  const room = {
    name: toTitleCase(name),
    lightOn: false,
    temperature: randomInt(18, 26),
  };
  rooms.push(room);
  return { ok: true, message: `${room.name} has been added.`, room };
}

/** Toggle light on/off for a room */
function toggleLight(name) {
  const room = findRoomByName(name);
  if (!room) return { ok: false, message: `Room "${name}" was not found.` };
  room.lightOn = !room.lightOn;
  return {
    ok: true,
    message: `${room.name} light is now ${room.lightOn ? 'On' : 'Off'}.`,
    room,
  };
}

/** Set temperature for a room (validates range) */
function setTemperature(name, temp) {
  const room = findRoomByName(name);
  if (!room) return { ok: false, message: `Room "${name}" was not found.` };

  const numeric = Number(temp);
  if (!isValidTemperature(numeric)) {
    return {
      ok: false,
      message: 'Invalid temperature. Please enter a number between 10 and 35.',
    };
  }
  room.temperature = Math.round(numeric); // round to nearest degree
  return {
    ok: true,
    message: `${room.name} temperature is now ${room.temperature}°C.`,
    room,
  };
}

/** Turn off all lights */
function turnOffAllLights() {
  rooms.forEach(r => { r.lightOn = false; });
  return { ok: true, message: 'All lights have been turned Off.' };
}

/** Get a copy of all rooms (to display) */
function getRooms() {
  // return a shallow copy so callers don’t accidentally mutate our array
  return rooms.slice();
}

module.exports = {
  addRoom,
  toggleLight,
  setTemperature,
  turnOffAllLights,
  getRooms,
};
