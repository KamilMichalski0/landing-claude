// Modal functionality
function openWaitlistModal(packageType = '') {
    const modal = document.getElementById('waitlistModal');
    const packageSelect = document.getElementById('package');
    
    if (packageType) {
        packageSelect.value = packageType;
    }
    
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeWaitlistModal(event) {
    const modal = document.getElementById('waitlistModal');
    
    // Close only if clicked on backdrop or close button
    if (event && event.target !== modal && !event.target.classList.contains('modal-close')) {
        return;
    }
    
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// FAQ functionality
function toggleFAQ(button) {
    const faqItem = button.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Close all FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Open clicked item if it wasn't active
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// Form submission to Sendy
async function submitToSendy(formData) {
    // Replace with your actual Sendy installation URL and list ID
    const SENDY_URL = 'https://your-sendy-domain.com/subscribe';
    const LIST_ID = 'your-list-id';
    
    const sendyData = new FormData();
    sendyData.append('email', formData.get('email'));
    sendyData.append('name', formData.get('first_name') || '');
    sendyData.append('list', LIST_ID);
    sendyData.append('boolean', 'true');
    
    // Add custom fields
    if (formData.get('package')) {
        sendyData.append('package', formData.get('package'));
    }
    
    try {
        const response = await fetch(SENDY_URL, {
            method: 'POST',
            body: sendyData,
            mode: 'no-cors' // Required for cross-origin requests to Sendy
        });
        
        // Since we're using no-cors, we can't check the actual response
        // Assume success if no error is thrown
        return { success: true };
    } catch (error) {
        console.error('Error submitting to Sendy:', error);
        return { success: false, error: error.message };
    }
}

// Handle waitlist form submission
document.addEventListener('DOMContentLoaded', function() {
    const waitlistForm = document.getElementById('waitlistForm');
    
    waitlistForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitButton = this.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        // Show loading state
        submitButton.textContent = 'Zapisuję...';
        submitButton.disabled = true;
        
        const formData = new FormData(this);
        
        // Check GDPR consent
        if (!formData.get('gdpr_consent')) {
            alert('Musisz wyrazić zgodę na przetwarzanie danych osobowych.');
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            return;
        }
        
        try {
            const result = await submitToSendy(formData);
            
            if (result.success) {
                // Success message
                submitButton.textContent = '✅ Zapisano!';
                submitButton.style.background = '#10b981';
                
                // Close modal after 2 seconds
                setTimeout(() => {
                    closeWaitlistModal();
                    // Reset form
                    waitlistForm.reset();
                    submitButton.textContent = originalText;
                    submitButton.style.background = '';
                    submitButton.disabled = false;
                }, 2000);
                
                // Track conversion (you can replace with your analytics)
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'conversion', {
                        'send_to': 'AW-XXXXXXXXX/XXXXXXXXXXXXXX',
                        'event_category': 'Waitlist',
                        'event_label': formData.get('package') || 'unknown'
                    });
                }
                
                // Facebook Pixel tracking (if you use Facebook Ads)
                if (typeof fbq !== 'undefined') {
                    fbq('track', 'Lead', {
                        content_name: 'Waitlist Signup',
                        content_category: formData.get('package') || 'unknown'
                    });
                }
                
            } else {
                throw new Error(result.error || 'Nieznany błąd');
            }
        } catch (error) {
            console.error('Submission error:', error);
            submitButton.textContent = '❌ Błąd - spróbuj ponownie';
            submitButton.style.background = '#dc2626';
            
            setTimeout(() => {
                submitButton.textContent = originalText;
                submitButton.style.background = '';
                submitButton.disabled = false;
            }, 3000);
        }
    });
});

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed header if any
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Terminal animation
document.addEventListener('DOMContentLoaded', function() {
    const typingElement = document.querySelector('.typing-animation');
    const resultElements = document.querySelectorAll('.result');
    
    if (typingElement && resultElements.length > 0) {
        // Hide results initially
        resultElements.forEach(el => {
            el.style.display = 'none';
        });
        
        // Show results after typing animation
        setTimeout(() => {
            typingElement.style.display = 'none';
            resultElements.forEach((el, index) => {
                setTimeout(() => {
                    el.style.display = 'block';
                }, index * 300);
            });
        }, 3000);
    }
});

