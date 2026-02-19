// Change navbar appearance on scroll
window.addEventListener("scroll", () => {
    const navbar = document.getElementById("navbar");
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// Scroll Reveal Effect
const revealElements = document.querySelectorAll(".reveal");
const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.9;
    revealElements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < triggerBottom) {
            el.classList.add("show");
        }
    });
};
window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // Initial check

// Active Link Highlighting
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section, header");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 150) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }
    });
});

// Dark Mode Toggle Logic
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

themeToggle.addEventListener("change", () => {
    if (themeToggle.checked) {
        body.classList.add("dark-mode");
        localStorage.setItem("theme", "dark");
    } else {
        body.classList.remove("dark-mode");
        localStorage.setItem("theme", "light");
    }
});

// Check for saved user preference
if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-mode");
    themeToggle.checked = true;
}

// IMPACT SECTION COUNTER - Add at the end of your JS file
document.addEventListener('DOMContentLoaded', function() {
    const counters = document.querySelectorAll('.impact-number');
    const impactSection = document.querySelector('.impact-section');
    let counted = false;
    let animationFrame;
    
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        
        return (
            rect.top <= windowHeight * 0.75 && 
            rect.bottom >= windowHeight * 0.25
        );
    }
    
    function animateCounter(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const current = parseInt(counter.innerText) || 0;
        
        if (counter.innerText.includes('24/7')) return;
        
        const increment = target > 1000 ? Math.ceil(target / 100) : 
                         target > 100 ? Math.ceil(target / 50) : 1;
        
        if (current < target) {
            const nextValue = Math.min(current + increment, target);
            counter.innerText = nextValue;
            animationFrame = requestAnimationFrame(() => animateCounter(counter));
        } else {
            counter.innerText = target;
        }
    }
    
    function startCounting() {
        if (!counted && isElementInViewport(impactSection)) {
            counted = true;
            
            counters.forEach(counter => {
                if (!counter.innerText.includes('24/7')) {
                    counter.innerText = '0';
                    setTimeout(() => {
                        animateCounter(counter);
                    }, 200);
                }
            });
        }
    }
    
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    window.addEventListener('scroll', debounce(startCounting, 100));
    startCounting();
    
    window.addEventListener('beforeunload', function() {
        if (animationFrame) {
            cancelAnimationFrame(animationFrame);
        }
    });
});

const contactForm = document.getElementById("contactForm");

if(contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();
        
        // Change button text to show it's working
        const btn = this.querySelector(".submit-btn");
        const originalText = btn.innerHTML;
        btn.innerHTML = "Sending... <i class='fas fa-spinner fa-spin'></i>";
        btn.disabled = true;

        // Simulate an API call
        setTimeout(() => {
            alert("Thank you! Your message has been sent to CyberNova Admissions.");
            btn.innerHTML = originalText;
            btn.disabled = false;
            contactForm.reset();
        }, 2000);
    });
}

// Add smooth transition for theme switching
const style = document.createElement('style');
style.innerHTML = `
    body {
        transition: background-color 0.3s ease, color 0.3s ease;
    }
    .impact-card, .news-card, .prog-box, .info-card {
        transition: background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
    }
`;
document.head.appendChild(style);

// Counter animation for highlights
function initHighlightCounters() {
    const counters = document.querySelectorAll('.highlight-number');
    const aboutSection = document.querySelector('#about');
    let counted = false;
    
    function isInViewport(el) {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        return rect.top <= windowHeight * 0.8 && rect.bottom >= 0;
    }
    
    function animateCounter(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const current = parseInt(counter.innerText) || 0;
        
        if (current < target) {
            const increment = Math.ceil(target / 50);
            const nextValue = Math.min(current + increment, target);
            counter.innerText = nextValue;
            requestAnimationFrame(() => animateCounter(counter));
        } else {
            counter.innerText = target;
        }
    }
    
    function startCounters() {
        if (!counted && isInViewport(aboutSection)) {
            counted = true;
            counters.forEach(counter => {
                counter.innerText = '0';
                setTimeout(() => {
                    animateCounter(counter);
                }, 200);
            });
        }
    }
    
    window.addEventListener('scroll', () => {
        if (!counted) startCounters();
    });
    
    startCounters();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initHighlightCounters();
    
    // Add reveal classes for vision/mission cards
    const visionCard = document.querySelector('.about-card:first-child');
    const missionCard = document.querySelector('.about-card:last-child');
    if (visionCard) visionCard.classList.add('reveal-left');
    if (missionCard) missionCard.classList.add('reveal-right');
});

// Counter animation for highlights
function initHighlightCounters() {
    const counters = document.querySelectorAll('.highlight-number');
    const aboutSection = document.querySelector('#about');
    let counted = false;
    
    function isInViewport(el) {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        return rect.top <= windowHeight * 0.8 && rect.bottom >= 0;
    }
    
    function animateCounter(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const current = parseInt(counter.innerText) || 0;
        
        if (current < target) {
            const increment = Math.ceil(target / 50);
            const nextValue = Math.min(current + increment, target);
            counter.innerText = nextValue;
            setTimeout(() => animateCounter(counter), 20);
        } else {
            counter.innerText = target;
        }
    }
    
    function startCounters() {
        if (!counted && isInViewport(aboutSection)) {
            counted = true;
            counters.forEach(counter => {
                const target = counter.getAttribute('data-target');
                counter.innerText = '0';
                setTimeout(() => {
                    animateCounter(counter);
                }, 200);
            });
        }
    }
    
    window.addEventListener('scroll', () => {
        if (!counted) startCounters();
    });
    
    // Check on load
    startCounters();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initHighlightCounters();
    
    // Add reveal classes for vision/mission cards
    const visionCard = document.querySelector('.about-card:first-child');
    const missionCard = document.querySelector('.about-card:last-child');
    if (visionCard) visionCard.classList.add('reveal-left');
    if (missionCard) missionCard.classList.add('reveal-right');
});


