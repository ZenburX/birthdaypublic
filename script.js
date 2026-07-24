const startBtn = document.getElementById('startBtn');

const music = document.getElementById('bgMusic');

const player = document.getElementById('musicPlayer');

const playPauseBtn = document.getElementById('playPauseBtn');

const volumeSlider = document.getElementById('volumeSlider');

const heroPage = document.getElementById('heroPage');
const openLetterBtn = document.getElementById('openLetterBtn');
const envelope = document.getElementById('envelope');
const letterCard = document.getElementById('letterCard');
const belowLetterContent = document.getElementById('belowLetterContent');
const typedTextElement = document.getElementById('typedText');
const continueBtn = document.getElementById('continueBtn');
let envelopeOpen = false;

function runIntroCountdown() {
    const introOverlay = document.getElementById('introOverlay');
    const introText = document.getElementById('introText');
    const heartLogo = document.getElementById('heartLogo');
    const loading = document.querySelector('.loading-screen');

    const steps = ['3', '2', '1', 'HAPPY', 'BIRTHDAY', 'TO', 'YOUUU'];
    const longSteps = new Set(['HAPPY', 'BIRTHDAY', 'TO', 'YOUUU']);

    let i = 0;

    function showNext() {
        if (i < steps.length) {
            heartLogo.classList.add('hidden');

            introText.classList.remove('hidden');
            introText.textContent = steps[i];

            introText.classList.remove('pop');
            introText.classList.remove('fade-in');
            void introText.offsetWidth;

            const isWord = longSteps.has(steps[i]);
            introText.classList.add(isWord ? 'fade-in' : 'pop');

            i++;

            setTimeout(showNext, isWord ? 2300 : 900);
        } else {
            introText.classList.add('hidden');

            heartLogo.classList.remove('hidden');
            heartLogo.classList.add('heart-pop');

            setTimeout(() => {
                if (introOverlay && introOverlay.parentNode) introOverlay.parentNode.removeChild(introOverlay);
                if (loading) {
                    loading.classList.remove('hidden');
                    loading.classList.add('show-animation');
                    startBtn.classList.add('loading-btn-hidden');
                    animateLoadingTitle();
                }
            }, 1200);
        }
    }

    showNext();
}

function createSceneLayer() {
    const scene = document.createElement('div');
    scene.id = 'scene';
    document.body.prepend(scene);

    for (let i = 0; i < 11; i++) {
        const leaf = document.createElement('div');
        leaf.className = 'floating-leaf';
        leaf.style.left = `${Math.random() * 100}%`;
        leaf.style.top = `${Math.random() * 80 + 5}%`;
        const size = 14 + Math.random() * 18;
        leaf.style.width = `${size}px`;
        leaf.style.height = `${size}px`;
        leaf.style.animationDuration = `${10 + Math.random() * 10}s, ${1.4 + Math.random() * 0.8}s`;
        leaf.style.animationDelay = `${Math.random() * 4}s, ${Math.random() * 2}s`;
        scene.appendChild(leaf);
    }

    for (let i = 0; i < 6; i++) {
        const butterfly = document.createElement('div');
        butterfly.className = 'floating-butterfly';
        butterfly.textContent = '🦋';
        butterfly.style.left = `${Math.random() * 100}%`;
        butterfly.style.top = `${Math.random() * 60 + 10}%`;
        butterfly.style.fontSize = `${18 + Math.random() * 18}px`;
        butterfly.style.animationDuration = `${8 + Math.random() * 6}s, 1.8s`;
        butterfly.style.animationDelay = `${Math.random() * 3}s, ${Math.random() * 1.2}s`;
        scene.appendChild(butterfly);
    }
}

function animateLoadingTitle() {
    const loadingTitle = document.querySelector('.loading-screen .loading-title');
    const text = loadingTitle ? loadingTitle.textContent.trim() : '';

    if (!loadingTitle || !text) {
        startBtn.classList.remove('hidden');
        return;
    }

    loadingTitle.textContent = '';
    let index = 0;

    const typer = setInterval(() => {
        loadingTitle.textContent += text.charAt(index);
        index++;

        if (index >= text.length) {
            clearInterval(typer);
            setTimeout(() => {
                startBtn.classList.remove('loading-btn-hidden');
            }, 500);
        }
    }, 80);
}

function showReadyScreen() {
    const readyOverlay = document.getElementById('readyOverlay');
    if (readyOverlay) {
        readyOverlay.classList.remove('hidden');
    }
}

