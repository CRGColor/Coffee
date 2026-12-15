// Flip cards: shared by the Origins and Tasting Room cards.
// Each trigger just toggles its own pressed state; the actual
// 3D flip and face-swap are handled entirely in CSS off of
// aria-pressed, so this only needs to manage that one attribute.
function initFlipCards() {
    const triggers = document.querySelectorAll('.flip-card-trigger');

    triggers.forEach((button) => {
        button.addEventListener('click', () => {
            const isFlipped = button.getAttribute('aria-pressed') === 'true';
            button.setAttribute('aria-pressed', String(!isFlipped));
        });
    });
}

// Shared origin/brew data, used by the preference quiz result below.
const ORIGIN_BREW_MATCHES = {
    Ethiopia: {
        method: 'Pour-Over',
        reason: 'A slower, cleaner extraction lets the floral and fruity notes Ethiopian coffees are known for come through without getting muddied.'
    },
    Colombia: {
        method: 'French Press',
        reason: 'This balanced, versatile profile holds up well to immersion brewing, which rounds out the body and sweetness Colombian coffees are known for.'
    },
    Brazil: {
        method: 'Espresso',
        reason: 'Low acidity and heavy chocolate-nut notes hold up well under pressure — a big reason so many espresso blends lean on Brazilian beans.'
    },
    Mexico: {
        method: 'Moka Pot',
        reason: 'Mild, nutty and low in acidity, these beans hold up nicely to a concentrated stovetop brew — the moka pot has long been a kitchen staple across Mexican households.'
    }
};

// Preference quiz: tally three answers into a flavor profile
// (bright / balanced / bold / mild) and recommend an origin
// and brew method.
function initPreferenceQuiz() {
    const form = document.getElementById('quizForm');
    const result = document.getElementById('quizResult');
    if (!form || !result) return;

    const tagToOrigin = {
        bright: 'Ethiopia',
        balanced: 'Colombia',
        bold: 'Brazil',
        mild: 'Mexico'
    };
    const tiebreakOrder = ['balanced', 'bright', 'bold', 'mild'];
    const questionNames = ['flavor', 'body', 'ritual'];

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const formData = new FormData(form);
        const tally = {};

        questionNames.forEach((name) => {
            const tag = formData.get(name);
            if (!tag) return;
            tally[tag] = (tally[tag] || 0) + 1;
        });

        let winner = tiebreakOrder[0];
        let winnerCount = 0;
        tiebreakOrder.forEach((tag) => {
            const count = tally[tag] || 0;
            if (count > winnerCount) {
                winner = tag;
                winnerCount = count;
            }
        });

        const originName = tagToOrigin[winner];
        const match = ORIGIN_BREW_MATCHES[originName];

        result.textContent = `Your match: ${originName}, brewed as a ${match.method}. ${match.reason}`;
        result.classList.add('is-visible');
    });

    form.addEventListener('reset', () => {
        result.textContent = '';
        result.classList.remove('is-visible');
    });
}

// Newsletter: there's no backend, so a plain submit would just
// reload the page with "?email=..." in the URL. Intercept it,
// let native validation run as usual, and show a real confirmation.
function initNewsletterForm() {
    const section = document.querySelector('.newsletter-section');
    const form = section ? section.querySelector('form') : null;
    if (!section || !form) return;

    const success = document.createElement('p');
    success.className = 'newsletter-success';
    success.setAttribute('aria-live', 'polite');
    success.textContent = "You're on the list. Look out for our next issue.";
    form.insertAdjacentElement('afterend', success);

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        form.reset();
        section.classList.add('is-submitted');
    });
}

