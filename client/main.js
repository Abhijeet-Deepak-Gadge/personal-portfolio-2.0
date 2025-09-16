/**
 * WebCraft Pro - Main JavaScript
 * Professional Portfolio Website with Interactive Features
 * Author: WebCraft Team
 * Version: 1.0
 */

// Global Variables
let isTyping = false;
let currentTestimonial = 0;
let chatHistory = [];

// Error Handler
window.addEventListener('error', function(event) {
    console.error('Global error:', event.error);
    showToast('Something went wrong. Please try again.', 'error');
});

// Promise Rejection Handler
window.addEventListener('unhandledrejection', function(event) {
    console.error('Unhandled promise rejection:', event.reason);
    showToast('An unexpected error occurred.', 'error');
});

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    try {
        initializeWebsite();
    } catch (error) {
        console.error('Initialization error:', error);
        handleError(error);
    }
});

// Initialize Website
function initializeWebsite() {
    // Remove preloader
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.classList.add('hide');
            setTimeout(() => preloader.style.display = 'none', 500);
        }
    }, 1500);

    // Initialize components
    initNavigation();
    initParallax();
    initParticles();
    initCounters();
    initPortfolio();
    initTestimonials();
    initAOS();
    initChatbot();
    initFormValidation();
    initSmoothScroll();
}

// Navigation
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        try {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        } catch (error) {
            console.error('Scroll navigation error:', error);
        }
    });

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
}

// Parallax Effect
function initParallax() {
    const parallaxElements = document.querySelectorAll('.parallax-layer');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Particle Animation
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 20 + 's';
    particle.style.animationDuration = (Math.random() * 20 + 10) + 's';
    container.appendChild(particle);
}

// Number Counter Animation
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;

    const countUp = (counter) => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const increment = target / speed;

        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(() => countUp(counter), 1);
        } else {
            counter.innerText = target;
        }
    };

    // Intersection Observer for counters
    const observerOptions = {
        threshold: 0.7,
        rootMargin: '0px 0px -100px 0px'
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                countUp(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Portfolio Filter
function initPortfolio() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// View Project
function viewProject(projectId) {
    try {
        showToast(`Opening ${projectId} project...`, 'success');
        // In real implementation, this would open the project
        console.log('Viewing project:', projectId);
    } catch (error) {
        handleError(error);
    }
}

// Show Project Details
function showProjectDetails(projectId) {
    const projectData = {
        'luxstore': {
            title: 'LuxStore Premium',
            description: 'A high-end fashion e-commerce platform with advanced filtering, wishlist functionality, and secure payment integration.',
            technologies: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js'],
            features: ['Responsive Design', 'Payment Gateway', 'Admin Dashboard', 'Real-time Inventory'],
            timeline: '6 weeks',
            result: '150% increase in sales'
        },
        'techstartup': {
            title: 'TechStartup Landing',
            description: 'Modern SaaS landing page with scroll animations, interactive demos, and conversion-optimized design.',
            technologies: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'Webpack'],
            features: ['Parallax Effects', 'Video Background', 'Form Integration', 'A/B Testing'],
            timeline: '3 weeks',
            result: '200% increase in conversions'
        },
        'taskflow': {
            title: 'TaskFlow Pro',
            description: 'Comprehensive project management web application with real-time collaboration features.',
            technologies: ['Vue.js', 'Firebase', 'Chart.js', 'WebSocket'],
            features: ['Real-time Updates', 'Gantt Charts', 'Team Chat', 'File Sharing'],
            timeline: '8 weeks',
            result: '500+ active users'
        }
    };

    const project = projectData[projectId] || projectData['luxstore'];
    
    const modalContent = `
        <h2>${project.title}</h2>
        <p>${project.description}</p>
        <div style="margin: 20px 0;">
            <h3 style="color: var(--primary-color); margin-bottom: 10px;">Technologies Used</h3>
            <div style="display: flex; flex-wrap: wrap; gap: 10px;">
                ${project.technologies.map(tech => `<span style="background: var(--gradient-primary); color: var(--bg-primary); padding: 5px 15px; border-radius: 20px; font-size: 0.9rem;">${tech}</span>`).join('')}
            </div>
        </div>
        <div style="margin: 20px 0;">
            <h3 style="color: var(--primary-color); margin-bottom: 10px;">Key Features</h3>
            <ul style="color: var(--text-muted); list-style: none;">
                ${project.features.map(feature => `<li style="padding: 5px 0;"><i class="fas fa-check" style="color: var(--primary-color); margin-right: 10px;"></i>${feature}</li>`).join('')}
            </ul>
        </div>
        <div style="display: flex; gap: 30px; margin-top: 30px;">
            <div>
                <strong style="color: var(--primary-color);">Timeline:</strong>
                <p style="color: var(--text-muted);">${project.timeline}</p>
            </div>
            <div>
                <strong style="color: var(--primary-color);">Result:</strong>
                <p style="color: var(--text-muted);">${project.result}</p>
            </div>
        </div>
    `;

    document.getElementById('modalContent').innerHTML = modalContent;
    document.getElementById('projectModal').classList.add('show');
}

// Close Modal
function closeModal() {
    document.getElementById('projectModal').classList.remove('show');
}

// Click outside modal to close
document.getElementById('projectModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// Testimonials
function initTestimonials() {
    // Auto-rotate testimonials
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % 3;
        changeTestimonial(currentTestimonial);
    }, 5000);
}

