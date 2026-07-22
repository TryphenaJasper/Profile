const typingEl = document.getElementById("typing");

const phrases = [
    "Computer Science Engineering Student ",
    "Aspiring Software Developer ",
    "Frontend Enthusiast ",
    "C/C++ Developer"
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingEl.textContent = currentPhrase.substring(0, charIndex);

    let typingSpeed = isDeleting ? 40 : 90;

    if (!isDeleting && charIndex === currentPhrase.length) {
        typingSpeed = 1800; // pause at full phrase
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingSpeed = 400; // pause before next phrase
    }

    setTimeout(typeLoop, typingSpeed);
}

document.addEventListener("DOMContentLoaded", () => {
    if (typingEl) {
        typeLoop();
    }
});