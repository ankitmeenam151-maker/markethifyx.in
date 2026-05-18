// 1. Intersection Observer for Smooth Fade-ins
document.addEventListener("DOMContentLoaded", () => {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(el => {
        observer.observe(el);
    });
});

// 2. Animated Number Counters
document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll('.counter');
    const speed = 100; // The lower the slower

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;
                    
                    const inc = target / speed;
                    
                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc);
                        setTimeout(updateCount, 20);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
});

// 3. FAQ Accordion Logic
document.addEventListener("DOMContentLoaded", () => {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Close all other open items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            // Toggle current item
            item.classList.toggle('active');
        });
    });
});

// 4. Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 5. Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            // Close mobile menu if open (assumes logic will be added for mobile menu later)
        }
    });
});

// 6. Services Detail Modal Logic
const servicesData = {
    seo: {
        title: "Search Engine Optimization",
        icon: '<i data-lucide="search"></i>',
        details: `
            <p>Our Search Engine Optimization (SEO) services put your business at the top of Google search results.</p>
            <ul>
                <li><strong>Keyword Strategy:</strong> Identifying high-value search terms.</li>
                <li><strong>On-Page Optimization:</strong> Enhancing code structure and content.</li>
                <li><strong>Link Building:</strong> Establishing high-authority digital PR.</li>
            </ul>
        `
    },
    ads: {
        title: "Performance Marketing",
        icon: '<i data-lucide="target"></i>',
        details: `
            <p>Data-driven paid advertising campaigns engineered for maximum Return on Ad Spend (ROAS).</p>
            <ul>
                <li><strong>Search Ads:</strong> Capture high-intent bottom-funnel traffic.</li>
                <li><strong>Social Ads:</strong> Hyper-targeted Meta/LinkedIn campaigns.</li>
                <li><strong>A/B Testing:</strong> Continuous optimization of ad creative.</li>
            </ul>
        `
    },
    social: {
        title: "Social Media Strategy",
        icon: '<i data-lucide="smartphone"></i>',
        details: `
            <p>Engaging organic content that builds brand loyalty and a passionate community.</p>
            <ul>
                <li><strong>Platform Strategy:</strong> Instagram, TikTok, LinkedIn.</li>
                <li><strong>Community Management:</strong> Fostering deep audience connections.</li>
                <li><strong>Influencer Partnerships:</strong> Leveraging key industry voices.</li>
            </ul>
        `
    },
    web: {
        title: "Premium Web Development",
        icon: '<i data-lucide="layout"></i>',
        details: `
            <p>Lightning-fast, visually stunning websites engineered for maximum conversions.</p>
            <ul>
                <li><strong>Custom UI/UX:</strong> Designs tailored to your specific audience.</li>
                <li><strong>Speed Optimization:</strong> Built for flawless core web vitals.</li>
                <li><strong>E-Commerce:</strong> Scalable and secure sales platforms.</li>
            </ul>
        `
    },
    design: {
        title: "Brand Identity",
        icon: '<i data-lucide="pen-tool"></i>',
        details: `
            <p>Striking visual assets and brand guidelines that set you apart from competitors.</p>
            <ul>
                <li><strong>Logo & Identity:</strong> Core visual language development.</li>
                <li><strong>Sales Collateral:</strong> High-end pitch decks and brochures.</li>
                <li><strong>Digital Assets:</strong> Social templates and ad creatives.</li>
            </ul>
        `
    },
    content: {
        title: "Content Production",
        icon: '<i data-lucide="video"></i>',
        details: `
            <p>High-end copywriting and multimedia that effectively communicates your value.</p>
            <ul>
                <li><strong>Video Marketing:</strong> Short-form and cinematic brand films.</li>
                <li><strong>Copywriting:</strong> High-converting landing page text.</li>
                <li><strong>SEO Content:</strong> Blog and resource center creation.</li>
            </ul>
        `
    }
};

const modal = document.getElementById('service-modal');
const modalTitle = document.getElementById('modal-title');
const modalIcon = document.getElementById('modal-icon');
const modalBody = document.getElementById('modal-body');
const closeModal = document.querySelector('.close-modal');
const serviceCards = document.querySelectorAll('.service-card[data-service]');

serviceCards.forEach(card => {
    card.addEventListener('click', () => {
        const serviceKey = card.getAttribute('data-service');
        const data = servicesData[serviceKey];
        
        if (data) {
            modalTitle.textContent = data.title;
            modalIcon.innerHTML = data.icon;
            modalBody.innerHTML = data.details;
            
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            lucide.createIcons();
        }
    });
});

