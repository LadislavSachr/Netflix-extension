const button = document.getElementById("button");

// gets our current status and changes button values based on that
chrome.storage.local.get("enabled", ({ enabled }) => {
  button.textContent = enabled ? "Turn OFF!" : "Turn ON!";
});

// onClick function that switches status of storage variable and updates button values
function switchStatus()
{
    chrome.storage.local.get("enabled", ({ enabled }) => {
        chrome.storage.local.set({ enabled: !enabled });
        button.textContent = !enabled ? "Turn OFF!" : "Turn ON!";
    })
}

// button listener
button.addEventListener("click", switchStatus)