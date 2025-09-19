import prompt from "./prompt.js"
// src/index.js
const {
  showMenu,
  promptRoomName,
  promptTemperature,
  pause,
} = require('./prompt');

const {
  addRoom,
  toggleLight,
  setTemperature,
  turnOffAllLights,
  getRooms,
} = require('./rooms');

function displayRooms() {
  const rooms = getRooms();
  if (rooms.length === 0) {
    console.log('No rooms yet. Use "Add Room" to create one.');
    return;
  }
  rooms.forEach(r => {
    const line = `Room: ${r.name}, Light: ${r.lightOn ? 'On' : 'Off'}, Temperature: ${r.temperature}°C`;
    console.log(line);
  });
}

function main() {
  while (true) {
    const choice = showMenu();

    switch (choice) {
      case '1': {
        const name = promptRoomName('Enter room name: ');
        const result = addRoom(name);
        console.log(result.message);
        pause();
        break;
      }
      case '2': {
        const name = promptRoomName('Enter room name to toggle light: ');
        const result = toggleLight(name);
        console.log(result.message);
        pause();
        break;
      }
      case '3': {
        const name = promptRoomName('Enter room name to set temperature: ');
        const temperature = promptTemperature('Enter new temperature (°C): ');
        const result = setTemperature(name, temperature);
        console.log(result.message);
        pause();
        break;
      }
      case '4': {
        displayRooms();
        pause();
        break;
      }
      case '5': {
        const result = turnOffAllLights();
        console.log(result.message);
        pause();
        break;
      }
      case '6': {
        console.log('Goodbye!');
        process.exit(0);
        break;
      }
      default: {
        console.log('Invalid choice. Please enter a number 1-6.');
        pause();
      }
    }
  }
}

// Start the program
main();

