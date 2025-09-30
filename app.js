// Smart Vibration Scanner Arabic Website JavaScript

// DOM elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const contactForm = document.getElementById('contactForm');
const successModal = document.getElementById('successModal');

// Initialize application
document.addEventListener('DOMContentLoaded', function () {
    initializeNavigation();
    initializeCounters();
    initializeCharts();
    initializeFormHandling();
    initializeScrollEffects();
    initializeRTLSupport();
});

// RTL Support and Arabic Text Handling
function initializeRTLSupport() {
    // Ensure proper RTL direction
    document.documentElement.setAttribute('dir', 'rtl');
    document.documentElement.setAttribute('lang', 'ar');

    // Fix chart labels for RTL
    if (typeof Chart !== 'undefined') {
        Chart.defaults.font.family = 'Cairo, Arial, sans-serif';
        Chart.defaults.plugins.legend.rtl = true;
        Chart.defaults.plugins.tooltip.rtl = true;
    }
}

// Navigation functionality
function initializeNavigation() {
    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function (e) {
            if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function () {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed nav
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Update active nav link on scroll
    window.addEventListener('scroll', updateActiveNavLink);
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Animated counters
function initializeCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                animateCounter(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        counter.textContent = '0'; // Start from 0
        observer.observe(counter);
    });
}

function animateCounter(element) {
    const target = parseInt(element.dataset.target);
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Chart initialization
function initializeCharts() {
    // Wait for Chart.js to load
    if (typeof Chart === 'undefined') {
        setTimeout(initializeCharts, 100);
        return;
    }

    createProblemCostChart();
    createMarketGrowthChart();
    // تم إلغاء إنشاء مخطط الإيرادات لأنه لم يعد عرضًا استثمارًا
    // createRevenueChart(); 
}

function createProblemCostChart() {
    const ctx = document.getElementById('problemCostChart');
    if (!ctx) return;

    try {
        const chart = new Chart(ctx, {
            type: 'bar',
            data: {
                // حذف "التصوير الحراري"
                labels: ['اختبار EL', 'فوتولومينيسنس', 'الماسح الذكي'],
                datasets: [{
                    label: 'التكلفة الرأسمالية (ريال سعودي)',
                    // حذف قيمة "التصوير الحراري" وتعديل سعر "الماسح الذكي" إلى 3900 ر.س
                    data: [112500, 75000, 3900],
                    backgroundColor: ['#B4413C', '#DB4545', '#1FB8CD'],
                    borderColor: ['#8B0000', '#8B0000', '#006C35'],
                    borderWidth: 2,
                    borderRadius: 8,
                    borderSkipped: false,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y',
                plugins: {
                    title: {
                        display: true,
                        text: 'مقارنة التكلفة الرأسمالية لطرق الفحص',
                        font: {
                            size: 16,
                            weight: 'bold',
                            family: 'Cairo'
                        },
                        color: '#134252'
                    },
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'التكلفة (ريال سعودي)',
                            color: '#626C71',
                            font: {
                                family: 'Cairo'
                            }
                        },
                        ticks: {
                            color: '#626C71',
                            font: {
                                family: 'Cairo'
                            },
                            callback: function (value) {
                                if (value >= 1000) {
                                    return (value / 1000) + 'K ر.س';
                                }
                                return value + ' ر.س';
                            }
                        },
                        grid: {
                            color: 'rgba(98, 108, 113, 0.1)'
                        }
                    },
                    y: {
                        ticks: {
                            color: '#626C71',
                            font: {
                                family: 'Cairo'
                            }
                        },
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    } catch (error) {
        console.error('Error creating problem cost chart:', error);
        handleChartError('problemCostChart', error);
    }
}

function createMarketGrowthChart() {
    const ctx = document.getElementById('marketGrowthChart');
    if (!ctx) return;

    try {
        const chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['2024', '2025', '2026', '2027', '2028', '2029', '2030'],
                datasets: [{
                    label: 'حجم سوق الطاقة الشمسية (مليار ريال سعودي)',
                    data: [22.5, 31.4, 43.7, 60.9, 84.9, 118.3, 164.8],
                    borderColor: '#8B0000',
                    backgroundColor: 'rgba(139, 0, 0, 0.1)',
                    borderWidth: 4,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#DAA520',
                    pointBorderColor: '#8B0000',
                    pointBorderWidth: 3,
                    pointRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'نمو سوق الطاقة الشمسية في المملكة العربية السعودية (المشكلة التي يخدمها الحل)',
                        font: {
                            size: 16,
                            weight: 'bold',
                            family: 'Cairo'
                        },
                        color: '#134252'
                    },
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'حجم السوق (مليار ريال سعودي)',
                            color: '#626C71',
                            font: {
                                family: 'Cairo'
                            }
                        },
                        ticks: {
                            color: '#626C71',
                            font: {
                                family: 'Cairo'
                            },
                            callback: function (value) {
                                return value + ' مليار ر.س';
                            }
                        },
                        grid: {
                            color: 'rgba(98, 108, 113, 0.1)'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'السنة',
                            color: '#626C71',
                            font: {
                                family: 'Cairo'
                            }
                        },
                        ticks: {
                            color: '#626C71',
                            font: {
                                family: 'Cairo'
                            }
                        },
                        grid: {
                            color: 'rgba(98, 108, 113, 0.1)'
                        }
                    }
                }
            }
        });
    } catch (error) {
        console.error('Error creating market growth chart:', error);
        handleChartError('marketGrowthChart', error);
    }
}

// تم إلغاء دالة createRevenueChart()
// function createRevenueChart() { /* ... */ }

// Form handling - Fixed validation logic
function initializeFormHandling() {
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmission);
    }
}

