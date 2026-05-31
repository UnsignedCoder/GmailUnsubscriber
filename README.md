# Gmail Unsubscriber Chrome Extension

A simple but powerful Chrome extension to automate the process of unsubscribing from mailing lists on Gmail's "Manage subscriptions" page.

## Features

-   **One-Click Unsubscribe All**: Click the "Unsubscribe All" button in the extension popup to automatically work through every subscription on the page.
-   **Smart Dialog Handling**: Automatically detects and clicks the correct confirmation button, whether it's "Unsubscribe" or "Block instead".
-   **Stop Functionality**: A "Stop" button allows you to gracefully halt the process at any time.
-   **Clean & Simple UI**: A minimal popup with a clear purpose and styled buttons for a modern look.

## How to Install and Use

Since this is not on the Chrome Web Store, you need to load it as an unpacked extension.

1.  **Download or Clone**: Get the code onto your local machine.
2.  **Open Chrome Extensions**: Navigate to `chrome://extensions` in your Chrome browser.
3.  **Enable Developer Mode**: In the top-right corner, toggle the "Developer mode" switch on.
4.  **Load the Extension**:
    *   Click the **Load unpacked** button.
    *   In the file dialog, select the folder where you saved the extension files (the folder containing `manifest.json`).
5.  **Done!**: The "Gmail Unsubscriber" extension will now appear in your list of extensions and be ready to use.

## Usage

1.  Navigate to your Gmail account.
2.  In the left-hand menu, find and click on **Manage subscriptions**.
3.  Click the extension's icon in your Chrome toolbar (it might be behind the puzzle piece icon).
4.  Click the **Unsubscribe All** button to start the process.
5.  Click the **Stop** button if you need to interrupt it.

---
Built with Manifest V3.