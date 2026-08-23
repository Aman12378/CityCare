/**
 * CityCare Public Service Portal - Main Interactive JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Toggle
    initMobileNav();

    // 2. Scroll Reveal Animations (Intersection Observer)
    initScrollReveal();

    // 3. FAQ Accordion Logic
    initAccordion();

    // 4. Report Issue Modal Logic
    initModal();

    // 5. Form Validation & Toast Notifications
    initForms();

    // 6. Interactive Filters (Transport & Announcements)
    initFilters();

    // 7. Complaint Status Tracker Mock
    initTracker();

    // 8. Theme Switcher (Light/Dark Mode)
    initTheme();
});

/* ==========================================================================
   1. MOBILE NAVIGATION TOGGLE
   ========================================================================== */
function initMobileNav() {
    const toggleBtn = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('nav ul');

    if (toggleBtn && navList) {
        toggleBtn.addEventListener('click', () => {
            const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
            toggleBtn.setAttribute('aria-expanded', !isExpanded);
            navList.classList.toggle('nav-active');
        });
    }
}

/* ==========================================================================
   2. SCROLL REVEAL ANIMATIONS
   ========================================================================== */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal, main section, article.card');
    
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealElements.forEach(el => {
            el.classList.add('reveal');
            revealObserver.observe(el);
        });
    } else {
        // Fallback for older browsers
        revealElements.forEach(el => el.classList.add('visible'));
    }
}

/* ==========================================================================
   3. FAQ ACCORDION LOGIC
   ========================================================================== */
function initAccordion() {
    const detailsElements = document.querySelectorAll('details');

    detailsElements.forEach(detail => {
        const summary = detail.querySelector('summary');
        if (summary) {
            summary.addEventListener('click', (e) => {
                // Smooth accordion feel
                detailsElements.forEach(otherDetail => {
                    if (otherDetail !== detail && otherDetail.hasAttribute('open')) {
                        otherDetail.removeAttribute('open');
                    }
                });
            });
        }
    });
}

/* ==========================================================================
   4. MODAL DIALOG HANDLER
   ========================================================================== */
function initModal() {
    const modal = document.getElementById('issueModal');
    const openBtns = document.querySelectorAll('[data-open-modal="issueModal"]');
    const closeBtns = document.querySelectorAll('.modal-close, [data-close-modal]');

    if (!modal) return;

    openBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
    });

    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            closeModal(modal);
        });
    });

    // Close on clicking overlay
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal(modal);
        }
    });
}

function closeModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

/* ==========================================================================
   5. FORM VALIDATION & TOAST NOTIFICATIONS
   ========================================================================== */
function initForms() {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Perform simple HTML5 validation check
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn ? submitBtn.innerText : 'Submit';

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = `<span class="spinner"></span> Submitting...`;
            }

            // Simulate server network delay
            setTimeout(() => {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerText = originalText;
                }

                // Reset form
                form.reset();

                // Close modal if form was inside modal
                const parentModal = form.closest('.modal');
                if (parentModal) {
                    closeModal(parentModal);
                }

                // Generate tracking ID sample if issue form
                const trackingId = 'CC-' + Math.floor(100000 + Math.random() * 900000);
                showToast(`Success! Your request was submitted. Tracking Ref: ${trackingId}`, 'success');
            }, 1200);
        });
    });
}

// Toast notification helper
function showToast(message, type = 'success') {
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-content">
            <svg class="toast-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            <span>${message}</span>
        </div>
        <button class="toast-close" aria-label="Close Toast">&times;</button>
    `;

    toastContainer.appendChild(toast);

    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);

    const closeToast = () => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    };

    toast.querySelector('.toast-close').addEventListener('click', closeToast);

    // Auto dismiss after 5 seconds
    setTimeout(closeToast, 5000);
}

/* ==========================================================================
   6. INTERACTIVE FILTERS & SEARCH
   ========================================================================== */
function initFilters() {
    // Announcement & Service Category Filter Buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    const itemsToFilter = document.querySelectorAll('[data-category]');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-filter');

            itemsToFilter.forEach(item => {
                const itemCat = item.getAttribute('data-category');
                if (category === 'all' || itemCat === category) {
                    item.style.display = '';
                    setTimeout(() => item.classList.add('visible'), 50);
                } else {
                    item.style.display = 'none';
                    item.classList.remove('visible');
                }
            });
        });
    });

    // Search input filtering for Transport & Announcements
    const searchInputs = document.querySelectorAll('.search-input');
    searchInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            const targetSelector = input.getAttribute('data-search-target');
            const searchableItems = document.querySelectorAll(targetSelector);

            searchableItems.forEach(item => {
                const text = item.textContent.toLowerCase();
                if (text.includes(query)) {
                    item.style.display = '';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

/* ==========================================================================
   7. COMPLAINT STATUS TRACKER MOCK
   ========================================================================== */
function initTracker() {
    const trackerForm = document.getElementById('trackerForm');
    const trackerResult = document.getElementById('trackerResult');

    if (!trackerForm || !trackerResult) return;

    trackerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const idInput = document.getElementById('trackId');
        const query = idInput ? idInput.value.trim() : '';

        if (!query) return;

        trackerResult.innerHTML = `
            <div class="tracker-card">
                <div class="tracker-header">
                    <h4>Tracking Reference: <strong>${query.toUpperCase()}</strong></h4>
                    <span class="badge badge-in-progress">In Progress</span>
                </div>
                <div class="tracker-timeline">
                    <div class="timeline-step completed">
                        <div class="step-icon">✓</div>
                        <div class="step-details">
                            <h5>Submitted</h5>
                            <p>August 22, 2026 - 10:30 AM</p>
                        </div>
                    </div>
                    <div class="timeline-step completed">
                        <div class="step-icon">✓</div>
                        <div class="step-details">
                            <h5>Assigned to Municipal Engineer</h5>
                            <p>August 23, 2026 - 09:15 AM</p>
                        </div>
                    </div>
                    <div class="timeline-step active">
                        <div class="step-icon">⚙</div>
                        <div class="step-details">
                            <h5>Inspection & Repair Scheduled</h5>
                            <p>Estimated Completion: August 25, 2026</p>
                        </div>
                    </div>
                    <div class="timeline-step">
                        <div class="step-icon">✓</div>
                        <div class="step-details">
                            <h5>Resolution & Verification</h5>
                            <p>Pending</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        trackerResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
}

/* ==========================================================================
   8. THEME SWITCHER (LIGHT/DARK MODE)
   ========================================================================== */
function initTheme() {
    const themeBtn = document.querySelector('.theme-toggle');
    const savedTheme = localStorage.getItem('citycare-theme');

    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(themeBtn, savedTheme);
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';

            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('citycare-theme', newTheme);
            updateThemeIcon(themeBtn, newTheme);

            showToast(`Switched to ${newTheme} mode`, 'info');
        });
    }
}

function updateThemeIcon(btn, theme) {
    if (!btn) return;
    if (theme === 'dark') {
        btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
        btn.setAttribute('title', 'Switch to Light Mode');
    } else {
        btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
        btn.setAttribute('title', 'Switch to Dark Mode');
    }
}