function handleFormSubmission(e) {
    e.preventDefault();

    // Get form data correctly
    const formData = new FormData(contactForm);
    const data = {
        name: formData.get('name')?.trim(),
        company: formData.get('company')?.trim(),
        email: formData.get('email')?.trim(),
        phone: formData.get('phone')?.trim(),
        interest: formData.get('interest'),
        message: formData.get('message')?.trim()
    };

    console.log('Form data:', data); // Debug log

    // Validate required fields
    if (!data.name) {
        showFormError('يرجى إدخال الاسم الكامل.');
        focusField('name');
        return;
    }

    if (!data.company) {
        showFormError('يرجى إدخال اسم الشركة.');
        focusField('company');
        return;
    }

    if (!data.email) {
        showFormError('يرجى إدخال البريد الإلكتروني.');
        focusField('email');
        return;
    }

    if (!data.interest) {
        showFormError('يرجى اختيار نوع الطلب.');
        focusField('interest');
        return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showFormError('يرجى إدخال عنوان بريد إلكتروني صحيح.');
        focusField('email');
        return;
    }

    // Validate phone if provided
    if (data.phone && data.phone.length > 0) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{8,20}$/;
        if (!phoneRegex.test(data.phone)) {
            showFormError('يرجى إدخال رقم هاتف صحيح.');
            focusField('phone');
            return;
        }
    }

    // If all validation passes, simulate form submission
    simulateFormSubmission(data);
}

function showFormError(message) {
    // Remove existing error messages
    const existingError = contactForm.querySelector('.form-error');
    if (existingError) {
        existingError.remove();
    }

    // Create and show error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'form-error';
    errorDiv.style.cssText = `
        color: #8B0000;
        background: rgba(139, 0, 0, 0.1);
        padding: 12px;
        border-radius: 6px;
        margin-bottom: 16px;
        border: 1px solid rgba(139, 0, 0, 0.3);
        font-size: 14px;
        text-align: center;
    `;
    errorDiv.textContent = message;

    contactForm.insertBefore(errorDiv, contactForm.firstChild);

    // Auto-remove error after 5 seconds
    setTimeout(() => {
        if (errorDiv.parentNode) {
            errorDiv.remove();
        }
    }, 5000);
}

function focusField(fieldName) {
    const field = document.getElementById(fieldName);
    if (field) {
        field.focus();
        field.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

function simulateFormSubmission(data) {
    // Show loading state
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'جاري الإرسال...';
    submitButton.disabled = true;
    submitButton.style.opacity = '0.7';

    // Simulate API call
    setTimeout(() => {
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        submitButton.style.opacity = '1';

        // Clear form
        contactForm.reset();

        // Remove any error messages
        const errorDiv = contactForm.querySelector('.form-error');
        if (errorDiv) {
            errorDiv.remove();
        }

        // Show success modal
        showModal();

        // Log data (in real app, this would be sent to server)
        console.log('Technical inquiry submitted:', data);

        // Track conversion event
        trackEvent('Contact', 'Form Submission', data.interest);
    }, 1500);
}

function showModal() {
    if (successModal) {
        successModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';

        // Focus trap for accessibility
        const focusableElements = successModal.querySelectorAll('button, [tabindex]:not([tabindex="-1"])');
        if (focusableElements.length > 0) {
            focusableElements[0].focus();
        }
    }
}

function closeModal() {
    if (successModal) {
        successModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

// Close modal when clicking backdrop
if (successModal) {
    successModal.addEventListener('click', function (e) {
        if (e.target === successModal || e.target.classList.contains('modal-backdrop')) {
            closeModal();
        }
    });
}

// Scroll effects and animations
function initializeScrollEffects() {
    // Parallax effect for hero section
    window.addEventListener('scroll', handleScrollEffects);

    // Fade in animation for cards
    const animatedElements = document.querySelectorAll('.problem-card, .fin-card, .component-card, .advantage, .market-stat');

    if ('IntersectionObserver' in window) {
        const cardObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                    entry.target.classList.add('animated');
                    // Staggered animation delay
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 50);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        animatedElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            cardObserver.observe(element);
        });
    } else {
        // Fallback for browsers without IntersectionObserver
        animatedElements.forEach(element => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        });
    }

    // Timeline animation
    const timelineItems = document.querySelectorAll('.timeline-item');
    if ('IntersectionObserver' in window) {
        const timelineObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('timeline-animated')) {
                    entry.target.classList.add('timeline-animated');
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.2 });

        timelineItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px)';
            item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            timelineObserver.observe(item);
        });
    } else {
        timelineItems.forEach(item => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        });
    }
}

