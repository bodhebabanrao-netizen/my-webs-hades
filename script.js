document.addEventListener('DOMContentLoaded', function() {
    console.log('Special note website loaded!');

    // Envelope Logic
    const envelope = document.getElementById('envelope');
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const msgDisplay = document.getElementById('msg-display');
    const userInput = document.getElementById('user-msg-input');

    if (envelopeWrapper && envelope) {
        envelopeWrapper.addEventListener('click', function() {
            envelope.classList.toggle('open');
        });
    }

    if (userInput && msgDisplay) {
        userInput.addEventListener('input', function() {
            msgDisplay.textContent = userInput.value || "Your message will appear here...";
        });
    }

    // Customization Logic
    const colorPicker = document.getElementById('env-color-picker');
    const radiusSlider = document.getElementById('env-radius-slider');

    if (colorPicker) {
        colorPicker.addEventListener('input', function() {
            document.documentElement.style.setProperty('--env-color', colorPicker.value);
        });
    }

    if (radiusSlider) {
        radiusSlider.addEventListener('input', function() {
            document.documentElement.style.setProperty('--env-radius', radiusSlider.value + 'px');
        });
    }

    // Legacy support for index.html button if it exists
    const revealBtn = document.getElementById('reveal-btn');
    const secretNote = document.getElementById('secret-note');
    if (revealBtn && secretNote) {
        revealBtn.addEventListener('click', function() {
            secretNote.style.display = secretNote.style.display === 'none' ? 'block' : 'none';
        });
    }
});
