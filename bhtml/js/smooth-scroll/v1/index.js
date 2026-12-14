window.addEventListener('DOMContentLoaded', () => {

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener('click', e => {

            const href = link.getAttribute('href');

            e.preventDefault();

            const target = href === '#'
                ? null
                : document.querySelector(href);

            if (href !== '#' && !target) return;

            const start = window.scrollY;

            const end = target
                ? target.getBoundingClientRect().top + window.scrollY
                : 0;

            const distance = end - start;

            const duration = 2000;

            let startTime = null;

            function animate(currentTime) {

                if (!startTime) {
                    startTime = currentTime;
                }

                const timeElapsed = currentTime - startTime;

                const progress = Math.min(
                    timeElapsed / duration,
                    1
                );

                const ease =
                    progress < 0.5
                        ? 4 * progress * progress * progress
                        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

                window.scrollTo(
                    0,
                    start + distance * ease
                );

                if (timeElapsed < duration) {
                    requestAnimationFrame(animate);
                }

            }

            requestAnimationFrame(animate);

        });

    });

});