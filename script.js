// Adjust navigation header glass transparency on viewport shifts
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(3, 7, 12, 0.9)';
        header.style.boxShadow = '0 10px 30px -10px rgba(0,0,0,0.5)';
    } else {
        header.style.background = 'rgba(3, 7, 12, 0.75)';
        header.style.boxShadow = 'none';
    }
});

// Contact Dropdown Toggle System Click Management Controls
const menuBtn = document.getElementById('menuBtn');
const contactPanel = document.getElementById('contactPanel');

menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    contactPanel.classList.toggle('active');
});

// Auto close panel if a user clicks outside of the card area
document.addEventListener('click', (e) => {
    if (!contactPanel.contains(e.target) && !menuBtn.contains(e.target)) {
        contactPanel.classList.remove('active');
    }
});

// Dynamic IntersectionObserver for Entry Animations and Navigation State Capping
const sections = document.querySelectorAll('.fade-in-section');
const prevBtn = document.getElementById('prevSectionBtn');
const nextBtn = document.getElementById('nextSectionBtn');

let orderedSections = Array.from(sections);
let currentSectionIndex = 0;

const observerOptions = {
    root: null,
    threshold: 0.4, // Targeted section index locks when it fills 40% of standard frame
    rootMargin: "0px"
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            
            // Track structural indices strictly for our step button arrays
            currentSectionIndex = orderedSections.indexOf(entry.target);
            updateNavigationControlVisibility();
        }
    });
}, observerOptions);

sections.forEach(section => {
    sectionObserver.observe(section);
});

// Handle button visibility safely at extreme boundaries without displaying any page counts
function updateNavigationControlVisibility() {
    if (currentSectionIndex === 0) {
        prevBtn.classList.add('hidden-boundary');
    } else {
        prevBtn.classList.remove('hidden-boundary');
    }

    if (currentSectionIndex === orderedSections.length - 1) {
        nextBtn.classList.add('hidden-boundary');
    } else {
        nextBtn.classList.remove('hidden-boundary');
    }
}

// Previous and Next button click scrolling event execution
prevBtn.addEventListener('click', () => {
    if (currentSectionIndex > 0) {
        orderedSections[currentSectionIndex - 1].scrollIntoView({ behavior: 'smooth' });
    }
});

nextBtn.addEventListener('click', () => {
    if (currentSectionIndex < orderedSections.length - 1) {
        orderedSections[currentSectionIndex + 1].scrollIntoView({ behavior: 'smooth' });
    }
});