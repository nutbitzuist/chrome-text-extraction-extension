document.getElementById('extractBtn').addEventListener('click', async () => {
    const status = document.getElementById('status');
    const output = document.getElementById('output');
    const copyBtn = document.getElementById('copyBtn');

    status.textContent = 'Extracting...';
    output.value = '';
    copyBtn.style.display = 'none';

    try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

        if (!tab) {
            status.textContent = 'No active tab found.';
            return;
        }

        chrome.tabs.sendMessage(tab.id, { action: 'extract' }, (response) => {
            if (chrome.runtime.lastError) {
                status.textContent = 'Error: ' + chrome.runtime.lastError.message + '. Try reloading the page.';
                return;
            }

            if (response && response.success) {
                status.textContent = `Extracted: ${response.title}`;
                output.value = response.text;
                copyBtn.style.display = 'block';
            } else {
                status.textContent = 'Failed to extract text: ' + (response ? response.error : 'Unknown error');
            }
        });
    } catch (err) {
        status.textContent = 'Error: ' + err.message;
    }
});

document.getElementById('copyBtn').addEventListener('click', () => {
    const output = document.getElementById('output');
    output.select();
    document.execCommand('copy');
    const copyBtn = document.getElementById('copyBtn');
    const originalText = copyBtn.textContent;
    copyBtn.textContent = 'Copied!';
    setTimeout(() => {
        copyBtn.textContent = originalText;
    }, 2000);
});
