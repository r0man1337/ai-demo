let extensionEnabled = true;
let isInitialized = false;

function initializeExtension() {
    if (isInitialized) return;
    
    console.log('AI Demo Extension content script loaded');
    isInitialized = true;
    
    chrome.storage.sync.get(['extensionEnabled'], (result) => {
        extensionEnabled = result.extensionEnabled !== false;
    });
    
    setupKeyboardListener();
}

function getSelectedText() {
    const selection = window.getSelection();
    return selection.toString().trim();
}

async function sendToDeepSeek(text, showModal = true) {
    try {
        if (showModal) {
            showLoadingModal();
        }
        
        const result = await chrome.storage.sync.get(['deepseekApiKey', 'customPrompt']);
        const apiKey = result.deepseekApiKey;
        const customPrompt = result.customPrompt || 'Analyze and explain this text:';
        
        if (!apiKey) {
            if (showModal) {
                updateModalWithError('DeepSeek API key not configured. Please set it in the extension popup.');
            } else {
                showNotification('DeepSeek API key not configured. Set it in the popup.', 'info');
            }
            return null;
        }
        
        const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'deepseek-chat',
                messages: [
                    {
                        role: 'user',
                        content: `${customPrompt} "${text}"`
                    }
                ],
                max_tokens: 500,
                temperature: 0.7
            })
        });
        
        if (!response.ok) {
            const error = await response.json();
            const errorMessage = error.error?.message || `API request failed: ${response.status}`;
            throw new Error(errorMessage);
        }
        
        const data = await response.json();
        const aiResponse = data.choices[0]?.message?.content;
        
        if (aiResponse) {
            if (showModal) {
                updateModalWithResponse(aiResponse);
            } else {
                showNotification('DeepSeek response received!', 'success');
            }
            
            chrome.runtime.sendMessage({
                action: 'logActivity',
                message: 'DeepSeek API request completed',
                data: { 
                    originalText: text,
                    response: aiResponse,
                    url: window.location.href 
                }
            });
            
            return aiResponse;
        } else {
            throw new Error('No response from DeepSeek');
        }
        
    } catch (error) {
        console.error('DeepSeek API error:', error);
        if (showModal) {
            updateModalWithError(error.message);
        } else {
            showNotification(`DeepSeek Error: ${error.message}`, 'info');
        }
        return null;
    }
}

function showLoadingModal() {
    const modal = document.createElement('div');
    modal.id = 'openai-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        z-index: 10001;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(5px);
    `;
    
    const content = document.createElement('div');
    content.id = 'modal-content';
    content.style.cssText = `
        background: white;
        border-radius: 12px;
        padding: 24px;
        max-width: 600px;
        max-height: 70vh;
        overflow-y: auto;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        position: relative;
        min-width: 400px;
    `;
    
    const header = document.createElement('div');
    header.style.cssText = `
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 16px;
        padding-bottom: 12px;
        border-bottom: 1px solid #e5e7eb;
    `;
    
    const title = document.createElement('h3');
    title.id = 'modal-title';
    title.textContent = 'Processing...';
    title.style.cssText = `
        margin: 0;
        color: #667eea;
        font-size: 18px;
        font-weight: 600;
    `;
    
    const closeBtn = document.createElement('button');
    closeBtn.textContent = '×';
    closeBtn.style.cssText = `
        background: none;
        border: none;
        font-size: 24px;
        cursor: pointer;
        color: #9ca3af;
        padding: 0;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 6px;
        transition: all 0.2s ease;
    `;
    
    closeBtn.onmouseover = () => {
        closeBtn.style.background = '#f3f4f6';
        closeBtn.style.color = '#374151';
    };
    
    closeBtn.onmouseout = () => {
        closeBtn.style.background = 'none';
        closeBtn.style.color = '#9ca3af';
    };
    
    const bodyDiv = document.createElement('div');
    bodyDiv.id = 'modal-body';
    bodyDiv.style.cssText = `
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 100px;
    `;
    
    const loader = document.createElement('div');
    loader.id = 'loader';
    loader.style.cssText = `
        width: 40px;
        height: 40px;
        border: 4px solid #f3f4f6;
        border-top: 4px solid #667eea;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin-bottom: 16px;
    `;
    
    const loadingText = document.createElement('p');
    loadingText.textContent = 'Sending request to DeepSeek...';
    loadingText.style.cssText = `
        color: #6b7280;
        margin: 0;
        font-size: 14px;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    closeBtn.onclick = () => {
        document.body.removeChild(modal);
        document.head.removeChild(style);
    };
    
    modal.onclick = (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
            document.head.removeChild(style);
        }
    };
    
    bodyDiv.appendChild(loader);
    bodyDiv.appendChild(loadingText);
    header.appendChild(title);
    header.appendChild(closeBtn);
    content.appendChild(header);
    content.appendChild(bodyDiv);
    modal.appendChild(content);
    document.body.appendChild(modal);
    
    return modal;
}