if (closeModal) {
    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    });
}

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// 6b. Why Us Cards Modal Logic
const wcData = {
    results: {
        title: "Result-Driven Marketing",
        icon: '<i data-lucide="trending-up"></i>',
        details: `
            <p>We use data and analytics at every step to build campaigns that consistently deliver measurable outcomes.</p>
            <ul>
                <li><strong>Traffic Growth:</strong> SEO and paid ads that bring qualified visitors to your website.</li>
                <li><strong>Lead Generation:</strong> Targeted funnels designed to convert visitors into paying customers.</li>
                <li><strong>Sales Scaling:</strong> Continuous A/B testing and optimization to maximize your return on investment.</li>
                <li><strong>Monthly Reporting:</strong> Transparent performance reports with clear metrics and next steps.</li>
            </ul>
        `
    },
    strategy: {
        title: "Business Growth Strategy",
        icon: '<i data-lucide="target"></i>',
        details: `
            <p>Every brand is unique. We craft a custom digital growth roadmap tailored specifically to your business goals.</p>
            <ul>
                <li><strong>Market Research:</strong> In-depth competitor and audience analysis before every campaign.</li>
                <li><strong>Campaign Planning:</strong> A full-funnel strategy from awareness to conversion and retention.</li>
                <li><strong>KPI Alignment:</strong> We set clear, measurable goals so you always know what success looks like.</li>
                <li><strong>Quarterly Reviews:</strong> Strategy sessions to adapt and scale as your business evolves.</li>
            </ul>
        `
    },
    service: {
        title: "Fast & Reliable Service",
        icon: '<i data-lucide="zap"></i>',
        details: `
            <p>We respect your time and business. Every project is managed with discipline, speed, and zero compromise on quality.</p>
            <ul>
                <li><strong>On-Time Delivery:</strong> Strict project timelines with clear milestones and deadlines.</li>
                <li><strong>Dedicated Support:</strong> A direct point of contact available for queries and updates.</li>
                <li><strong>Quality Assurance:</strong> Multi-stage review process before any work goes live.</li>
                <li><strong>Rapid Turnaround:</strong> Fast execution without sacrificing precision or creativity.</li>
            </ul>
        `
    },
    partnership: {
        title: "Long-Term Partnership",
        icon: '<i data-lucide="handshake"></i>',
        details: `
            <p>We don't just run campaigns — we become a long-term extension of your marketing team, invested in your success.</p>
            <ul>
                <li><strong>Client-First Approach:</strong> Your goals become our goals from day one.</li>
                <li><strong>Continuous Optimization:</strong> We keep improving results month after month, not just at launch.</li>
                <li><strong>Proactive Communication:</strong> Regular updates, insights, and suggestions — no radio silence.</li>
                <li><strong>Scalable Plans:</strong> Our services grow with your business at every stage of success.</li>
            </ul>
        `
    }
};

const wcCards = document.querySelectorAll('.wc-card[data-wc]');
wcCards.forEach(card => {
    card.addEventListener('click', () => {
        const key = card.getAttribute('data-wc');
        const data = wcData[key];
        if (data && modal) {
            modalTitle.textContent = data.title;
            modalIcon.innerHTML = data.icon;
            modalBody.innerHTML = data.details;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            lucide.createIcons();
        }
    });
});

// 7. Form Submission Simulation
const form = document.querySelector('.contact-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = 'Sending...';
        btn.style.opacity = '0.7';
        
        setTimeout(() => {
            btn.innerHTML = 'Proposal Requested! <i data-lucide="check"></i>';
            btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            btn.style.opacity = '1';
            lucide.createIcons();
            
            form.reset();
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
                lucide.createIcons();
            }, 3000);
        }, 1500);
    });
}

// 8. Mobile Menu Logic
document.addEventListener("DOMContentLoaded", () => {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Toggle menu icon between menu and x
            const icon = mobileMenuBtn.querySelector('i');
            if (icon) {
                const isMenu = icon.getAttribute('data-lucide') === 'menu';
                if (isMenu) {
                    icon.setAttribute('data-lucide', 'x');
                } else {
                    icon.setAttribute('data-lucide', 'menu');
                }
                lucide.createIcons();
            }
        });
        
        // Close menu when clicking on a link
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons();
                }
            });
        });
    }
});
