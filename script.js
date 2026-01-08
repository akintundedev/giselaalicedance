// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Update the icon
            const icon = mobileToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            if (mobileToggle) {
                const icon = mobileToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            if (mobileToggle) {
                const icon = mobileToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });
    
    // Gallery Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                button.classList.add('active');
                
                const filterValue = button.getAttribute('data-filter');
                
                galleryItems.forEach(item => {
                    if (filterValue === 'all' || item.classList.contains(filterValue)) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }
    
    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    if (faqQuestions.length > 0) {
        faqQuestions.forEach(question => {
            question.addEventListener('click', () => {
                const faqItem = question.parentElement;
                faqItem.classList.toggle('active');
                
                // Close other FAQ items
                faqQuestions.forEach(q => {
                    if (q !== question) {
                        q.parentElement.classList.remove('active');
                    }
                });
            });
        });
    }
    
    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const message = this.querySelector('textarea').value;
            
            // Simple validation
            if (name && email && message) {
                alert(`Thank you, ${name}! Your message has been sent. We'll get back to you soon at ${email}.`);
                this.reset();
            } else {
                alert('Please fill in all required fields.');
            }
        });
    }
    
    // Newsletter Form Submission
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            
            if (emailInput.value) {
                alert('Thank you for subscribing to our newsletter!');
                emailInput.value = '';
            }
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Video Play Button Simulation
    document.querySelectorAll('.play-button').forEach(button => {
        button.addEventListener('click', function() {
            const videoTitle = this.closest('.video-card').querySelector('h3').textContent;
            alert(`Playing: ${videoTitle}\n\nNote: This is a demo. In a real website, this would play the actual video.`);
        });
    });
    
    // Classes Page Specific JavaScript
    // Smooth scrolling for class type navigation
    const classTypeLinks = document.querySelectorAll('.class-type-card a[href^="#"]');
    
    classTypeLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Package selection highlighting
    const pricingCards = document.querySelectorAll('.pricing-card, .video-package');
    
    pricingCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove highlight from all cards
            pricingCards.forEach(c => {
                c.style.boxShadow = '';
                c.style.transform = '';
            });
            
            // Add highlight to clicked card
            if (!this.classList.contains('popular')) {
                this.style.boxShadow = '0 15px 30px rgba(255, 77, 148, 0.3)';
                this.style.transform = 'translateY(-5px)';
            }
        });
    });
    
    // Booking form simulation
    const bookButtons = document.querySelectorAll('.btn[href="contact.html"]');
    
    bookButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Only intercept if we're on the classes page
            if (window.location.pathname.includes('classes.html')) {
                e.preventDefault();
                
                // Get package name from the nearest pricing element
                let packageName = '';
                const card = this.closest('.pricing-card, .video-package, .private-package');
                
                if (card) {
                    const titleElement = card.querySelector('h3');
                    if (titleElement) {
                        packageName = titleElement.textContent;
                    }
                }
                
                // Store package info in session storage
                if (packageName) {
                    sessionStorage.setItem('selectedPackage', packageName);
                }
                
                // Redirect to contact page
                window.location.href = 'contact.html';
            }
        });
    });
});