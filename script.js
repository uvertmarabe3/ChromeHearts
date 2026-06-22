// Preloader
window.addEventListener("load", function() {
    const preloader = document.getElementById("preloader");
    if (preloader) {
        preloader.classList.add("hidden");
    }
});

// Current year
const yearSpan = document.getElementById("yearSpan");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// Re-show alert
const showAlertBtn = document.getElementById("showAlertBtn");
const orderAlert = document.getElementById("orderAlert");

if (showAlertBtn && orderAlert) {
    showAlertBtn.addEventListener("click", function() {
        orderAlert.classList.remove("d-none");
        orderAlert.classList.add("show");
    });
}

// Tooltips
const tooltipTriggerList = [].slice.call(
    document.querySelectorAll('[data-bs-toggle="tooltip"]')
);

tooltipTriggerList.map(function(tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
});

// Popovers
const popoverTriggerList = [].slice.call(
    document.querySelectorAll('[data-bs-toggle="popover"]')
);

popoverTriggerList.map(function(popoverTriggerEl) {
    return new bootstrap.Popover(popoverTriggerEl);
});

// Toast
const wishlistBtn = document.getElementById("wishlistBtn");
const wishlistToastEl = document.getElementById("wishlistToast");

let wishlistToast = null;

if (wishlistToastEl) {
    wishlistToast = new bootstrap.Toast(wishlistToastEl);
}

if (wishlistBtn && wishlistToast) {
    wishlistBtn.addEventListener("click", function() {
        wishlistToast.show();
    });
}

// Modal image preview
const imageModal = document.getElementById("imageModal");
const imageModalImg = document.getElementById("imageModalImg");
const imageModalTitle = document.getElementById("imageModalTitle");

if (imageModal) {
    imageModal.addEventListener("show.bs.modal", function(event) {
        const trigger = event.relatedTarget;
        if (!trigger) return;

        const imgSrc = trigger.getAttribute("data-bs-img");
        const title = trigger.getAttribute("data-bs-title") || "Piece Detail";

        if (imageModalImg) {
            imageModalImg.src = imgSrc;
            imageModalImg.alt = title;
        }

        if (imageModalTitle) {
            imageModalTitle.textContent = title;
        }
    });
}

// ============================================
// TOAST NOTIFICATION ON FORM SUBMIT
// ============================================
const contactForm = document.querySelector('#contact form');
const successToast = document.getElementById('successToast');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');

if (contactForm && successToast) {
    const toastInstance = new bootstrap.Toast(successToast);

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Clear previous error messages
        clearErrorMessages();

        // Validate Name
        if (!nameInput.value.trim()) {
            showError(nameInput, 'Name is required');
            return;
        }

        // Validate Email
        if (!emailInput.value.trim() || !isValidEmail(emailInput.value)) {
            showError(emailInput, 'Valid email is required');
            return;
        }

        // Validate Subject
        if (!subjectInput.value.trim()) {
            showError(subjectInput, 'Subject is required');
            return;
        }

        // Validate Message
        if (!messageInput.value.trim()) {
            showError(messageInput, 'Message is required');
            return;
        }

        // All validations passed - Show success toast
        toastInstance.show();

        // Reset form
        contactForm.reset();

        // Scroll to toast
        setTimeout(() => {
            successToast.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }, 500);
    });
}

// Helper function to validate email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Helper function to show error message
function showError(input, message) {
    // Add error class to input
    input.classList.add('is-invalid');

    // Remove existing invalid feedback
    const existingFeedback = input.parentElement.querySelector('.invalid-feedback');
    if (existingFeedback) {
        existingFeedback.remove();
    }

    // Create error feedback element
    const feedback = document.createElement('div');
    feedback.className = 'invalid-feedback';
    feedback.style.display = 'block';
    feedback.style.color = '#dc3545';
    feedback.style.fontSize = '0.85rem';
    feedback.textContent = message;

    // Add to input parent
    input.parentElement.appendChild(feedback);

    // Scroll to error
    input.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });
}

// Helper function to clear error messages
function clearErrorMessages() {
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.classList.remove('is-invalid');
        const feedback = input.parentElement.querySelector('.invalid-feedback');
        if (feedback) {
            feedback.remove();
        }
    });
}
// Carousel Tooltip (Mouse Follow) - FIXED VERSION
const carousel = document.getElementById('heroCarousel');
const tooltip = document.getElementById('carouselTooltip');
const tooltipTitle = tooltip.querySelector('.tooltip-title');
const tooltipDesc = tooltip.querySelector('.tooltip-desc');

// Tooltip data for each slide
const carouselData = [{
        title: "Gothic Silver Rings",
        desc: "Handcrafted oxidized silver with gothic detailing"
    },
    {
        title: "Pendant & Necklace",
        desc: "Elegant gothic pendant with chain"
    },
    {
        title: "Leather & Metal",
        desc: "Black leather with metallic hardware accents"
    }
];

let currentSlide = 0;

// Update tooltip when carousel changes
carousel.addEventListener('slide.bs.carousel', function(e) {
    currentSlide = e.to;
    updateTooltip();
});

// Show tooltip on hover
carousel.addEventListener('mouseenter', function() {
    tooltip.classList.add('active');
});

// Hide tooltip on leave
carousel.addEventListener('mouseleave', function() {
    tooltip.classList.remove('active');
});

// Update tooltip position with mouse
carousel.addEventListener('mousemove', function(e) {
    const rect = carousel.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Position tooltip near cursor (offset)
    tooltip.style.left = `${x + 20}px`;
    tooltip.style.top = `${y - 60}px`;

    // Keep tooltip within bounds
    if (x > rect.width - 300) {
        tooltip.style.left = `${x - 300}px`;
    }
    if (y < 60) {
        tooltip.style.top = `${y + 20}px`;
    }
});

function updateTooltip() {
    const data = carouselData[currentSlide];
    tooltipTitle.textContent = data.title;
    tooltipDesc.textContent = data.desc;
}

// Initialize tooltip on load
updateTooltip();

// Offcanvas Filter Button (if needed)
const filterOffcanvas = new bootstrap.Offcanvas(document.getElementById('filterOffcanvas'));

// Debug: Log tooltip events
console.log('Tooltip initialized:', tooltip);
console.log('Carousel initialized:', carousel); // ============================================
// ============================================
// THEME TOGGLE (DARK/LIGHT MODE)
// ============================================
const themeToggle = document.getElementById('themeToggle');

if (themeToggle) {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-bs-theme', savedTheme);

    // Set toggle state based on saved theme
    if (savedTheme === 'light') {
        themeToggle.classList.add('active');
    }

    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-bs-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        // Update HTML attribute
        document.documentElement.setAttribute('data-bs-theme', newTheme);

        // Update toggle state
        this.classList.toggle('active');

        // Save preference to localStorage
        localStorage.setItem('theme', newTheme);

        console.log('Theme changed to:', newTheme);
        console.log('Current data-bs-theme:', document.documentElement.getAttribute('data-bs-theme'));
    });
}