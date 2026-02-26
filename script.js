// MirrorText - Text Flipping and Reversing

document.addEventListener('DOMContentLoaded', () => {
    const inputText = document.getElementById('input-text');
    const outputText = document.getElementById('output-text');
    const flipBtn = document.getElementById('flip-btn');
    const reverseBtn = document.getElementById('reverse-btn');
    const copyBtn = document.getElementById('copy-btn');
    const copyFeedback = document.getElementById('copy-feedback');

    let currentMode = null; // 'flipped' or 'reversed' or null

    // Flip text horizontally using CSS transform
    flipBtn.addEventListener('click', () => {
        const text = inputText.value.trim();
        if (!text) {
            showPlaceholder();
            return;
        }
        
        outputText.textContent = text;
        outputText.classList.remove('placeholder');
        outputText.classList.add('flipped');
        currentMode = 'flipped';
    });

    // Reverse text (character order)
    reverseBtn.addEventListener('click', () => {
        const text = inputText.value.trim();
        if (!text) {
            showPlaceholder();
            return;
        }
        
        const reversed = text.split('').reverse().join('');
        outputText.textContent = reversed;
        outputText.classList.remove('placeholder', 'flipped');
        currentMode = 'reversed';
    });

    // Copy result to clipboard
    copyBtn.addEventListener('click', async () => {
        const text = outputText.textContent;
        
        if (!text || outputText.classList.contains('placeholder')) {
            return;
        }

        try {
            // For flipped text, we copy the original text (since flipped is visual only)
            // For reversed text, we copy the reversed string
            const textToCopy = currentMode === 'flipped' 
                ? inputText.value.trim() 
                : text;
            
            await navigator.clipboard.writeText(textToCopy);
            showCopyFeedback();
        } catch (err) {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = currentMode === 'flipped' 
                ? inputText.value.trim() 
                : text;
            textArea.style.position = 'fixed';
            textArea.style.left = '-999999px';
            document.body.appendChild(textArea);
            textArea.select();
            
            try {
                document.execCommand('copy');
                showCopyFeedback();
            } catch (e) {
                console.error('Failed to copy:', e);
            }
            
            document.body.removeChild(textArea);
        }
    });

    // Update output when typing (if in flipped mode, keep flipped)
    inputText.addEventListener('input', () => {
        const text = inputText.value.trim();
        
        if (!text) {
            showPlaceholder();
            return;
        }

        if (currentMode === 'flipped') {
            outputText.textContent = text;
            outputText.classList.remove('placeholder');
            outputText.classList.add('flipped');
        } else if (currentMode === 'reversed') {
            outputText.textContent = text.split('').reverse().join('');
            outputText.classList.remove('placeholder');
        }
    });

    function showPlaceholder() {
        outputText.textContent = 'Your mirrored text will appear here...';
        outputText.classList.add('placeholder');
        outputText.classList.remove('flipped');
        currentMode = null;
    }

    function showCopyFeedback() {
        copyFeedback.classList.add('show');
        setTimeout(() => {
            copyFeedback.classList.remove('show');
        }, 2000);
    }
});
