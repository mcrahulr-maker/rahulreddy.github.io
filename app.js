document.addEventListener('DOMContentLoaded', () => {

    /* --- Navbar Scroll Effect --- */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* --- Intersection Observer for Scroll Animations --- */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // If it's a stats counter, trigger animation
                if(entry.target.classList.contains('hero-content')) {
                    animateStats();
                }

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const checkElements = document.querySelectorAll('.animate-on-scroll');
    checkElements.forEach(el => scrollObserver.observe(el));

    // Observe hero explicitly to trigger number counter if it's already in view
    const heroContent = document.querySelector('.hero-content');
    if(heroContent) {
        scrollObserver.observe(heroContent);
    }

    /* --- Stat Counter Animation --- */
    let animated = false;
    function animateStats() {
        if (animated) return;
        animated = true;

        const stats = document.querySelectorAll('.stat-num');
        const duration = 2000; // ms
        
        stats.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const suffix = stat.innerText.replace(/[0-9]/g, ''); // keep +, /7 etc
            const stepTime = Math.abs(Math.floor(duration / target));
            
            let current = 0;
            const timer = setInterval(() => {
                current += 1;
                stat.innerText = current + suffix;
                if (current >= target) {
                    clearInterval(timer);
                    stat.innerText = target + suffix;
                }
            }, stepTime);
        });
    }

    /* --- Form Submission Mock --- */
    const form = document.getElementById('leadForm');
    const formSuccess = document.getElementById('formSuccess');

    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // Mock API Call delay
            const btn = form.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'Submitting...';
            btn.disabled = true;

            setTimeout(() => {
                formSuccess.style.display = 'block';
                btn.innerText = originalText;
                btn.disabled = false;
                form.reset();

                // Hide success message after 5 seconds
                setTimeout(() => {
                    formSuccess.style.display = 'none';
                }, 5000);
            }, 1500);
        });
    }

});
