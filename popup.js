document.addEventListener('DOMContentLoaded', function() {
    const actionBtn = document.getElementById('actionBtn');
    const settingsBtn = document.getElementById('settingsBtn');
    const currentTabElement = document.getElementById('currentTab');
    const apiKeyInput = document.getElementById('apiKeyInput');
    const saveApiKeyBtn = document.getElementById('saveApiKey');
    const apiKeyStatus = document.getElementById('apiKeyStatus');
    const customPromptInput = document.getElementById('customPrompt');
    const savePromptBtn = document.getElementById('savePrompt');

    chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
        if (tabs[0]) {
            const url = new URL(tabs[0].url);
            currentTabElement.textContent = url.hostname;
        }
    });

    chrome.storage.sync.get(['deepseekApiKey', 'customPrompt'], function(result) {
        if (result.deepseekApiKey) {
            apiKeyStatus.textContent = 'Configured';
            apiKeyStatus.classList.add('configured');
            apiKeyInput.placeholder = 'API Key configured (hidden)';
        }
        if (result.customPrompt) {
            customPromptInput.value = result.customPrompt;
        }
    });

    actionBtn.addEventListener('click', function() {
        chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
            chrome.tabs.sendMessage(tabs[0].id, {
                action: 'executeAction'
            });
        });

        actionBtn.textContent = 'Action Executed!';
        actionBtn.style.background = '#4ade80';
        actionBtn.style.color = 'white';
        
        setTimeout(() => {
            actionBtn.textContent = 'Execute Action';
            actionBtn.style.background = 'white';
            actionBtn.style.color = '#667eea';
        }, 2000);
    });

    settingsBtn.addEventListener('click', function() {
        chrome.storage.sync.get(['extensionEnabled'], function(result) {
            const enabled = result.extensionEnabled !== false;
            chrome.storage.sync.set({ extensionEnabled: !enabled });
            
            settingsBtn.textContent = enabled ? 'Enable Extension' : 'Disable Extension';
            
            setTimeout(() => {
                settingsBtn.textContent = 'Settings';
            }, 2000);
        });
    });

    saveApiKeyBtn.addEventListener('click', function() {
        const apiKey = apiKeyInput.value.trim();
        
        if (!apiKey) {
            apiKeyStatus.textContent = 'Enter API key';
            apiKeyStatus.classList.remove('configured');
            return;
        }

        if (!apiKey.startsWith('sk-')) {
            apiKeyStatus.textContent = 'Invalid key format';
            apiKeyStatus.classList.remove('configured');
            return;
        }

        chrome.storage.sync.set({ deepseekApiKey: apiKey }, function() {
            apiKeyStatus.textContent = 'Configured';
            apiKeyStatus.classList.add('configured');
            apiKeyInput.value = '';
            apiKeyInput.placeholder = 'API Key configured (hidden)';
            
            saveApiKeyBtn.textContent = 'Saved!';
            saveApiKeyBtn.style.background = 'rgba(74, 222, 128, 0.3)';
            
            setTimeout(() => {
                saveApiKeyBtn.textContent = 'Save';
                saveApiKeyBtn.style.background = 'rgba(255, 255, 255, 0.2)';
            }, 2000);
        });
    });

    apiKeyInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            saveApiKeyBtn.click();
        }
    });

    savePromptBtn.addEventListener('click', function() {
        const prompt = customPromptInput.value.trim();
        
        chrome.storage.sync.set({ customPrompt: prompt }, function() {
            savePromptBtn.textContent = 'Saved!';
            savePromptBtn.style.background = 'rgba(74, 222, 128, 0.3)';
            
            setTimeout(() => {
                savePromptBtn.textContent = 'Save Prompt';
                savePromptBtn.style.background = 'rgba(255, 255, 255, 0.2)';
            }, 2000);
        });
    });

    customPromptInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            savePromptBtn.click();
        }
    });
});
