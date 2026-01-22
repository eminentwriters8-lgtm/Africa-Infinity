// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const dropdowns = document.querySelectorAll('.dropdown');
    
    // Toggle mobile menu
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
    
    // Handle dropdowns on mobile
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('a');
        
        link.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            }
        });
    });
    
    // Close menu when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                dropdowns.forEach(d => d.classList.remove('active'));
            }
        }
    });
    
    // Form submission
    const joinForm = document.querySelector('.cta-form');
    if (joinForm) {
        joinForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('.email-input').value;
            const role = this.querySelector('.role-select').value;
            
            if (email && role) {
                // In production, send to backend
                alert(`Thank you! You've joined the waitlist as a ${role}. We'll contact you at ${email}.`);
                this.reset();
                
                // Update count
                const countElement = document.querySelector('.count-number');
                if (countElement) {
                    let count = parseInt(countElement.textContent.replace(/,/g, ''));
                    count++;
                    countElement.textContent = count.toLocaleString();
                }
            } else {
                alert('Please fill in both email and role.');
            }
        });
    }
    
    // Newsletter subscription
    const newsletterForm = document.querySelector('.newsletter-input');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input').value;
            if (email) {
                alert(`Thank you! You've subscribed to our newsletter.`);
                this.querySelector('input').value = '';
            }
        });
    }
    
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observe elements to animate
    document.querySelectorAll('.pillar-card, .cycle-step').forEach(el => {
        observer.observe(el);
    });
    
    // Count animation
    function animateCount(element, target) {
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                clearInterval(timer);
                element.textContent = target.toLocaleString();
            } else {
                element.textContent = Math.floor(current).toLocaleString();
            }
        }, 20);
    }
    
    // Initialize count animation
    const countElement = document.querySelector('.count-number');
    if (countElement) {
        const targetCount = parseInt(countElement.textContent.replace(/,/g, ''));
        animateCount(countElement, targetCount);
    }
});