function changeTestimonial(index) {
    const testimonials = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');

    testimonials.forEach((testimonial, i) => {
        testimonial.classList.toggle('active', i === index);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });

    currentTestimonial = index;
}

// AI Chatbot
function initChatbot() {
    // Initialize with welcome message
    chatHistory = [
        {
            type: 'bot',
            message: 'Hello! 👋 I\'m your WebCraft Assistant. How can I help you today?'
        }
    ];
}

function toggleChat() {
    const chatbot = document.getElementById('chatbot');
    chatbot.classList.toggle('show');
    
    // Remove notification when chat is opened
    const notification = document.querySelector('.chat-notification');
    if (notification && chatbot.classList.contains('show')) {
        notification.style.display = 'none';
    }
}

function openChat() {
    const chatbot = document.getElementById('chatbot');
    chatbot.classList.add('show');
    const notification = document.querySelector('.chat-notification');
    if (notification) {
        notification.style.display = 'none';
    }
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    try {
        // Add user message
        addMessageToChat(message, 'user');
        
        // Clear input
        input.value = '';
        
        // Show typing indicator
        showTypingIndicator();
        
        // Process message and generate response
        setTimeout(() => {
            const response = generateBotResponse(message);
            removeTypingIndicator();
            addMessageToChat(response, 'bot');
        }, 1500);
    } catch (error) {
        console.error('Chat error:', error);
        removeTypingIndicator();
        addMessageToChat('Sorry, I encountered an error. Please try again.', 'bot');
    }
}

function addMessageToChat(message, type) {
    const chatMessages = document.getElementById('chatMessages');
    
    const messageDiv = document.createElement('div');
    messageDiv.className = type === 'bot' ? 'bot-message' : 'user-message';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.innerHTML = type === 'bot' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    content.textContent = message;
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Add to history
    chatHistory.push({ type, message });
}

function showTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    
    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';
    typingDiv.id = 'typingIndicator';
    
    for (let i = 0; i < 3; i++) {
        const dot = document.createElement('div');
        dot.className = 'typing-dot';
        typingDiv.appendChild(dot);
    }
    
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    isTyping = true;
}

function removeTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.remove();
    }
    isTyping = false;
}

function generateBotResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    // AI-like responses based on keywords
    const responses = {
        pricing: "Our pricing starts at ₹4999 for a basic website. We have three main packages: Starter ($499), Professional ($1,299), and Enterprise ($2,999). Each package includes different features and support levels. Would you like to know more about a specific package?",
        
        services: "We offer three main services: 1) Static Websites - Perfect for portfolios and business sites, 2) E-Commerce Solutions - Complete online stores with payment integration, and 3) Progressive Web Apps - Modern applications that work offline. Which service interests you most?",
        
        timeline: "Project timelines vary based on complexity. Typically: Simple websites take 1-2 weeks, E-commerce sites take 3-4 weeks, and Complex web applications take 4-8 weeks. We always deliver on time!",
        
        contact: "You can reach us through: Email: hello@webcraftpro.com, Phone: +91-7338224842, or WhatsApp (click the green button on the left). You can also fill out the contact form on our website.",
        
        portfolio: "We've completed over 5+ projects! Some highlights include LuxStore (e-commerce), TechStartup Landing (SaaS), and TaskFlow Pro (web app). Check our portfolio section to see more examples of our work.",
        
        process: "Our process has 4 steps: 1) Discovery - We understand your needs, 2) Design - We create stunning mockups, 3) Development - We build your website, 4) Launch - We deploy and provide support. The entire process is transparent and collaborative!",
        
        technologies: "We use cutting-edge technologies including HTML5, CSS3, JavaScript, React, Vue.js, Node.js, and more. We choose the best tech stack based on your project requirements.",
        
        support: "All our packages include post-launch support. Starter gets 1 month, Professional gets 6 months, and Enterprise gets 1 year of support. We also offer extended support plans.",
        
        ecommerce: "Our e-commerce solutions include: Product catalog, Shopping cart, Secure payment processing, Inventory management, Order tracking, Customer accounts, and Admin dashboard. Everything you need to sell online!",
        
        seo: "Yes! All our websites are SEO-optimized with: Clean code structure, Fast loading speeds, Mobile responsiveness, Meta tags optimization, Schema markup, and XML sitemaps. We help you rank better on Google!",
        
        responsive: "Absolutely! Every website we create is fully responsive and works perfectly on all devices - desktops, tablets, and smartphones. Mobile-first design is our standard approach.",
        
        custom: "Yes, we love custom projects! Tell us your unique requirements, and we'll create a tailored solution just for you. No project is too complex for our team.",
        
        payment: "We accept multiple payment methods: Credit/Debit cards, PayPal, Bank transfers, and cryptocurrency. We typically require 50% upfront and 50% upon completion.",
        
        revisions: "We offer unlimited revisions during the design phase and 2 rounds of revisions during development. We want you to be 100% satisfied with your website!",
        
        hosting: "We can recommend reliable hosting providers or manage hosting for you. We work with top providers like AWS, Netlify, and Vercel for optimal performance.",
        
        maintenance: "We offer maintenance packages that include: Regular updates, Security patches, Content updates, Performance optimization, and Technical support. Keep your site running smoothly!"
    };
    
    // Check for keyword matches
    for (const [keyword, response] of Object.entries(responses)) {
        if (lowerMessage.includes(keyword)) {
            return response;
        }
    }
    
    // Check for greetings
    if (lowerMessage.match(/^(hi|hello|hey|greetings)/)) {
        return "Hello! Welcome to WebCraft Pro. I'm here to help you with any questions about our web development services. What would you like to know?";
    }
    
    // Check for thanks
    if (lowerMessage.includes('thank')) {
        return "You're welcome! If you have any more questions or are ready to start your project, feel free to ask!";
    }
    
    // Check for bye
    if (lowerMessage.match(/(bye|goodbye|see you)/)) {
        return "Thank you for chatting with us! Feel free to reach out anytime. Have a great day! 👋";
    }
    
    // Check for quote/start
    if (lowerMessage.includes('quote') || lowerMessage.includes('start') || lowerMessage.includes('begin')) {
        return "Great! To get started with a quote, please fill out our contact form or click the WhatsApp button to chat with our team directly. We'll respond within 24 hours with a detailed proposal!";
    }
    
    // Default response with suggestions
    const suggestions = [
        "Could you tell me more about your project requirements?",
        "What type of website are you looking to create?",
        "Would you like to know about our pricing packages?",
        "Are you interested in seeing our portfolio?",
        "Would you like to schedule a consultation?"
    ];
    
    const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
    
    return `I'd be happy to help you with that! ${randomSuggestion} You can also ask me about our services, pricing, timeline, or technologies we use.`;
}

// Form Validation
function initFormValidation() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    // Add real-time validation
    const inputs = form.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => {
            if (input.classList.contains('error')) {
                validateField(input);
            }
        });
    });
}

function validateField(field) {
    const errorMsg = field.parentElement.querySelector('.error-message');
    let isValid = true;
    let message = '';

    // Remove previous error state
    field.classList.remove('error');
    if (errorMsg) errorMsg.classList.remove('show');

    // Validation rules
    if (field.hasAttribute('required') && !field.value.trim()) {
        isValid = false;
        message = 'This field is required';
    } else if (field.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
            isValid = false;
            message = 'Please enter a valid email address';
        }
    } else if (field.type === 'tel' && field.value) {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(field.value)) {
            isValid = false;
            message = 'Please enter a valid phone number';
        }
    } else if (field.name === 'message' && field.value.length < 10) {
        isValid = false;
        message = 'Message must be at least 10 characters';
    }

    // Show error if invalid
    if (!isValid) {
        field.classList.add('error');
        if (errorMsg) {
            errorMsg.textContent = message;
            errorMsg.classList.add('show');
        }
    }

    return isValid;
}