function startCountdown() {
    const readyOverlay = document.getElementById('readyOverlay');
    const introOverlay = document.getElementById('introOverlay');
    if (readyOverlay) {
        readyOverlay.classList.add('hidden');
    }
    if (introOverlay) {
        introOverlay.classList.remove('hidden');
    }
    runIntroCountdown();
}

function setupScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window)) {
        revealEls.forEach(el => el.classList.add('reveal-visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-visible');
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    revealEls.forEach(el => observer.observe(el));
}

function moveGakButton() {
    const gakBtn = document.getElementById('gakBtn');
    if (gakBtn) {
        const randomX = Math.random() * (window.innerWidth - 100);
        const randomY = Math.random() * (window.innerHeight - 50);
        gakBtn.style.position = 'fixed';
        gakBtn.style.left = randomX + 'px';
        gakBtn.style.top = randomY + 'px';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    createSceneLayer();
    showReadyScreen();
    setupScrollReveal();

    const yaaBtn = document.getElementById('yaaBtn');
    const gakBtn = document.getElementById('gakBtn');

    if (yaaBtn) {
        yaaBtn.addEventListener('click', startCountdown);
    }

    if (gakBtn) {
        gakBtn.addEventListener('click', e => {
            e.preventDefault();
            moveGakButton();
        });
    }
});

const message = `

LOREM IPSUM

Yours,
LOREM
`;

function startTyping() {
    const target = document.getElementById('typedText');
    if (!target) return;
    target.textContent = message.trim();
}

const startDate = new Date('2024-01-01');

const now = new Date();

const diff = Math.floor((now - startDate) / (1000 * 60 * 60 * 24));

document.getElementById('days').textContent = diff;

startBtn.addEventListener('click', () => {
    document.querySelector('.loading-screen').style.display = 'none';

    player.classList.remove('hidden');

    music.volume = 0.5;

    music.play();

    heroPage.classList.remove('hidden');
    animateHeroPage();
});

openLetterBtn.addEventListener('click', event => {
    event.preventDefault();

    heroPage.classList.add('hidden');
    const mainContent = document.getElementById('mainContent');
    mainContent.classList.remove('hidden');

    if (belowLetterContent) {
        belowLetterContent.classList.add('hidden');
    }

    if (letterCard) {
        letterCard.classList.remove('show');
    }

    if (continueBtn) {
        continueBtn.classList.remove('show');
        continueBtn.classList.add('hidden');
    }

    envelopeOpen = false;
    if (envelope) {
        envelope.classList.remove('open');
    }

    if (typedTextElement) {
        typedTextElement.textContent = '';
    }

    const letterSection = document.getElementById('letter');
    if (letterSection) {
        letterSection.classList.remove('hidden');
        letterSection.scrollIntoView({ behavior: 'smooth' });
    }
});

if (envelope) {
    envelope.addEventListener('click', () => {
        envelopeOpen = !envelopeOpen;
        envelope.classList.toggle('open', envelopeOpen);

        if (letterCard) {
            letterCard.classList.toggle('show', envelopeOpen);
            letterCard.scrollTop = 0;
        }

        if (continueBtn) {
            continueBtn.classList.toggle('show', envelopeOpen);
            continueBtn.classList.toggle('hidden', !envelopeOpen);
        }

        if (envelopeOpen) {
            if (typedTextElement) {
                typedTextElement.textContent = message.trim();
            }
            if (belowLetterContent) {
                belowLetterContent.classList.add('hidden');
            }
        } else {
            if (typedTextElement) {
                typedTextElement.textContent = '';
            }
            if (belowLetterContent) {
                belowLetterContent.classList.add('hidden');
            }
        }
    });
}

if (continueBtn) {
    continueBtn.addEventListener('click', () => {
        const letterSection = document.getElementById('letter');
        if (letterSection) {
            letterSection.classList.add('hidden');
        }
        if (continueBtn) {
            continueBtn.classList.remove('show');
            continueBtn.classList.add('hidden');
        }
        if (belowLetterContent) {
            belowLetterContent.classList.remove('hidden');
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
    });
}

function animateHeroPage() {
    const heroItems = Array.from(document.querySelectorAll('#heroPage .hero-item'));

    heroItems.forEach((item, index) => {
        setTimeout(
            () => {
                item.classList.add('visible');
            },
            500 + index * 600
        );
    });
}

playPauseBtn.addEventListener('click', () => {
    if (music.paused) {
        music.play();
        playPauseBtn.textContent = '⏸';
    } else {
        music.pause();
        playPauseBtn.textContent = '▶';
    }
});

volumeSlider.addEventListener('input', () => {
    music.volume = volumeSlider.value;
});
