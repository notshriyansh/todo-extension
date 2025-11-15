Tab to Todo – Chrome Extension

Convert open tabs into a clean, sortable, synced “Read Later” task list. Includes reminders, notifications, dark/light mode, session export/import, and more.

Overview

Tab to Todo helps you convert browser tabs into organized todos.
Perfect for researchers, students, developers, or anyone who keeps too many tabs open.

This extension:

Saves all open tabs with one click

Lets you set reminders for individual tabs

Restores saved tabs anytime

Sorts and searches your saved sessions

Syncs across Chrome using chrome.storage.sync

Includes context-menu support (“Save this tab to Todo”)

Offers dark/light themes

Allows export/import of sessions

Sends Chrome notifications for reminders

Everything is built using Manifest V3 with background service workers.

Features
Core

Save all open tabs with one click

Restore all saved tabs

Delete individual items

Automatic timestamping for each saved tab

UI Enhancements

Dark/Light mode toggle

Search through saved tabs

Sort by:

Time saved

Title

Domain

Productivity Tools

Set reminders for each saved tab

Chrome notifications when reminders go off

Persistent alarms using service workers

☁️ Sync & Portability

Cloud sync across devices (chrome.storage.sync)

Export saved tabs as JSON

Import tab sessions from JSON

Convenience

Context menu option to save the current tab

Fully keyboard-accessible

Clean and responsive UI

 Project Structure
tab-to-todo/
 ├── manifest.json
 ├── popup.html
 ├── popup.css
 ├── popup.js
 ├── background.js
 └── icons/
      ├── icon16.png
      ├── icon48.png
      └── icon128.png

Installation (Local Development)

Clone/download this repository:

git clone https://github.com/your-username/tab-to-todo.git


Open Chrome and go to:

chrome://extensions/


Enable Developer Mode (top-right toggle).

Click Load unpacked.

Select the project folder:

tab-to-todo/


The extension will appear in your toolbar. Pin it for easy access.
