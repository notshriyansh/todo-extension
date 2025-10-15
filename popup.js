const saveTabsBtn = document.getElementById("saveTabs");
const restoreTabsBtn = document.getElementById("restoreTabs");
const toggleThemeBtn = document.getElementById("toggleTheme");
const todoList = document.getElementById("todoList");
const searchInput = document.getElementById("searchInput");
const clearAllBtn = document.getElementById("clearAll");
const exportJSON = document.getElementById("exportJSON");
const importJSON = document.getElementById("importJSON");
const sortSelect = document.getElementById("sortSelect");

let currentTheme = "dark";

// Load theme
chrome.storage.local.get(["theme"], (res) => {
  currentTheme = res.theme || "dark";
  document.body.classList.toggle("light", currentTheme === "light");
});

// Toggle theme
toggleThemeBtn.onclick = () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";
  document.body.classList.toggle("light", currentTheme === "light");
  chrome.storage.local.set({ theme: currentTheme });
};

// Load saved tabs
function loadTabs(filter = "", sort = "time") {
  chrome.storage.sync.get(["savedTabs"], (res) => {
    let tabs = res.savedTabs || [];

    if (filter) {
      tabs = tabs.filter((t) =>
        t.title.toLowerCase().includes(filter.toLowerCase())
      );
    }

    tabs.sort((a, b) => {
      if (sort === "time") return b.time - a.time;
      if (sort === "title") return a.title.localeCompare(b.title);
      if (sort === "domain")
        return new URL(a.url).hostname.localeCompare(new URL(b.url).hostname);
    });

    todoList.innerHTML = "";

    tabs.forEach((tab, index) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = tab.url;
      a.textContent = tab.title;
      a.target = "_blank";
      a.style.color = "var(--accent)";

      const info = document.createElement("div");
      info.style.display = "flex";
      info.style.flexDirection = "column";
      info.style.gap = "2px";

      const time = document.createElement("small");
      time.textContent = new Date(tab.time).toLocaleString();

      const reminderInput = document.createElement("input");
      reminderInput.type = "datetime-local";
      reminderInput.value = tab.reminder
        ? new Date(tab.reminder).toISOString().slice(0, 16)
        : "";
      reminderInput.onchange = (e) => setReminder(index, e.target.value);

      const delBtn = document.createElement("button");
      delBtn.textContent = "❌";
      delBtn.onclick = () => deleteTab(index);

      info.appendChild(a);
      info.appendChild(time);
      info.appendChild(reminderInput);
      li.appendChild(info);
      li.appendChild(delBtn);
      todoList.appendChild(li);
    });
  });
}

// Save open tabs
saveTabsBtn.onclick = async () => {
  const tabs = await chrome.tabs.query({ currentWindow: true });
  const mapped = tabs.map((t) => ({
    title: t.title,
    url: t.url,
    time: Date.now(),
    reminder: null
  }));

  chrome.storage.sync.set({ savedTabs: mapped }, () => loadTabs());
};

// Restore tabs
restoreTabsBtn.onclick = () => {
  chrome.storage.sync.get(["savedTabs"], (res) => {
    (res.savedTabs || []).forEach((tab) =>
      chrome.tabs.create({ url: tab.url })
    );
  });
};

// Delete tab
function deleteTab(index) {
  chrome.storage.sync.get(["savedTabs"], (res) => {
    const tabs = res.savedTabs || [];
    tabs.splice(index, 1);
    chrome.storage.sync.set({ savedTabs: tabs }, () => loadTabs());
  });
}

// Set reminder
function setReminder(index, dateStr) {
  const reminderTime = new Date(dateStr).getTime();
  chrome.storage.sync.get(["savedTabs"], (res) => {
    const tabs = res.savedTabs || [];
    tabs[index].reminder = reminderTime;
    chrome.storage.sync.set({ savedTabs: tabs });

    const title = encodeURIComponent(tabs[index].title);
    chrome.alarms.create(`reminder_${title}`, {
      when: reminderTime
    });
  });
}

// Clear all
clearAllBtn.onclick = () => {
  chrome.storage.sync.remove("savedTabs", () => loadTabs());
};

// Export
exportJSON.onclick = () => {
  chrome.storage.sync.get(["savedTabs"], (res) => {
    const data =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(res.savedTabs, null, 2));
    const a = document.createElement("a");
    a.href = data;
    a.download = "tabs.json";
    a.click();
  });
};

// Import
importJSON.onclick = () => {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".json";
  input.onchange = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        chrome.storage.sync.set({ savedTabs: imported }, () => loadTabs());
      } catch {
        alert("Invalid JSON file");
      }
    };
    reader.readAsText(file);
  };
  input.click();
};

// Listeners
searchInput.oninput = (e) => loadTabs(e.target.value, sortSelect.value);
sortSelect.onchange = (e) => loadTabs(searchInput.value, e.target.value);

loadTabs();