// Handle Contact Form
function handleContactForm(event) {
    event.preventDefault();
    
    try {
        const form = event.target;
        const inputs = form.querySelectorAll('input, textarea, select');
        let isFormValid = true;

        // Validate all fields
        inputs.forEach(input => {
            if (!validateField(input)) {
                isFormValid = false;
            }
        });

        if (!isFormValid) {
            showToast('Please fix the errors in the form', 'error');
            return;
        }

        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        // Simulate form submission
        console.log('Form data:', data);
        
        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // Reset form
            form.reset();
            
            // Restore button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Show success message
            showToast('Message sent successfully! We\'ll get back to you soon.', 'success');
            
            // Optional: Send thank you message in chat
            setTimeout(() => {
                openChat();
                addMessageToChat('Thank you for contacting us! We\'ve received your message and will respond within 24 hours.', 'bot');
            }, 1000);
        }, 2000);
        
    } catch (error) {
        console.error('Form submission error:', error);
        showToast('Failed to send message. Please try again.', 'error');
        handleError(error);
    }
}

// Handle Newsletter
function handleNewsletter(event) {
    event.preventDefault();
    
    try {
        const form = event.target;
        const email = form.querySelector('input[type="email"]').value;
        
        if (!email) {
            showToast('Please enter your email address', 'error');
            return;
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showToast('Please enter a valid email address', 'error');
            return;
        }

        // Simulate subscription
        console.log('Newsletter subscription:', email);
        
        // Reset form
        form.reset();
        
        // Show success message
        showToast('Successfully subscribed to newsletter!', 'success');
        
    } catch (error) {
        console.error('Newsletter error:', error);
        showToast('Subscription failed. Please try again.', 'error');
    }
}

// Select Pricing Plan
function selectPlan(planName) {
    try {
        // Store selected plan
        sessionStorage.setItem('selectedPlan', planName);
        
        // Open chat with plan info
        openChat();
        
        setTimeout(() => {
            const planMessage = `I'm interested in the ${planName.charAt(0).toUpperCase() + planName.slice(1)} plan`;
            addMessageToChat(planMessage, 'user');
            
            setTimeout(() => {
                const response = `Excellent choice! The ${planName.charAt(0).toUpperCase() + planName.slice(1)} plan is perfect for your needs. To get started, please fill out our contact form or click the WhatsApp button to speak with our team directly. We'll prepare a detailed proposal for you!`;
                addMessageToChat(response, 'bot');
            }, 1000);
        }, 500);
        
    } catch (error) {
        console.error('Plan selection error:', error);
        handleError(error);
    }
}

// Smooth Scroll
function initSmoothScroll() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Scroll to Section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Initialize AOS (Animate on Scroll)
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100,
            easing: 'ease-out'
        });
    }
}

// Toast Notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    const icon = toast.querySelector('i');
    
    // Set message
    toastMessage.textContent = message;
    
    // Set icon based on type
    if (type === 'error') {
        icon.className = 'fas fa-exclamation-circle';
        toast.style.background = 'linear-gradient(135deg, #ff4444, #cc0000)';
    } else {
        icon.className = 'fas fa-check-circle';
        toast.style.background = 'var(--gradient-primary)';
    }
    
    // Show toast
    toast.classList.add('show');
    
    // Hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Error Handler
function handleError(error) {
    console.error('Application error:', error);
    
    // Log to error tracking service (if implemented)
    if (window.errorTracker) {
        window.errorTracker.log(error);
    }
    
    // Show user-friendly message
    showToast('Something went wrong. Please try again.', 'error');
}

// Performance Monitoring
function monitorPerformance() {
    if ('performance' in window && 'PerformanceObserver' in window) {
        // Monitor long tasks
        try {
            const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    if (entry.duration > 50) {
                        console.warn('Long task detected:', entry);
                    }
                }
            });
            observer.observe({ entryTypes: ['longtask'] });
        } catch (e) {
            console.log('PerformanceObserver not supported');
        }
    }
}

// Initialize performance monitoring
monitorPerformance();

// Prevent right-click (optional - remove if not needed)
document.addEventListener('contextmenu', function(e) {
    // Allow right-click in development mode
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        return true;
    }
    // Uncomment to prevent right-click in production
    // e.preventDefault();
    // return false;
});

// Service Worker Registration (for PWA support)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment when service worker is implemented
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(err => console.log('SW registration failed'));
    });
}

// Export functions for global use
window.WebCraftPro = {
    viewProject,
    showProjectDetails,
    closeModal,
    changeTestimonial,
    toggleChat,
    openChat,
    handleChatKeyPress,
    sendMessage,
    handleContactForm,
    handleNewsletter,
    selectPlan,
    scrollToSection,
    showToast
};