// إلغاء تأثير الشفافية على شريط التنقل (navbar) لجعله أكثر احترافية ووضوحاً
function handleScrollEffects() {
    const scrolled = window.pageYOffset;

    // Navbar background opacity based on scroll - DISABLED FOR CLEANER DESIGN
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        // const opacity = Math.min(0.5 + (scrolled / 200), 0.95);
        // navbar.style.background = `rgba(139, 0, 0, ${opacity})`;
        navbar.style.background = `var(--color-saudi-red)`; // تثبيت اللون الأحمر
    }

    // Parallax effect for hero background
    const hero = document.querySelector('.hero');
    if (hero && scrolled < hero.offsetHeight) {
        const parallaxSpeed = scrolled * 0.3;
        // hero.style.backgroundPositionY = `${parallaxSpeed}px`; // إيقاف لتصميم أنظف
    }
}

// Utility functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });

        // Track navigation click
        trackEvent('Navigation', 'Section Click', sectionId);
    }
}

// Download functionality
function downloadExecutiveSummary() {
    alert('سيتم إرسال الملخص الفني المفصل إلى بريدك الإلكتروني.');
    trackEvent('Download', 'Technical Summary', 'Request');
}

// Analytics tracking
function trackEvent(category, action, label) {
    console.log(`تتبع الأحداث: ${category} - ${action} - ${label}`);
}

// Export functions for global access
window.scrollToSection = scrollToSection;
window.closeModal = closeModal;
window.downloadExecutiveSummary = downloadExecutiveSummary;

// Performance optimization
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

// Debounced scroll handlers
const debouncedScrollEffects = debounce(handleScrollEffects, 16);
const debouncedUpdateNav = debounce(updateActiveNavLink, 100);

window.addEventListener('scroll', debouncedScrollEffects);
window.addEventListener('scroll', debouncedUpdateNav);

// Error handling for charts
function handleChartError(chartId, error) {
    console.error(`خطأ في تحميل الرسم البياني ${chartId}:`, error);
    const container = document.getElementById(chartId);
    if (container) {
        container.innerHTML = '<div style="text-align: center; padding: 40px; color: #626C71; font-family: Cairo;">البيانات غير متوفرة مؤقتاً</div>';
    }
}

// Keyboard accessibility
document.addEventListener('keydown', function (e) {
    // Close modal with Escape key
    if (e.key === 'Escape' && successModal && !successModal.classList.contains('hidden')) {
        closeModal();
    }

    // Close mobile menu with Escape key
    if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Add focus indicators for accessibility
function addFocusIndicators() {
    const focusableElements = document.querySelectorAll('button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])');
    focusableElements.forEach(element => {
        element.addEventListener('focus', function () {
            if (!this.matches(':hover')) {
                this.style.outline = '3px solid rgba(139, 0, 0, 0.4)';
                this.style.outlineOffset = '2px';
            }
        });

        element.addEventListener('blur', function () {
            this.style.outline = '';
            this.style.outlineOffset = '';
        });
    });
}

// Initialize focus indicators
addFocusIndicators();

// Handle window resize
window.addEventListener('resize', debounce(() => {
    // Close mobile menu on resize to larger screen
    if (window.innerWidth > 768 && hamburger && navMenu) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
}, 250));

// Initialize theme transitions
function initializeThemeTransitions() {
    const root = document.documentElement;
    root.style.transition = 'background-color 0.3s ease, color 0.3s ease';
}

initializeThemeTransitions();

// Simple browser support check
function checkBrowserSupport() {
    const features = {
        intersectionObserver: 'IntersectionObserver' in window,
        serviceWorker: 'serviceWorker' in navigator,
        flexbox: CSS.supports('display', 'flex'),
        grid: CSS.supports('display', 'grid')
    };

    if (!features.intersectionObserver) {
        console.warn('IntersectionObserver غير مدعوم، سيتم استخدام البديل');
    }

    return features;
}

checkBrowserSupport();

// Global error handling
window.addEventListener('error', function (e) {
    console.error('خطأ JavaScript:', e.error);
    trackEvent('Error', 'JavaScript Error', e.message);
});

// Page performance tracking
window.addEventListener('load', function () {
    const loadTime = performance.now();
    trackEvent('Performance', 'Page Load Time', Math.round(loadTime));
    console.log(`وقت تحميل الصفحة: ${Math.round(loadTime)}ms`);
});

// Page visibility tracking
document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
        trackEvent('Engagement', 'Page Hidden', Date.now());
    } else {
        trackEvent('Engagement', 'Page Visible', Date.now());
    }
});