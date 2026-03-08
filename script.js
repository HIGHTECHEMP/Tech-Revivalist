document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        root: null,
        threshold: 0.1 
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('card')) {
                    animateRingCard(entry.target);
                } else if (entry.target.classList.contains('progress-line')) {
                    animateProgressLine(entry.target);
                }
            } else {
                resetAnimation(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.card, .progress-line').forEach(el => observer.observe(el));

    function animateProgressLine(lineWrapper) {
        const line = lineWrapper.querySelector('span');
        const valLabel = lineWrapper.previousElementSibling.querySelector('.skill-val');
        const target = parseInt(lineWrapper.getAttribute('data-percent'));

        // 1. Animate the bar
        line.style.transition = 'width 1.5s ease-in-out';
        line.style.width = target + "%";

        // 2. Animate the number text
        if (lineWrapper.dataset.animating === "true") return;
        lineWrapper.dataset.animating = "true";

        let count = 0;
        const duration = 1500;
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            count = Math.floor(progress * target);
            
            if (valLabel) valLabel.innerText = count + "%";

            if (progress < 1 && lineWrapper.dataset.animating === "true") {
                requestAnimationFrame(updateCounter);
            }
        }
        requestAnimationFrame(updateCounter);
    }

    function animateRingCard(card) {
        const ring = card.querySelector('.progress-ring');
        const numberText = card.querySelector('.number h2');
        const targetPercent = parseInt(ring.getAttribute('data-percent'));
        const circumference = 440;
        const offset = circumference - (circumference * targetPercent) / 100;

        ring.style.transition = 'stroke-dashoffset 1.5s ease-out';
        ring.style.strokeDashoffset = offset;

        if (card.dataset.animating === "true") return; 
        card.dataset.animating = "true";

        let count = 0;
        const duration = 1500;
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            count = Math.floor(progress * targetPercent);
            numberText.innerHTML = `${count}<span>%</span>`;

            if (progress < 1 && card.dataset.animating === "true") {
                requestAnimationFrame(updateCounter);
            }
        }
        requestAnimationFrame(updateCounter);
    }

    function resetAnimation(element) {
        element.dataset.animating = "false";
        
        if (element.classList.contains('card')) {
            const ring = element.querySelector('.progress-ring');
            const numberText = element.querySelector('.number h2');
            ring.style.transition = 'none';
            ring.style.strokeDashoffset = 440;
            numberText.innerHTML = `0<span>%</span>`;
        } else {
            const line = element.querySelector('span');
            const valLabel = element.previousElementSibling.querySelector('.skill-val');
            line.style.transition = 'none';
            line.style.width = "0%";
            if (valLabel) valLabel.innerText = "0%";
        }
    }
});
