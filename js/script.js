/* =============================================================
   MIS PORTFOLIO – INTERACTIVE FEATURES
   Vanilla JavaScript; no framework or build step required.
   ============================================================= */

(() => {
    'use strict';

    const onReady = (callback) => {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', callback, { once: true });
        } else {
            callback();
        }
    };

    onReady(() => {
        // Mark the page as enhanced only after this script has loaded.
        document.documentElement.classList.add('js');

        const header = document.querySelector('.header');
        const navigation = document.querySelector('.navigation');
        const navLinks = navigation ? Array.from(navigation.querySelectorAll('a[href^="#"]')) : [];
        const sections = Array.from(document.querySelectorAll('main section[id]'));

        /* ---------------- Mobile navigation ---------------- */
        if (header && navigation) {
            const menuButton = document.createElement('button');
            menuButton.type = 'button';
            menuButton.className = 'menu-toggle';
            menuButton.setAttribute('aria-label', 'Open navigation menu');
            menuButton.setAttribute('aria-controls', navigation.id || 'primary-navigation');
            menuButton.setAttribute('aria-expanded', 'false');
            menuButton.innerHTML = [
                '<span class="menu-toggle__bar"></span>',
                '<span class="menu-toggle__bar"></span>',
                '<span class="menu-toggle__bar"></span>'
            ].join('');
            navigation.parentNode.insertBefore(menuButton, navigation);

            const closeMenu = () => {
                navigation.classList.remove('is-open');
                menuButton.setAttribute('aria-expanded', 'false');
                menuButton.setAttribute('aria-label', 'Open navigation menu');
            };

            menuButton.addEventListener('click', () => {
                const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
                navigation.classList.toggle('is-open', !isOpen);
                menuButton.setAttribute('aria-expanded', String(!isOpen));
                menuButton.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
            });

            navLinks.forEach((link) => link.addEventListener('click', closeMenu));
            document.addEventListener('keydown', (event) => {
                if (event.key === 'Escape') closeMenu();
            });
            window.addEventListener('resize', () => {
                if (window.innerWidth > 767) closeMenu();
            });
        }

        /* ---------------- Header scroll state ---------------- */
        const updateHeader = () => {
            if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
        };
        updateHeader();
        window.addEventListener('scroll', updateHeader, { passive: true });

        /* ---------------- Scrollspy navigation ---------------- */
        if ('IntersectionObserver' in window && sections.length && navLinks.length) {
            const linkById = new Map();
            navLinks.forEach((link) => {
                const id = link.getAttribute('href').slice(1);
                linkById.set(id, link);
            });

            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    navLinks.forEach((link) => link.removeAttribute('aria-current'));
                    const activeLink = linkById.get(entry.target.id);
                    if (activeLink) activeLink.setAttribute('aria-current', 'location');
                });
            }, {
                rootMargin: '-25% 0px -60% 0px',
                threshold: 0
            });

            sections.forEach((section) => observer.observe(section));
        }

        /* ---------------- Reveal-on-scroll animation ---------------- */
        const revealTargets = document.querySelectorAll(
            '.about-intro, .goal-card, .learning-philosophy, .education-card, .skill-card, .project-card, .certificate-card, .contact-list, #contact-form'
        );

        if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const revealObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12 });

            revealTargets.forEach((element) => {
                element.classList.add('reveal');
                revealObserver.observe(element);
            });
        } else {
            revealTargets.forEach((element) => element.classList.add('is-visible'));
        }

        /* ---------------- Back to top button ---------------- */
        const backToTop = document.createElement('button');
        backToTop.type = 'button';
        backToTop.className = 'back-to-top';
        backToTop.setAttribute('aria-label', 'Back to top');
        backToTop.title = 'Back to top';
        backToTop.textContent = '↑';
        document.body.appendChild(backToTop);

        const updateBackToTop = () => {
            backToTop.classList.toggle('is-visible', window.scrollY > 500);
        };
        updateBackToTop();
        window.addEventListener('scroll', updateBackToTop, { passive: true });
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        });

        /* ---------------- CV availability and preview ---------------- */
        const cvPath = 'assets/docs/CV_Huynh-Thi-Cong-Nuong.pdf';
        const cvLinks = Array.from(document.querySelectorAll(`a[href="${cvPath}"]`));
        const cvPreview = document.getElementById('cv-preview');

        fetch(cvPath, { method: 'HEAD' })
            .then((response) => {
                if (!response.ok) throw new Error('CV file is not available');
                if (cvPreview) {
                    cvPreview.innerHTML = `<iframe src="${cvPath}" title="CV preview"></iframe>`;
                }
            })
            .catch(() => {
                cvLinks.forEach((link) => {
                    link.setAttribute('aria-disabled', 'true');
                    link.addEventListener('click', (event) => {
                        event.preventDefault();
                        showToast('Please add your CV PDF to assets/docs/ before using this link.');
                    });
                });
                if (cvPreview) {
                    cvPreview.innerHTML = '<p>CV preview is not available yet. Add your PDF file at <code>assets/docs/CV_Huynh-Thi-Cong-Nuong.pdf</code> to enable the download and preview links.</p>';
                }
            });

        /* ---------------- Contact form (mailto fallback) ---------------- */
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (event) => {
                event.preventDefault();
                if (!contactForm.reportValidity()) return;

                const formData = new FormData(contactForm);
                const name = String(formData.get('name') || '').trim();
                const email = String(formData.get('email') || '').trim();
                const subject = String(formData.get('subject') || 'Portfolio inquiry').trim();
                const message = String(formData.get('message') || '').trim();
                const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
                const mailto = `mailto:htcn192006@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                window.location.href = mailto;
                showToast('Your email app will open to send the message.');
            });
        }

        /* ---------------- Small toast notification ---------------- */
        let toastTimer;
        function showToast(message) {
            let toast = document.querySelector('.toast');
            if (!toast) {
                toast = document.createElement('div');
                toast.className = 'toast';
                toast.setAttribute('role', 'status');
                toast.setAttribute('aria-live', 'polite');
                document.body.appendChild(toast);
            }
            toast.textContent = message;
            toast.classList.add('is-visible');
            window.clearTimeout(toastTimer);
            toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3600);
        }

        /* ---------------- Current year in footer ---------------- */
        const footerText = document.querySelector('footer > p');
        if (footerText) {
            footerText.textContent = footerText.textContent.replace(/©\s*\d{4}/, `© ${new Date().getFullYear()}`);
        }
    });
})();
