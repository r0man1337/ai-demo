chrome.runtime.onInstalled.addListener(() => {
    console.log('AI Demo Extension installed');
    
    chrome.storage.sync.set({
        extensionEnabled: true,
        installDate: Date.now()
    });
});

chrome.action.onClicked.addListener((tab) => {
    chrome.tabs.sendMessage(tab.id, {
        action: 'toggleExtension'
    });
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    switch (request.action) {
        case 'getStorageData':
            chrome.storage.sync.get(null, (data) => {
                sendResponse(data);
            });
            return true;
            
        case 'setStorageData':
            chrome.storage.sync.set(request.data, () => {
                sendResponse({ success: true });
            });
            return true;
            
        case 'logActivity':
            console.log(`Extension activity: ${request.message}`, request.data);
            sendResponse({ logged: true });
            return true;
            
        default:
            sendResponse({ error: 'Unknown action' });
    }
});

chrome.tabs.onActivated.addListener(async (activeInfo) => {
    try {
        const tab = await chrome.tabs.get(activeInfo.tabId);
        console.log('Tab activated:', tab.url);
    } catch (error) {
        console.error('Error getting tab info:', error);
    }
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.status === 'complete' && tab.url) {
        console.log('Page loaded:', tab.url);
    }
});
