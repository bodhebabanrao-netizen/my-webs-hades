document.addEventListener('DOMContentLoaded', function() {
    console.log('Scuderia Amore initialized.');

    // 1. Envelope Animation Logic (messages.html)
    const envelope = document.getElementById('envelope');
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const msgDisplay = document.getElementById('msg-display');

    if (envelopeWrapper && envelope) {
        envelopeWrapper.addEventListener('click', function() {
            envelope.classList.toggle('open');
        });

        // Decode message and styles from URL
        const urlParams = new URLSearchParams(window.location.search);
        const encodedMsg = urlParams.get('m');
        const customColor = urlParams.get('c');
        const customRadius = urlParams.get('r');

        if (customColor) {
            document.documentElement.style.setProperty('--env-color', '#' + customColor);
        }
        if (customRadius) {
            document.documentElement.style.setProperty('--env-radius', customRadius + 'px');
        }

        if (encodedMsg && msgDisplay) {
            try {
                const decodedMsg = decodeURIComponent(escape(atob(encodedMsg)));
                msgDisplay.textContent = decodedMsg;
            } catch (e) {
                console.error('Failed to decode message:', e);
                msgDisplay.textContent = "Oops! This message seems to be encrypted or corrupted. ❤️";
            }
        }
    }

    // 2. Compose Logic (compose.html)
    const messageInput = document.getElementById('message-input');
    const colorPicker = document.getElementById('env-color-picker');
    const radiusSlider = document.getElementById('env-radius-slider');
    const generateBtn = document.getElementById('generate-btn');
    const linkArea = document.getElementById('link-area');
    const linkDisplay = document.getElementById('link-display');
    const copyBtn = document.getElementById('copy-btn');

    if (generateBtn && messageInput && linkArea && linkDisplay) {
        generateBtn.addEventListener('click', function() {
            const msg = messageInput.value.trim();
            if (!msg) {
                alert('Please write a message first! ❤️');
                return;
            }

            const encoded = btoa(unescape(encodeURIComponent(msg)));
            const color = colorPicker ? colorPicker.value.substring(1) : 'ff2800';
            const radius = radiusSlider ? radiusSlider.value : '10';

            const baseUrl = window.location.origin + window.location.pathname.replace('compose.html', 'messages.html');
            const fullUrl = `${baseUrl}?m=${encoded}&c=${color}&r=${radius}`;

            linkDisplay.textContent = fullUrl;
            linkArea.style.display = 'block';
            linkArea.scrollIntoView({ behavior: 'smooth' });
        });
    }

    if (copyBtn && linkDisplay) {
        copyBtn.addEventListener('click', function() {
            const textToCopy = linkDisplay.textContent;
            navigator.clipboard.writeText(textToCopy).then(() => {
                const originalText = copyBtn.textContent;
                copyBtn.textContent = 'Copied!';
                setTimeout(() => {
                    copyBtn.textContent = originalText;
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy:', err);
            });
        });
    }
});
