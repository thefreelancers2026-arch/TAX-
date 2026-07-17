lucide.createIcons();

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // Preloader
    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        setTimeout(() => {
            if(preloader) preloader.classList.add('hidden');
        }, 500); // 500ms delay to ensure the animation is seen and feels smooth
    });

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on initial load

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            
            // Adjust mobile menu button icon
            const icon = mobileMenuBtn.querySelector('i');
            if (mobileMenu.classList.contains('active')) {
                icon.setAttribute('data-lucide', 'x');
                navbar.classList.add('scrolled'); // Force solid background
            } else {
                icon.setAttribute('data-lucide', 'menu');
                handleScroll(); // Revert to scroll logic
            }
            lucide.createIcons();
        });
    }

    const navLinks = document.querySelectorAll('.nav-links a, .mobile-link');
    navLinks.forEach(link => {
        if (!link.id.includes('modal-btn')) {
            link.addEventListener('click', () => {
                if(mobileMenu.classList.contains('active')) {
                    mobileMenu.classList.remove('active');
                    const icon = mobileMenuBtn.querySelector('i');
                    icon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons();
                    handleScroll();
                }
            });
        }
    });

    // Modal Logic & WhatsApp Integration
    const modal = document.getElementById('booking-modal');
    const openBtns = [
        document.getElementById('hero-open-modal-btn')
    ];
    const closeBtn = document.getElementById('close-modal-btn');
    const form = document.getElementById('booking-form');

    openBtns.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                modal.classList.add('show');
                if(mobileMenu.classList.contains('active')) {
                    mobileMenu.classList.remove('active');
                }
            });
        }
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('show');
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('b-name').value;
            const service = document.getElementById('b-service').value;
            const details = document.getElementById('b-details').value;

            const text = `Hello Shidher & Co,\nI would like to book a consultation.\n\n*Name:* ${name}\n*Service Required:* ${service}\n*Details:* ${details}`;
            
            // Primary number from the client's business card
            const phone = "918838366141"; 
            const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
            
            window.open(url, '_blank');
            modal.classList.remove('show');
            form.reset();
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
