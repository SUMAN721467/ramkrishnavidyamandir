// script.js

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li a');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Toggle icon between bars and times
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = hamburger.querySelector('i');
            if(icon) {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    });
    // 2. Sticky Navbar, Back to Top and Announcement Bar
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');
    const announcementBar = document.getElementById('announcement-bar');

    const adjustNavbarLayout = () => {
        if (announcementBar && navbar) {
            const barHeight = announcementBar.offsetHeight;
            navbar.style.top = `${barHeight}px`;
            document.body.style.paddingTop = `${barHeight}px`;
            
            // Adjust mobile nav links top position and height dynamically
            if (window.innerWidth <= 1024 && navLinks) {
                navLinks.style.top = `${barHeight + navbar.offsetHeight}px`;
                navLinks.style.height = `calc(100vh - ${barHeight + navbar.offsetHeight}px)`;
            }
        }
    };

    // Use ResizeObserver to dynamically update offsets whenever announcement bar or navbar changes size
    if (announcementBar && navbar) {
        const observer = new ResizeObserver(() => {
            adjustNavbarLayout();
        });
        observer.observe(announcementBar);
        
        // Also observe navbar to handle scrolled padding changes
        const navbarObserver = new ResizeObserver(() => {
            adjustNavbarLayout();
        });
        navbarObserver.observe(navbar);
    }

    window.addEventListener('scroll', () => {
        // Sticky Navbar
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to Top Button
        if (window.scrollY > 500) {
            backToTop.classList.add('active');
        } else {
            backToTop.classList.remove('active');
        }
    });

    // 3. Scroll Reveal Animations
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100; // Trigger point

        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    };

    // Initial check on load
    revealOnScroll();
    
    // Check on scroll
    window.addEventListener('scroll', revealOnScroll);

    // 4. Smooth Scrolling for Anchor Links (fallback/enhancement to CSS scroll-behavior)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
});