// Roast guide: click a roast level to update the bean illustration,
// the progress marker, and the descriptive copy.
function initRoastGuide() {
    const stage = document.querySelector('.roast-bean');
    const marker = document.getElementById('roastMarker');
    const nameEl = document.getElementById('roastName');
    const tempEl = document.getElementById('roastTemp');
    const noteEl = document.getElementById('roastNote');
    const buttons = document.querySelectorAll('.roast-select');
    if (!stage || !marker || !nameEl || !tempEl || !noteEl || !buttons.length) return;

    const roasts = {
        light: {
            name: 'Light Roast',
            temp: '356–401°F · first crack, pulled early',
            note: "Pale cinnamon, dry and matte, still a little wrinkled from the bean not fully expanding. Acidity leads and origin character is loudest here — floral, citrus, tea-like.",
            marker: '16.6%'
        },
        medium: {
            name: 'Medium Roast',
            temp: '410–430°F · just past first crack',
            note: 'Even caramel brown, surface still dry. Sweetness and acidity come into balance and body fills in — the middle ground most drip coffee and espresso sits in.',
            marker: '50%'
        },
        dark: {
            name: 'Dark Roast',
            temp: '437–446°F+ · into second crack',
            note: "Deep espresso brown with a visible oil sheen — the beans' own oils have pushed to the surface. Origin flavor gives way to roast: bittersweet, smoky, heavier body.",
            marker: '83.3%'
        }
    };

    function setRoast(level) {
        const data = roasts[level];
        if (!data) return;

        stage.dataset.roast = level;
        marker.style.setProperty('--marker-pos', data.marker);
        nameEl.textContent = data.name;
        tempEl.textContent = data.temp;
        noteEl.textContent = data.note;

        buttons.forEach((button) => {
            button.setAttribute('aria-pressed', String(button.dataset.roast === level));
        });
    }

    buttons.forEach((button) => {
        button.addEventListener('click', () => setRoast(button.dataset.roast));
    });
}

// Scrollspy: highlight the nav link for whichever section is
// currently in view. Progressive enhancement only — nav still
// works as plain anchor links without this.
function initScrollSpy() {
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.main-nav a');
    if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) return;

    const linkFor = (id) => document.querySelector(`.main-nav a[href="#${id}"]`);

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const link = linkFor(entry.target.id);
            if (!link) return;
            navLinks.forEach((otherLink) => otherLink.classList.remove('is-current'));
            link.classList.add('is-current');
        });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach((section) => observer.observe(section));
}

// Scroll reveal: fade/rise each section into place as it enters
// the viewport. Skipped entirely if the visitor prefers reduced
// motion, so content is never hidden behind an animation that won't run.
function initScrollReveal() {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const sections = document.querySelectorAll('main section');
    if (!sections.length) return;

    sections.forEach((section) => section.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.15 });

    sections.forEach((section) => observer.observe(section));
}

// Video embeds: Brew Guides page. Each .video-embed starts as a plain
// placeholder; if it has a real data-video-id, swap it for a
// privacy-enhanced (youtube-nocookie.com), lazy-loaded iframe.
// Containers left without an ID just keep showing the placeholder.
function initVideoEmbeds() {
    const containers = document.querySelectorAll('.video-embed');

    containers.forEach((container) => {
        const videoId = container.dataset.videoId;
        if (!videoId) return;

        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}`;
        iframe.title = container.dataset.videoTitle || 'Brewing method video';
        iframe.loading = 'lazy';
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';

        container.textContent = '';
        container.appendChild(iframe);
    });
}

// Contact form: same no-backend pattern as the newsletter form —
// native validation runs first, then a confirmation replaces the form.
function initContactForm() {
    const form = document.getElementById('contactForm');
    const success = document.getElementById('contactSuccess');
    if (!form || !success) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        form.reset();
        form.hidden = true;
        success.textContent = "Thanks — we'll get back to you soon.";
        success.classList.add('is-visible');
    });
}

// Mobile nav toggle: shows/hides the nav behind a hamburger button.
// CSS does the actual showing/hiding off aria-expanded, so this only
// needs to flip that attribute and close the menu after a link is used.
function initNavToggle() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.main-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
        const isOpen = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!isOpen));
    });

    nav.addEventListener('click', (event) => {
        if (event.target.tagName === 'A') {
            toggle.setAttribute('aria-expanded', 'false');
        }
    });
}

initFlipCards();
initPreferenceQuiz();
initNewsletterForm();
initRoastGuide();
initScrollSpy();
initScrollReveal();
initVideoEmbeds();
initContactForm();
initNavToggle();
