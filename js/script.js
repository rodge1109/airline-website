 // ===================================
// MOBILE MENU TOGGLE
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            navList.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInside = mobileToggle.contains(event.target) || navList.contains(event.target);
            if (!isClickInside && navList.classList.contains('active')) {
                navList.classList.remove('active');
            }
        });
    }
    
    // Mobile Dropdown Toggle
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        
        toggle.addEventListener('click', function(e) {
            // Only prevent default on mobile
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdown.classList.toggle('active');
                
                // Close other dropdowns
                dropdowns.forEach(other => {
                    if (other !== dropdown) {
                        other.classList.remove('active');
                    }
                });
            }
        });
    });
});

// ===================================
// FORM VALIDATION HELPER
// ===================================
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function validatePhone(phone) {
    // Remove all non-digit characters
    const cleaned = phone.replace(/\D/g, '');
    // Check if it has at least 10 digits
    return cleaned.length >= 10;
}

function validateDate(date) {
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate >= today;
}

function showMessage(formId, message, isSuccess) {
    const messageDiv = document.getElementById(formId);
    messageDiv.textContent = message;
    messageDiv.className = 'form-message ' + (isSuccess ? 'success' : 'error');
    messageDiv.style.display = 'block';
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
}

// ===================================
// FLIGHT INQUIRY FORM (Homepage)
// ===================================
const flightForm = document.getElementById('flightInquiryForm');

if (flightForm) {
    flightForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(flightForm);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });
        
        // Validation
        if (!validateEmail(data.email)) {
            showMessage('formMessage', 'Please enter a valid email address.', false);
            return;
        }
        
        if (!validatePhone(data.phone)) {
            showMessage('formMessage', 'Please enter a valid phone number (at least 10 digits).', false);
            return;
        }
        
        if (!validateDate(data.departureDate)) {
            showMessage('formMessage', 'Departure date must be today or in the future.', false);
            return;
        }
        
        if (data.returnDate && !validateDate(data.returnDate)) {
            showMessage('formMessage', 'Return date must be today or in the future.', false);
            return;
        }
        
        if (data.returnDate && new Date(data.returnDate) < new Date(data.departureDate)) {
            showMessage('formMessage', 'Return date must be after departure date.', false);
            return;
        }
        
        // Disable submit button
        const submitBtn = flightForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
        
        try {
            // Add timestamp
            data.timestamp = new Date().toISOString();
            data.formType = 'Flight Inquiry';
            
            // Send to Google Apps Script
            // REPLACE THIS URL WITH YOUR GOOGLE APPS SCRIPT WEB APP URL
            const scriptURL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
            
            const response = await fetch(scriptURL, {
                method: 'POST',
                mode: 'no-cors', // Important for Google Apps Script
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
            
            // Since we're using no-cors, we can't read the response
            // Assume success if no error was thrown
            showMessage('formMessage', 'Thank you! Your inquiry has been submitted successfully. We\'ll contact you within 24 hours.', true);
            flightForm.reset();
            
        } catch (error) {
            console.error('Error:', error);
            showMessage('formMessage', 'There was an error submitting your inquiry. Please try again or call us at (800) 680-3591.', false);
        } finally {
            // Re-enable submit button
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });
}

// ===================================
// CONTACT FORM (Contact Page)
// ===================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });
        
        // Convert newsletter checkbox to boolean
        data.newsletter = formData.has('newsletter');
        
        // Validation
        if (!validateEmail(data.email)) {
            showMessage('contactFormMessage', 'Please enter a valid email address.', false);
            return;
        }
        
        if (!validatePhone(data.phone)) {
            showMessage('contactFormMessage', 'Please enter a valid phone number (at least 10 digits).', false);
            return;
        }
        
        if (!data.message || data.message.trim().length < 10) {
            showMessage('contactFormMessage', 'Please enter a message with at least 10 characters.', false);
            return;
        }
        
        // Disable submit button
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        
        try {
            // Add timestamp
            data.timestamp = new Date().toISOString();
            data.formType = 'Contact Form';
            
            // Send to Google Apps Script
            // REPLACE THIS URL WITH YOUR GOOGLE APPS SCRIPT WEB APP URL
            const scriptURL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
            
            const response = await fetch(scriptURL, {
                method: 'POST',
                mode: 'no-cors', // Important for Google Apps Script
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
            
            // Since we're using no-cors, we can't read the response
            // Assume success if no error was thrown
            showMessage('contactFormMessage', 'Thank you for contacting us! We\'ll respond to your message within 24 hours.', true);
            contactForm.reset();
            
        } catch (error) {
            console.error('Error:', error);
            showMessage('contactFormMessage', 'There was an error sending your message. Please try again or call us at (800) 680-3591.', false);
        } finally {
            // Re-enable submit button
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });
}

// ===================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ===================================
// SET MINIMUM DATE FOR DATE INPUTS
// ===================================
window.addEventListener('DOMContentLoaded', function() {
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        input.setAttribute('min', today);
    });
});

// ===================================
// FORM INPUT ANIMATIONS
// ===================================
document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
});

// ===================================
// PHONE NUMBER FORMATTING
// ===================================
document.querySelectorAll('input[type="tel"]').forEach(input => {
    input.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value.length <= 3) {
                value = `(${value}`;
            } else if (value.length <= 6) {
                value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
            } else {
                value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
            }
        }
        e.target.value = value;
    });
});