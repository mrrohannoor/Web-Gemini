// =======================================
// Dynamic Target Motion Engine
// =======================================
const cursor = document.querySelector('.custom-cursor');

let mouseX = 0, mouseY = 0; 
let cursorX = 0, cursorY = 0; 

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.classList.remove('hidden');
});

const animateCursor = () => {
    cursorX += (mouseX - cursorX) * 0.14; 
    cursorY += (mouseY - cursorY) * 0.14;

    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;

    requestAnimationFrame(animateCursor);
};
animateCursor();

document.addEventListener('mouseleave', () => cursor.classList.add('hidden'));
document.addEventListener('mouseenter', () => cursor.classList.remove('hidden'));

const refreshHoverTriggers = () => {
    const hoverElements = document.querySelectorAll('a, button, .stats-card, .mission-card, .contact-card-link');
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
        element.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
    });
};
refreshHoverTriggers();

// =======================================
// Scroll Smooth Reveal Engine
// =======================================
const revealSections = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
    const triggerBottom = (window.innerHeight / 5) * 4;
    revealSections.forEach(section => {
        if (section.getBoundingClientRect().top < triggerBottom) {
            section.classList.add('active');
        } else {
            section.classList.remove('active');
        }
    });
};
window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

// Active nav highlighter
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        if (pageYOffset >= (section.offsetTop - 160)) {
            current = section.getAttribute('id');
        }
    });
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').includes(current)) {
            item.classList.add('active');
        }
    });
});