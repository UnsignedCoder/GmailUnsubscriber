// background.js - The central communication hub

// Initialize the state when the extension is installed or updated
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ isRunning: false, stopRequested: false });
});

// This is the function that will be injected into the page.
async function unsubscribeAll() {
  // A helper function to create a delay.
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

  async function processUnsubscribe() {
    const { stopRequested } = await chrome.storage.local.get('stopRequested');
    if (stopRequested) {
      chrome.runtime.sendMessage({ action: "processStopped" });
      return;
    }

    const unsubscribeButtons = Array.from(document.querySelectorAll('button'))
      .filter(btn => btn.textContent === 'Unsubscribe' && !btn.closest('[role="alertdialog"]'));

    if (unsubscribeButtons.length === 0) {
      alert('Finished unsubscribing from all mailing lists.');
      chrome.runtime.sendMessage({ action: "processStopped" });
      return;
    }

    unsubscribeButtons[0].click();
    await sleep(500); // Wait for dialog

    const dialog = document.querySelector('[role="alertdialog"]');
    if (dialog) {
      const confirmButton = Array.from(dialog.querySelectorAll('button'))
        .find(btn => btn.textContent === 'Unsubscribe' || btn.textContent === 'Block instead');
      if (confirmButton) {
        confirmButton.click();
      }
    }

    await sleep(1000); // Wait for UI to update
    processUnsubscribe(); // Process next
  }
  processUnsubscribe();
}

// Listen for messages from the popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "start") {
    chrome.storage.local.set({ isRunning: true, stopRequested: false }).then(() => {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]) {
          chrome.scripting.executeScript({
            target: { tabId: tabs[0].id },
            function: unsubscribeAll
          });
        }
      });
    });
  } else if (request.action === "stop") {
    chrome.storage.local.set({ stopRequested: true });
  } else if (request.action === "processStopped") {
    chrome.storage.local.set({ isRunning: false, stopRequested: false });
  } else if (request.action === "getState") {
    chrome.storage.local.get(['isRunning', 'stopRequested']).then(sendResponse);
    return true; // Indicates that the response is sent asynchronously
  }
});
