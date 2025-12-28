import { Readability } from '@mozilla/readability';

console.log('Article Text Extractor Content Script Loaded');

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'extract') {
        try {
            const documentClone = document.cloneNode(true);
            const article = new Readability(documentClone).parse();
            if (article) {
                sendResponse({ success: true, text: article.textContent, title: article.title });
            } else {
                sendResponse({ success: false, error: 'Could not parse article' });
            }
        } catch (error) {
            sendResponse({ success: false, error: error.message });
        }
    }
    return true; // Keep channel open for async response if needed (though we are synchronous here, it's good practice)
});
