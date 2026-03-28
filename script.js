// script.js
gsap.registerPlugin(ScrollTrigger);

// Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 600);
    }, 1200);
});

// Mobile Menu
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = menuToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// Smooth scrolling for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (this.getAttribute('href') !== '#') {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = 80;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY;
                
                window.scrollTo({
                    top: targetPosition - navHeight,
                    behavior: 'smooth'
                });
                
                // Close mobile menu
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    menuToggle.querySelector('i').classList.add('fa-bars');
                    menuToggle.querySelector('i').classList.remove('fa-times');
                }
            }
        }
    });
});

// Typing Effect
function typeEffect() {
    const titles = [
        "Full Stack Web Developer",
        "MERN Stack Developer",
        "Wordpress Developer",
        "Problem Solver"
    ];
    let currentIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingElement = document.querySelector('.typing-container .title');
    const cursor = document.querySelector('.cursor');
    
    function type() {
        const currentText = titles[currentIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = isDeleting ? 50 : 80;
        
        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 1500;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            currentIndex = (currentIndex + 1) % titles.length;
            typeSpeed = 300;
        }
        
        setTimeout(type, typeSpeed);
    }
    
    setTimeout(type, 800);
}

// Scroll Animations
function initScrollAnimations() {
    gsap.from(".section-header h2", {
        scrollTrigger: {
            trigger: ".section-header",
            start: "top 80%",
        },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });
    
    gsap.utils.toArray('.project-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
            },
            y: 80,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.1,
            ease: "power2.out"
        });
    });
    
    gsap.utils.toArray('.skill-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: ".skills",
                start: "top 75%",
            },
            scale: 0.6,
            opacity: 0,
            duration: 0.6,
            delay: i * 0.05,
            ease: "back.out(1.4)"
        });
    });
}

// Form submission (demo)
// document.getElementById('contact-form').addEventListener('submit', function(e) {
//     e.preventDefault();
//     alert("Thank you! Your message has been received. (Demo form)");
//     this.reset();
// });



// Initialize EmailJS
(function(){
    emailjs.init("Nld5V5awnk3uH2C6U");
})();

// Form submit event
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();

    emailjs.send("service_fl200d9", "template_1nzx8hp", {
        from_name: document.getElementById("name").value,
        from_email: document.getElementById("email").value,
        message: document.getElementById("message").value
    })
    .then(function(response) {
        alert("Message sent successfully!");
        document.getElementById("contact-form").reset();
    }, function(error) {
        alert("Failed to send message.");
        console.log(error);
    });
});


// Initialize everything
window.addEventListener('DOMContentLoaded', () => {
    typeEffect();
    initScrollAnimations();
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 10, 15, 0.98)';
        } else {
            navbar.style.background = 'rgba(10, 10, 15, 0.95)';
        }
    });
});