// Intersection Observer for animations
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Elements to animate on scroll
    const animatedElements = document.querySelectorAll('.feature-card, .benefit-card, .testimonial, .module, .problem-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Scroll to top functionality
document.addEventListener('DOMContentLoaded', function() {
    const scrollToTopButton = document.createElement('button');
    scrollToTopButton.innerHTML = '↑';
    scrollToTopButton.className = 'scroll-to-top';
    scrollToTopButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #667eea;
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 20px;
        cursor: pointer;
        display: none;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
        transition: all 0.3s ease;
    `;
    
    scrollToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    scrollToTopButton.addEventListener('mouseenter', () => {
        scrollToTopButton.style.transform = 'scale(1.1)';
    });
    
    scrollToTopButton.addEventListener('mouseleave', () => {
        scrollToTopButton.style.transform = 'scale(1)';
    });
    
    document.body.appendChild(scrollToTopButton);
    
    // Show/hide scroll to top button
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopButton.style.display = 'block';
        } else {
            scrollToTopButton.style.display = 'none';
        }
    });
});

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Form validation enhancement
document.addEventListener('DOMContentLoaded', function() {
    const emailInput = document.getElementById('email');
    
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            const email = this.value.trim();
            
            if (email && !isValidEmail(email)) {
                this.style.borderColor = '#dc2626';
                
                // Remove existing error message
                const existingError = this.parentNode.querySelector('.error-message');
                if (existingError) {
                    existingError.remove();
                }
                
                // Add error message
                const errorMessage = document.createElement('div');
                errorMessage.className = 'error-message';
                errorMessage.textContent = 'Wprowadź poprawny adres email';
                errorMessage.style.cssText = 'color: #dc2626; font-size: 0.85rem; margin-top: 0.25rem;';
                this.parentNode.appendChild(errorMessage);
            } else {
                this.style.borderColor = '#d1d5db';
                
                // Remove error message
                const errorMessage = this.parentNode.querySelector('.error-message');
                if (errorMessage) {
                    errorMessage.remove();
                }
            }
        });
        
        emailInput.addEventListener('input', function() {
            if (this.style.borderColor === 'rgb(220, 38, 38)') {
                this.style.borderColor = '#d1d5db';
                
                // Remove error message
                const errorMessage = this.parentNode.querySelector('.error-message');
                if (errorMessage) {
                    errorMessage.remove();
                }
            }
        });
    }
});

// Keyboard accessibility
document.addEventListener('keydown', function(e) {
    // Close modal on Escape key
    if (e.key === 'Escape') {
        const modal = document.getElementById('waitlistModal');
        if (modal.classList.contains('show')) {
            closeWaitlistModal();
        }
    }
});

// Analytics tracking functions (customize based on your analytics setup)
function trackEvent(eventName, properties = {}) {
    // Google Analytics 4
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, properties);
    }
    
    // Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', eventName, properties);
    }
    
    // Custom analytics
    console.log('Event tracked:', eventName, properties);
}

// Track user interactions
document.addEventListener('DOMContentLoaded', function() {
    // Track CTA clicks
    document.querySelectorAll('.cta-button').forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            const section = this.closest('section')?.className || 'unknown';
            
            trackEvent('cta_click', {
                button_text: buttonText,
                section: section,
                button_type: this.classList.contains('primary') ? 'primary' : 'secondary'
            });
        });
    });
    
    // Track FAQ interactions
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', function() {
            const questionText = this.querySelector('span').textContent.trim();
            
            trackEvent('faq_click', {
                question: questionText
            });
        });
    });
    
    // Track scroll depth
    let maxScrollDepth = 0;
    const scrollDepthThresholds = [25, 50, 75, 90, 100];
    
    window.addEventListener('scroll', function() {
        const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        
        if (scrollPercent > maxScrollDepth) {
            maxScrollDepth = scrollPercent;
            
            scrollDepthThresholds.forEach(threshold => {
                if (scrollPercent >= threshold && maxScrollDepth >= threshold) {
                    trackEvent('scroll_depth', {
                        depth: threshold + '%'
                    });
                }
            });
        }
    });
});