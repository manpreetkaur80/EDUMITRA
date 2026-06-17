// Number Animation for stats
const stats = document.querySelectorAll('.stat-number[data-target]');
const zeroConfusionSection = document.querySelector('.zero-confusion-section');
let hasAnimated = false;

const animateNumbers = () => {
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        if (isNaN(target)) return; // skip non-numeric stats
        let current = 0;
        const duration = 2000;
        const step = target / (duration / 16);

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(current) + '+';
        }, 16);
    });
};

if (zeroConfusionSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                animateNumbers();
                hasAnimated = true;
            }
        });
    });
    observer.observe(zeroConfusionSection);
}