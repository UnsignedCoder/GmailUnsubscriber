// popup.js - The user interface logic

document.getElementById('unsubscribeAll').addEventListener('click', () => {
  // Tell the background script to start the process
  chrome.runtime.sendMessage({ action: "start" });
  updateButtonStates(true); // Immediately update UI
});

document.getElementById('stopUnsubscribe').addEventListener('click', () => {
  // Tell the background script to stop the process
  chrome.runtime.sendMessage({ action: "stop" });
  alert('Unsubscribe process will stop after the current item.');
});

/**
 * Updates the enabled/disabled state of the buttons.
 * @param {boolean} isRunning - Whether the unsubscribe process is active.
 */
function updateButtonStates(isRunning) {
  document.getElementById('unsubscribeAll').disabled = isRunning;
  document.getElementById('stopUnsubscribe').disabled = !isRunning;
}

/**
 * When the popup opens, ask the background script for the current state
 * and update the buttons accordingly.
 */
document.addEventListener('DOMContentLoaded', () => {
  chrome.runtime.sendMessage({ action: "getState" }, (response) => {
    if (response) {
      updateButtonStates(response.isRunning);
    } else {
      // If there's an error or background isn't ready, default to initial state
      updateButtonStates(false);
    }
  });
});

// Listen for messages from the background script to update the UI
chrome.runtime.onMessage.addListener((request) => {
  if (request.action === "processStopped") {
    updateButtonStates(false);
  }
});
