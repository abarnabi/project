// ============================================
// CARE CONNECT - Emergency Healthcare UI
// JavaScript for Interactive Features
// ============================================

// ============ DOM ELEMENTS ============
const themeToggle = document.getElementById('themeToggle');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const sosButton = document.getElementById('sosButton');
const emergencyForm = document.getElementById('emergencyForm');
const emergencyModal = document.getElementById('emergencyModal');
const faqQuestions = document.querySelectorAll('.faq-question');

// ============ INITIALIZATION ============
document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    initializeAnimations();
    setupEventListeners();
    initializeCounters();
});

// ============ THEME TOGGLE ============
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.add('light-mode');
    }
}

function updateThemeIcon(theme) {
    if (themeToggle) {
        themeToggle.innerHTML = theme === 'dark' 
            ? '<i class="fas fa-sun"></i>' 
            : '<i class="fas fa-moon"></i>';
    }
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        document.body.classList.toggle('dark-mode');
        document.body.classList.toggle('light-mode');
        
        updateThemeIcon(newTheme);
    });
}

// ============ HAMBURGER MENU ============
if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close menu when link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ============ SETUP EVENT LISTENERS ============
function setupEventListeners() {
    // SOS Button
    if (sosButton) {
        sosButton.addEventListener('click', triggerSOS);
    }

    // Emergency Form
    if (emergencyForm) {
        emergencyForm.addEventListener('submit', handleEmergencySubmit);
    }

    // FAQ Accordion
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            faqItem.classList.toggle('active');
        });
    });

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ============ SOS ALERT ============
function triggerSOS() {
    const modal = document.getElementById('emergencyModal');
    if (modal) {
        modal.classList.add('active');
        startCountdown();
        playAlertSound();
        triggerVibration();
    }
}

function closeEmergencyModal() {
    const modal = document.getElementById('emergencyModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function startCountdown() {
    let count = 8;
    const countdownElement = document.getElementById('countdown');
    
    const interval = setInterval(() => {
        count--;
        if (countdownElement) {
            countdownElement.textContent = count;
        }
        
        if (count <= 0) {
            clearInterval(interval);
            if (countdownElement) {
                countdownElement.textContent = '8';
            }
        }
    }, 1000);
}

function cancelSOS() {
    closeEmergencyModal();
    showNotification('SOS Alert Cancelled', 'warning');
}

function callOperator() {
    // Simulate calling operator
    showNotification('Calling Emergency Operator...', 'info');
    // In real app, this would initiate a call
    setTimeout(() => {
        showNotification('Connected to Operator', 'success');
    }, 2000);
}

// ============ EMERGENCY FORM HANDLING ============
function handleEmergencySubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        patientName: document.getElementById('patientName').value,
        patientAge: document.getElementById('patientAge').value,
        phoneNumber: document.getElementById('phoneNumber').value,
        email: document.getElementById('email').value,
        emergencyType: document.getElementById('emergencyType').value,
        symptoms: document.getElementById('symptoms').value,
        location: document.getElementById('location').value,
        medicalHistory: document.getElementById('medicalHistory').value,
        emergencyContact: document.getElementById('emergencyContact').value,
        emergencyContactPhone: document.getElementById('emergencyContactPhone').value,
    };

    // Validate form
    if (!formData.patientName || !formData.phoneNumber || !formData.emergencyType || 
        !formData.symptoms || !formData.location) {
        showNotification('Please fill all required fields', 'error');
        return;
    }

    // Log data (in real app, send to server)
    console.log('Emergency Request:', formData);

    // Show success message
    showNotification('Emergency request received! Ambulance on the way.', 'success');

    // Reset form
    emergencyForm.reset();

    // Trigger SOS modal
    setTimeout(() => {
        triggerSOS();
    }, 500);
}

// ============ GET LOCATION ============
function getLocation() {
    const locationInput = document.getElementById('location');
    
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                locationInput.value = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
                showNotification('Location fetched successfully', 'success');
            },
            (error) => {
                console.error('Error getting location:', error);
                // Fallback mock location
                locationInput.value = '28.6139, 77.2090 (Default Location)';
                showNotification('Using default location', 'info');
            }
        );
    } else {
        locationInput.value = '28.6139, 77.2090 (Default Location)';
        showNotification('Geolocation not supported', 'warning');
    }
}

// ============ NOTIFICATIONS ============
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${getNotificationColor(type)};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        font-weight: 500;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideInLeft 0.3s ease-out reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

function getNotificationColor(type) {
    const colors = {
        'success': '#10b981',
        'error': '#ef4444',
        'warning': '#f59e0b',
        'info': '#0ea5e9'
    };
    return colors[type] || colors['info'];
}

// ============ COUNTER ANIMATION ============
function initializeCounters() {
    const counters = document.querySelectorAll('[data-target]');
    
    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-target'));
        let current = 0;
        const increment = target / 100;
        
        const updateCounter = () => {
            current += increment;
            
            if (current < target) {
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        // Start animation when element is in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });

        observer.observe(counter);
    });

    // Also handle stat-counter class for about page
    const statCounters = document.querySelectorAll('.stat-counter');
    statCounters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-target'));
        let current = 0;
        const increment = target / 100;
        
        const updateCounter = () => {
            current += increment;
            
            if (current < target) {
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });

        observer.observe(counter);
    });
}