// Counter animation for highlights
function initHighlightCounters() {
    const counters = document.querySelectorAll('.highlight-number');
    const aboutSection = document.querySelector('#about');
    let counted = false;
    
    function isInViewport(el) {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        return rect.top <= windowHeight * 0.8 && rect.bottom >= 0;
    }
    
    function animateCounter(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const current = parseInt(counter.innerText) || 0;
        
        if (current < target) {
            const increment = Math.ceil(target / 50);
            const nextValue = Math.min(current + increment, target);
            counter.innerText = nextValue;
            setTimeout(() => animateCounter(counter), 20);
        } else {
            counter.innerText = target;
        }
    }
    
    function startCounters() {
        if (!counted && isInViewport(aboutSection)) {
            counted = true;
            counters.forEach(counter => {
                const target = counter.getAttribute('data-target');
                counter.innerText = '0';
                setTimeout(() => {
                    animateCounter(counter);
                }, 200);
            });
        }
    }
    
    window.addEventListener('scroll', () => {
        if (!counted) startCounters();
    });
    
    // Check on load
    startCounters();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initHighlightCounters();
    
    // Add reveal classes for vision/mission cards
    const visionCard = document.querySelector('.about-card:first-child');
    const missionCard = document.querySelector('.about-card:last-child');
    if (visionCard) visionCard.classList.add('reveal-left');
    if (missionCard) missionCard.classList.add('reveal-right');
});

// Typewriter effect for hero heading - writes full Pak Austria heading
document.addEventListener('DOMContentLoaded', function() {
    const typewriterElement = document.getElementById('typewriter');
    const cursor = document.querySelector('.cursor');
    
    // The complete heading text
    const fullText = 'Pak Austria Institute of Applied Sciences and Technology';
    
    let charIndex = 0;
    let isDeleting = false;
    let isWaiting = false;
    
    function typeEffect() {
        if (!typewriterElement) return;
        
        if (isDeleting) {
            // Deleting text
            typewriterElement.textContent = fullText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            // Typing text
            typewriterElement.textContent = fullText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        // If typing is complete
        if (!isDeleting && charIndex === fullText.length) {
            isWaiting = true;
            setTimeout(() => {
                isDeleting = true;
                isWaiting = false;
                typeEffect(); // Continue the loop
            }, 5000); // Wait 5 seconds before deleting
            return;
        }
        
        // If deleting is complete
        if (isDeleting && charIndex === 0) {
            isDeleting = false;
            setTimeout(() => {
                typeEffect(); // Start typing again
            }, 500); // Small pause before retyping
            return;
        }
        
        // Speed control
        let typeSpeed = isDeleting ? 30 : 70; // Faster deleting, slower typing
        
        if (!isWaiting) {
            setTimeout(typeEffect, typeSpeed);
        }
    }
    
    // Start the effect
    setTimeout(typeEffect, 1000);
});

// SPCAI Accordion functionality
document.addEventListener('DOMContentLoaded', function() {
    const accordionItems = document.querySelectorAll('.spcai-accordion-item');
    
    accordionItems.forEach(item => {
        const header = item.querySelector('.spcai-accordion-header');
        
        header.addEventListener('click', () => {
            // Close other accordion items (optional - remove if you want multiple open)
            accordionItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
    
    // Open first accordion item by default
    if (accordionItems.length > 0) {
        accordionItems[0].classList.add('active');
    }
    
    // Counter animation for SPCAI stats
    const spcaiCounters = document.querySelectorAll('.spcai-stat-number');
    const spcaiSection = document.querySelector('#research');
    let spcaiCounted = false;
    
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        return rect.top <= windowHeight * 0.8 && rect.bottom >= 0;
    }
    
    function animateSpcaiCounter(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const current = parseInt(counter.innerText) || 0;
        
        if (current < target) {
            const increment = Math.ceil(target / 50);
            const nextValue = Math.min(current + increment, target);
            counter.innerText = nextValue;
            setTimeout(() => animateSpcaiCounter(counter), 20);
        } else {
            counter.innerText = target;
        }
    }
    
    function startSpcaiCounters() {
        if (!spcaiCounted && isElementInViewport(spcaiSection)) {
            spcaiCounted = true;
            spcaiCounters.forEach(counter => {
                const target = counter.getAttribute('data-target');
                counter.innerText = '0';
                setTimeout(() => {
                    animateSpcaiCounter(counter);
                }, 200);
            });
        }
    }
    
    window.addEventListener('scroll', () => {
        if (!spcaiCounted) startSpcaiCounters();
    });
    
    startSpcaiCounters();
});