chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "saveTabToTodo",
    title: "Save this tab to Todo",
    contexts: ["page"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "saveTabToTodo") {
    const savedTab = {
      title: tab.title,
      url: tab.url,
      time: Date.now(),
      reminder: null
    };
    chrome.storage.sync.get(["savedTabs"], (result) => {
      const tabs = result.savedTabs || [];
      tabs.push(savedTab);
      chrome.storage.sync.set({ savedTabs: tabs });
    });
  }
});

// Notification trigger
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name.startsWith("reminder_")) {
    const title = alarm.name.split("reminder_")[1];
    chrome.notifications.create({
      type: "basic",
      iconUrl: "icons/icon48.png",
      title: "Tab Reminder ⏰",
      message: `Time to check: ${decodeURIComponent(title)}`
    });
  }
});
