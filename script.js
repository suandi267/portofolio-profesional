document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const name = document.getElementById('name').value;
            alert(`Terima kasih, ${name}! Pesan Anda telah diterima.`);
            contactForm.reset();
        });
    }

    const textArray = ["Pengembang Web.", "Desainer UI/UX.", "Penulis Kode.", "Freelancer."];
    let textIndex = 0;
    let charIndex = 0;
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000;
    const highlightElement = document.querySelector('.highlight');

    function type() {
        if (charIndex < textArray[textIndex].length) {
            highlightElement.textContent += textArray[textIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            highlightElement.textContent = textArray[textIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            textIndex++;
            if (textIndex >= textArray.length) textIndex = 0;
            setTimeout(type, typingDelay + 500);
        }
    }

    if (highlightElement) {
        highlightElement.textContent = "";
        setTimeout(type, 1000);
    }
});