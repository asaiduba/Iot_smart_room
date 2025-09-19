

/**
 * Configure prompt-sync
 * - sigint: true allows Ctrl+C to stop the program gracefully
 */
import createPrompt from "prompt-sync";
const prompt = createPrompt({ sigint: true });
export default prompt;

/** Show the main menu and return the user's choice as string */
function showMenu() {
  console.clear();
  console.log('Smart Room Setup Assistant');
  console.log('1. Add Room');
  console.log('2. Toggle Light');
  console.log('3. Set Temperature');
  console.log('4. Display Rooms');
  console.log('5. Turn Off All Lights');
  console.log('6. Exit');
  const choice = prompt('Enter your choice: ').trim();
  return choice;
}

/** Prompt for a room name (ensures non-empty) */
function promptRoomName(message = 'Enter room name: ') {
  while (true) {
    const input = prompt(message).trim();
    if (input.length > 0) return input;
    console.log('Room name cannot be empty. Try again.');
  }
}

/** Prompt for a temperature (returns a Number; no range check here) */
function promptTemperature(message = 'Enter new temperature (°C): ') {
  while (true) {
    const raw = prompt(message).trim();
    const num = Number(raw);
    if (!Number.isNaN(num)) return num;
    console.log('Please enter a valid number (e.g., 24).');
  }
}

/** Pause until user presses Enter (useful after actions) */
function pause() {
  prompt('Press Enter to continue...');
}

module.exports = {
  showMenu,
  promptRoomName,
  promptTemperature,
  pause,
};