function updateModalWithResponse(response) {
    const modal = document.getElementById('openai-modal');
    if (!modal) return;
    
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-body');
    
    if (title) {
        title.textContent = 'DeepSeek Response';
    }
    
    if (body) {
        body.style.cssText = `
            color: #374151;
            line-height: 1.6;
            font-size: 14px;
            white-space: pre-wrap;
            text-align: left;
            min-height: auto;
        `;
        body.textContent = response;
    }
}

function updateModalWithError(error) {
    const modal = document.getElementById('openai-modal');
    if (!modal) return;
    
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-body');
    
    if (title) {
        title.textContent = 'Error';
        title.style.color = '#ef4444';
    }
    
    if (body) {
        body.style.cssText = `
            color: #ef4444;
            line-height: 1.6;
            font-size: 14px;
            text-align: center;
            min-height: auto;
        `;
        body.innerHTML = `
            <div style="margin-bottom: 12px;">❌</div>
            <div>${error}</div>
        `;
    }
}

function setupKeyboardListener() {
    console.log('Setting up keyboard listener for backtick key');
    
    document.addEventListener('keydown', (event) => {
        console.log('Key pressed:', event.key, 'Extension enabled:', extensionEnabled);
        
        if (!extensionEnabled) {
            console.log('Extension is disabled, ignoring key press');
            return;
        }
        
        if (event.key === '`' && !event.ctrlKey && !event.metaKey && !event.altKey) {
            console.log('Backtick key detected for DeepSeek request!');
            event.preventDefault();
            
            const selectedText = getSelectedText();
            console.log('Selected text:', selectedText);
            
            if (selectedText) {
                sendToDeepSeek(selectedText, true);
            } else {
                showNotification('No text selected for DeepSeek analysis', 'info');
            }
        }
        
        if (event.key === '`' && (event.ctrlKey || event.metaKey) && !event.altKey) {
            console.log('Ctrl/Cmd + Backtick key detected for simple alert!');
            event.preventDefault();
            
            const selectedText = getSelectedText();
            console.log('Selected text for alert:', selectedText);
            
            if (selectedText) {
                alert(selectedText);
                showNotification(`Selected text alerted: "${selectedText.substring(0, 30)}${selectedText.length > 30 ? '...' : ''}"`, 'success');
                
                chrome.runtime.sendMessage({
                    action: 'logActivity',
                    message: 'Selected text alerted',
                    data: { 
                        text: selectedText,
                        url: window.location.href 
                    }
                });
            } else {
                showNotification('No text selected', 'info');
            }
        }
    });
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4ade80' : '#667eea'};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        font-size: 14px;
        font-weight: 500;
        transition: all 0.3s ease;
        backdrop-filter: blur(10px);
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function highlightElements() {
    if (!extensionEnabled) return;
    
    const elements = document.querySelectorAll('button, a, input[type="submit"]');
    elements.forEach(element => {
        element.style.outline = '2px solid #667eea';
        element.style.outlineOffset = '2px';
    });
    
    setTimeout(() => {
        elements.forEach(element => {
            element.style.outline = '';
            element.style.outlineOffset = '';
        });
    }, 2000);
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    switch (request.action) {
        case 'executeAction':
            if (extensionEnabled) {
                highlightElements();
                showNotification('Action executed successfully!', 'success');
                chrome.runtime.sendMessage({
                    action: 'logActivity',
                    message: 'Action executed',
                    data: { url: window.location.href }
                });
            } else {
                showNotification('Extension is disabled');
            }
            sendResponse({ success: true });
            break;
            
        case 'toggleExtension':
            extensionEnabled = !extensionEnabled;
            chrome.storage.sync.set({ extensionEnabled });
            showNotification(
                extensionEnabled ? 'Extension enabled' : 'Extension disabled',
                extensionEnabled ? 'success' : 'info'
            );
            sendResponse({ enabled: extensionEnabled });
            break;
            
        default:
            sendResponse({ error: 'Unknown action' });
    }
});

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeExtension);
} else {
    initializeExtension();
}
