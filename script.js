
// Animation fade-in sur les sections au scroll
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('main section, #partenaires');
    const reveal = () => {
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if(rect.top < window.innerHeight - 60) {
                section.style.opacity = 1;
                section.style.transform = 'translateY(0)';
                section.style.transition = 'opacity 0.8s, transform 0.8s';
            } else {
                section.style.opacity = 0;
                section.style.transform = 'translateY(40px)';
            }
        });
    };
    window.addEventListener('scroll', reveal);
    reveal();
});

// Animation survol dynamique des boutons
document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.boxShadow = '0 6px 24px rgba(0,120,215,0.18)';
        btn.style.transform = 'scale(1.07)';
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.boxShadow = '';
        btn.style.transform = '';
    });
});

// Animation formulaire (confirmation)
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Merci pour votre message ! Nous vous répondrons bientôt.');
    this.reset();
});
