chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "dobby-helper",
    title: "Ask Dobby: Summarize/Reword/Translate/Analyze",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "dobby-helper") {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["content.js"]
    });

    chrome.tabs.sendMessage(tab.id, {
      action: "showPopup",
      selectedText: info.selectionText
    });
  }
});
