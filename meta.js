// Force page to always load and start from the top by default
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Mobile Menu Toggle
    const menuToggleBtn = document.getElementById('menuToggle');
    const mobileNavDrawer = document.getElementById('mobileNav');
    
    if (menuToggleBtn && mobileNavDrawer) {
        let isMenuOpen = false;

        menuToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            isMenuOpen = !isMenuOpen;
            
            mobileNavDrawer.classList.toggle('active');
            
            // Toggle between Menu and Close icon
            if (isMenuOpen) {
                menuToggleBtn.innerHTML = '<i data-lucide="x" style="width: 24px; height: 24px;"></i>';
            } else {
                menuToggleBtn.innerHTML = '<i data-lucide="menu" style="width: 24px; height: 24px;"></i>';
            }
            
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        });

        // Close mobile nav when clicking a link
        const mobileLinks = mobileNavDrawer.querySelectorAll('.nav-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNavDrawer.classList.remove('active');
                menuToggleBtn.innerHTML = '<i data-lucide="menu" style="width: 24px; height: 24px;"></i>';
                isMenuOpen = false;
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }
            });
        });

        // Close mobile nav if clicking outside the menu
        document.addEventListener('click', (e) => {
            if (isMenuOpen && !mobileNavDrawer.contains(e.target) && !menuToggleBtn.contains(e.target)) {
                mobileNavDrawer.classList.remove('active');
                menuToggleBtn.innerHTML = '<i data-lucide="menu" style="width: 24px; height: 24px;"></i>';
                isMenuOpen = false;
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }
            }
        });
    }

    // 3. Scroll Reveal Animations
    const revealElements = document.querySelectorAll('.reveal');
    
    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger entries that appear at the same time
                    setTimeout(() => {
                        entry.target.classList.add('active');
                    }, index * 80);
                    // Unobserve after showing
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // 4. Tab Management for Pest Info Section
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    function switchTab(tabId) {
        // Remove active class from all buttons and tabs
        tabButtons.forEach(btn => {
            if (btn.dataset.tab === tabId) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        tabContents.forEach(content => {
            if (content.id === `tab-${tabId}`) {
                content.classList.add('active');
            } else {
                content.classList.remove('active');
            }
        });
    }

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            if (tabId) {
                switchTab(tabId);
            }
        });
    });

    // 5. Connect Service Card clicks to switch corresponding Pest Tabs
    const serviceTriggerCards = document.querySelectorAll('[data-trigger-tab]');
    
    serviceTriggerCards.forEach(card => {
        card.addEventListener('click', (e) => {
            const targetTab = card.dataset.triggerTab;
            const targetSection = document.getElementById('pests');
            
            if (targetTab && targetSection) {
                e.preventDefault();
                
                // Switch the tab
                switchTab(targetTab);
                
                // Smooth scroll to the tab section
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 6. Header Styling Adjustments on Scroll
    const mainHeader = document.querySelector('header');
    
    if (mainHeader) {
        window.addEventListener('scroll', () => {
            if (window.innerWidth > 1024) {
                if (window.scrollY > 40) {
                    mainHeader.style.boxShadow = '0 10px 30px rgba(15, 23, 42, 0.05)';
                    mainHeader.style.background = 'rgba(255, 255, 255, 0.9)';
                    mainHeader.style.height = '70px'; // Slightly shrink the navbar
                } else {
                    mainHeader.style.boxShadow = 'none';
                    mainHeader.style.background = 'rgba(255, 255, 255, 0.8)';
                    mainHeader.style.height = '80px';
                }
            } else {
                // Clear inline height on mobile to let CSS Media Queries override it cleanly
                mainHeader.style.height = '';
                if (window.scrollY > 10) {
                    mainHeader.style.boxShadow = '0 10px 30px rgba(15, 23, 42, 0.08)';
                    mainHeader.style.background = 'rgba(255, 255, 255, 0.95)';
                } else {
                    mainHeader.style.boxShadow = 'none';
                    mainHeader.style.background = 'rgba(255, 255, 255, 0.9)';
                }
            }
        });
    }


});
