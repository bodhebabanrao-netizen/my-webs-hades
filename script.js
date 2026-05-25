document.addEventListener('DOMContentLoaded', function() {
    console.log('Special note website loaded!');

    const revealBtn = document.getElementById('reveal-btn');
    const secretNote = document.getElementById('secret-note');

    if (revealBtn && secretNote) {
        revealBtn.addEventListener('click', function() {
            if (secretNote.style.display === 'none') {
                secretNote.style.display = 'block';
                revealBtn.textContent = 'Message Revealed! ❤️';
                revealBtn.style.backgroundColor = '#ff4d6d';
            } else {
                secretNote.style.display = 'none';
                revealBtn.textContent = 'Click to reveal my heart';
                revealBtn.style.backgroundColor = '#ff758f';
            }
        });
    }
});
