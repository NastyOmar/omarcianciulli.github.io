document.addEventListener('DOMContentLoaded', () => {
    // 1. Intersection Observer per le animazioni allo scroll "fade-in-up"
    const scrollElements = document.querySelectorAll('.animate-on-scroll');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Innesca l'animazione quando il 15% dell'elemento è visibile
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Smetti di osservare una volta rivelato
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    scrollElements.forEach(el => scrollObserver.observe(el));


    // 2. Animazione delle ProgressBar delle Skills (si innescano quando la sezione skills è visibile)
    const skillsSection = document.getElementById('skills');
    const progressBars = document.querySelectorAll('.progress');

    if (skillsSection && progressBars.length > 0) {
        // Salviamo la larghezza target e impostiamo a 0 iniziale
        progressBars.forEach(bar => {
            bar.dataset.width = bar.style.width;
            bar.style.width = '0%';
        });

        const skillsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Anima le barre alla loro larghezza target
                    setTimeout(() => {
                        progressBars.forEach(bar => {
                            bar.style.width = bar.dataset.width;
                        });
                    }, 300); // Piccolo ritardo per un effetto migliore dopo il fade-in della sezione
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 }); // 30% della sezione deve essere visibile

        skillsObserver.observe(skillsSection);
    }

    // 3. Smooth Scrolling per i link della navbar (opzionale se hai link nella nav)
    const links = document.querySelectorAll('a[href^="#"]');
    for (let link of links) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
});
