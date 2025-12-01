// --- Mobile Navigation ---
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li');

burger.addEventListener('click', () => {
    // Toggle Nav
    nav.classList.toggle('nav-active');
    
    // Burger Animation
    burger.classList.toggle('toggle');
});

// --- Close menu when a link is clicked ---
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('nav-active');
        burger.classList.remove('toggle');
    });
});

// --- Advanced Typing Effect ---
const typingText = document.querySelector('.typing-text');
const words = ["Robotics Engineer", "Full Stack Developer", "Tech Innovator", "Problem Solver"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typeEffect = () => {
    const currentWord = words[wordIndex];
    const currentChars = currentWord.substring(0, charIndex);
    
    typingText.textContent = currentChars;

    if (!isDeleting && charIndex < currentWord.length) {
        // If typing
        charIndex++;
        setTimeout(typeEffect, 100);
    } else if (isDeleting && charIndex > 0) {
        // If deleting
        charIndex--;
        setTimeout(typeEffect, 50);
    } else {
        // If word finished typing
        if(!isDeleting) {
            isDeleting = true;
            setTimeout(typeEffect, 2000); // Pause before deleting
        } else {
            // If word finished deleting
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(typeEffect, 500); // Pause before typing next
        }
    }
}
typeEffect();

// --- Scroll Reveal Animation (Intersection Observer) ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        } else {
            // Optional: Remove this else block if you want elements to stay visible once revealed
            // entry.target.classList.remove('show'); 
        }
    });
});

const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));