// ============ ANIMATIONS ============
function initializeAnimations() {
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    document.querySelectorAll('.card, .service-card, .testimonial-card, .team-card').forEach(el => {
        observer.observe(el);
    });
}

// ============ SOUND & VIBRATION ============
function playAlertSound() {
    // Create a simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    // SOS pattern: 3 short, 3 long, 3 short
    const shortBeep = 0.2;
    const longBeep = 0.5;
    const gap = 0.2;

    let time = audioContext.currentTime;

    // 3 short beeps
    for (let i = 0; i < 3; i++) {
        oscillator.frequency.setValueAtTime(800, time);
        gainNode.gain.setValueAtTime(0.3, time);
        time += shortBeep;
        gainNode.gain.setValueAtTime(0, time);
        time += gap;
    }

    // 3 long beeps
    for (let i = 0; i < 3; i++) {
        oscillator.frequency.setValueAtTime(600, time);
        gainNode.gain.setValueAtTime(0.3, time);
        time += longBeep;
        gainNode.gain.setValueAtTime(0, time);
        time += gap;
    }

    // 3 short beeps
    for (let i = 0; i < 3; i++) {
        oscillator.frequency.setValueAtTime(800, time);
        gainNode.gain.setValueAtTime(0.3, time);
        time += shortBeep;
        gainNode.gain.setValueAtTime(0, time);
        time += gap;
    }

    oscillator.start(audioContext.currentTime);
    oscillator.stop(time);
}

function triggerVibration() {
    // Vibrate device if supported
    if (navigator.vibrate) {
        // SOS pattern: 3 short (200ms), 3 long (500ms), 3 short (200ms)
        navigator.vibrate([200, 200, 200, 200, 200, 200, 500, 200, 500, 200, 500, 200, 200, 200, 200, 200, 200, 200]);
    }
}

// ============ FORM INPUT VALIDATION ============
document.addEventListener('DOMContentLoaded', () => {
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    const emailInputs = document.querySelectorAll('input[type="email"]');
    const ageInputs = document.querySelectorAll('input[type="number"]');

    // Phone validation
    phoneInputs.forEach(input => {
        input.addEventListener('change', function() {
            if (this.value && !/^\+?[0-9\-\s()]{10,}$/.test(this.value)) {
                showNotification('Please enter a valid phone number', 'warning');
            }
        });
    });

    // Email validation
    emailInputs.forEach(input => {
        input.addEventListener('change', function() {
            if (this.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.value)) {
                showNotification('Please enter a valid email address', 'warning');
            }
        });
    });

    // Age validation
    ageInputs.forEach(input => {
        input.addEventListener('change', function() {
            const age = parseInt(this.value);
            if (age < 0 || age > 150) {
                showNotification('Please enter a valid age', 'warning');
            }
        });
    });
});

// ============ KEYBOARD SHORTCUTS ============
document.addEventListener('keydown', (e) => {
    // Emergency shortcut: Press 'E' for emergency
    if (e.key.toLowerCase() === 'e' && e.ctrlKey) {
        e.preventDefault();
        const emergencyLink = document.querySelector('a[href="emergency.html"]');
        if (emergencyLink) {
            window.location.href = emergencyLink.href;
        }
    }

    // Close modal: Press 'Escape'
    if (e.key === 'Escape') {
        const modal = document.getElementById('emergencyModal');
        if (modal && modal.classList.contains('active')) {
            closeEmergencyModal();
        }
    }
});

// ============ SMOOTH SCROLL BEHAVIOR ============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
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

// ============ ACTIVE NAV LINK ============
window.addEventListener('scroll', () => {
    updateActiveNavLink();
});

function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 100;

    navLinks.forEach(link => {
        link.classList.remove('active');
    });

    // Add active to current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll(`.nav-link[href="${currentPage}"]`).forEach(link => {
        link.classList.add('active');
    });
}

// Call on page load
updateActiveNavLink();

// ============ SERVICE CARDS CLICK HANDLER ============
document.addEventListener('DOMContentLoaded', () => {
    const serviceButtons = document.querySelectorAll('.service-card .btn, .emergency-card .btn');
    
    serviceButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (!this.href) {
                e.preventDefault();
                const service = this.closest('.service-card, .emergency-card');
                const serviceName = service.querySelector('h3')?.textContent || 'Service';
                showNotification(`${serviceName} request initiated!`, 'success');
                
                // Redirect to emergency page after a short delay
                setTimeout(() => {
                    window.location.href = 'emergency.html';
                }, 500);
            }
        });
    });
});

// ============ FORM RESET ============
document.addEventListener('DOMContentLoaded', () => {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('reset', function() {
            showNotification('Form cleared', 'info');
        });
    });
});

// ============ ACCESSIBILITY ============
// Add focus styles
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('button, a, input, textarea, select').forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #1e40af';
            this.style.outlineOffset = '2px';
        });

        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
});

// ============ PAGE LOAD ANIMATION ============
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// ============ GLOBAL ERROR HANDLER ============
window.addEventListener('error', (event) => {
    console.error('Error:', event.error);
    showNotification('An error occurred. Please try again.', 'error');
});

// ============ PREVENT MEMORY LEAKS ============
window.addEventListener('beforeunload', () => {
    // Clean up
    navLinks.forEach(link => {
        link.removeEventListener('click', null);
    });
});

console.log('Care Connect - Emergency Healthcare UI Loaded Successfully! 🚑');
