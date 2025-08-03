// Page Management
let currentPage = 'welcome';
const pages = ['welcome', 'friendship', 'adventures', 'love-letter', 'final-surprise'];

// Music Management
let isMusicPlaying = false;
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    // Start background music
    startMusic();
    
    // Add event listeners
    musicToggle.addEventListener('click', toggleMusic);
    
    // Add keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);
    
    // Add touch/swipe support for mobile
    addTouchSupport();
    
    // Create heart particles for love letter page
    createHeartParticles();
});

// Music Functions
function startMusic() {
    bgMusic.volume = 0.3;
    bgMusic.play().then(() => {
        isMusicPlaying = true;
        musicToggle.classList.remove('muted');
    }).catch(error => {
        console.log('Music autoplay blocked:', error);
        musicToggle.classList.add('muted');
    });
}

function toggleMusic() {
    if (isMusicPlaying) {
        bgMusic.pause();
        musicToggle.classList.add('muted');
        isMusicPlaying = false;
    } else {
        bgMusic.play();
        musicToggle.classList.remove('muted');
        isMusicPlaying = true;
    }
}

function replayMusic() {
    bgMusic.currentTime = 0;
    bgMusic.play();
    isMusicPlaying = true;
    musicToggle.classList.remove('muted');
}

// Page Navigation Functions
function nextPage(targetPage = null) {
    const currentIndex = pages.indexOf(currentPage);
    let nextIndex;
    
    if (targetPage) {
        nextIndex = pages.indexOf(targetPage);
    } else {
        nextIndex = (currentIndex + 1) % pages.length;
    }
    
    if (nextIndex !== -1) {
        showPage(pages[nextIndex]);
    }
}

function previousPage() {
    const currentIndex = pages.indexOf(currentPage);
    const prevIndex = (currentIndex - 1 + pages.length) % pages.length;
    showPage(pages[prevIndex]);
}

function goToPage(pageName) {
    if (pages.includes(pageName)) {
        showPage(pageName);
    }
}

function showPage(pageName) {
    // Hide current page
    const currentPageElement = document.getElementById(currentPage);
    if (currentPageElement) {
        currentPageElement.classList.remove('active');
        currentPageElement.classList.add('prev');
    }
    
    // Show new page
    const newPageElement = document.getElementById(pageName);
    if (newPageElement) {
        newPageElement.classList.remove('prev');
        newPageElement.classList.add('active');
        currentPage = pageName;
        
        // Add special effects for specific pages
        if (pageName === 'love-letter') {
            triggerHeartParticles();
        }
        
        if (pageName === 'final-surprise') {
            triggerSurpriseAnimation();
        }
    }
}

// Modal Functions
function openModal(modalType) {
    const modalId = `${modalType}-modal`;
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Add entrance animation
        modal.querySelector('.modal-content').style.animation = 'slideIn 0.3s ease';
    }
}

function closeModal() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.style.display = 'none';
    });
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            closeModal();
        }
    });
});

// Keyboard Navigation
function handleKeyboardNavigation(event) {
    switch(event.key) {
        case 'ArrowLeft':
            previousPage();
            break;
        case 'ArrowRight':
            nextPage();
            break;
        case 'Escape':
            closeModal();
            break;
        case ' ':
            event.preventDefault();
            toggleMusic();
            break;
    }
}

// Touch/Swipe Support for Mobile
function addTouchSupport() {
    let startX = 0;
    let startY = 0;
    let endX = 0;
    let endY = 0;
    
    document.addEventListener('touchstart', function(event) {
        startX = event.touches[0].clientX;
        startY = event.touches[0].clientY;
    });
    
    document.addEventListener('touchend', function(event) {
        endX = event.changedTouches[0].clientX;
        endY = event.changedTouches[0].clientY;
        
        const diffX = startX - endX;
        const diffY = startY - endY;
        
        // Check if it's a horizontal swipe
        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
            if (diffX > 0) {
                // Swipe left - next page
                nextPage();
            } else {
                // Swipe right - previous page
                previousPage();
            }
        }
    });
}

// Heart Particles Animation
function createHeartParticles() {
    const loveLetterPage = document.getElementById('love-letter');
    if (loveLetterPage) {
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'heart-particle';
            particle.innerHTML = '💖';
            particle.style.position = 'absolute';
            particle.style.fontSize = Math.random() * 20 + 10 + 'px';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.opacity = '0';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '1';
            particle.style.transition = 'all 2s ease-out';
            loveLetterPage.appendChild(particle);
        }
    }
}

function triggerHeartParticles() {
    const particles = document.querySelectorAll('#love-letter .heart-particle');
    particles.forEach((particle, index) => {
        setTimeout(() => {
            particle.style.opacity = '0.8';
            particle.style.transform = `translateY(-100px) rotate(${Math.random() * 360}deg)`;
            
            setTimeout(() => {
                particle.style.opacity = '0';
                particle.style.transform = 'translateY(0) rotate(0deg)';
            }, 2000);
        }, index * 100);
    });
}

// Surprise Animation
function triggerSurpriseAnimation() {
    const bouncingHeart = document.querySelector('.bouncing-heart');
    const bearHug = document.querySelector('.bear-hug');
    
    if (bouncingHeart) {
        bouncingHeart.style.animation = 'bounce 0.5s ease-in-out 3';
    }
    
    if (bearHug) {
        bearHug.style.animation = 'hug 1s ease-in-out 2';
    }
    
    // Add extra sparkle effect
    createSparkles();
}

function createSparkles() {
    const surprisePage = document.getElementById('final-surprise');
    if (surprisePage) {
        for (let i = 0; i < 15; i++) {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.position = 'absolute';
            sparkle.style.fontSize = '20px';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.opacity = '0';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '2';
            sparkle.style.animation = `sparkle ${Math.random() * 2 + 1}s ease-in-out`;
            surprisePage.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 3000);
        }
    }
}

// Add sparkle animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkle {
        0% {
            opacity: 0;
            transform: scale(0) rotate(0deg);
        }
        50% {
            opacity: 1;
            transform: scale(1) rotate(180deg);
        }
        100% {
            opacity: 0;
            transform: scale(0) rotate(360deg);
        }
    }
`;
document.head.appendChild(style);

// Smooth scrolling for better UX
function smoothScrollTo(element) {
    element.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });
}

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 1s ease-in';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add page transition effects
function addPageTransitionEffect() {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.addEventListener('transitionend', function() {
            if (page.classList.contains('prev')) {
                page.style.display = 'none';
            }
        });
    });
}

// Initialize page transitions
addPageTransitionEffect();

// Add floating hearts interaction
function addFloatingHeartsInteraction() {
    const hearts = document.querySelectorAll('.heart');
    hearts.forEach(heart => {
        heart.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.5) rotate(360deg)';
            this.style.transition = 'all 0.3s ease';
        });
        
        heart.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
}

// Initialize floating hearts interaction
addFloatingHeartsInteraction();

// Add confetti effect for special moments
function createConfetti() {
    const colors = ['#ff69b4', '#da70d6', '#ffb6c1', '#e6e6fa', '#fff0f5'];
    const confettiContainer = document.createElement('div');
    confettiContainer.style.position = 'fixed';
    confettiContainer.style.top = '0';
    confettiContainer.style.left = '0';
    confettiContainer.style.width = '100%';
    confettiContainer.style.height = '100%';
    confettiContainer.style.pointerEvents = 'none';
    confettiContainer.style.zIndex = '9999';
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.animation = `confettiFall ${Math.random() * 3 + 2}s linear forwards`;
        confettiContainer.appendChild(confetti);
    }
    
    document.body.appendChild(confettiContainer);
    
    setTimeout(() => {
        confettiContainer.remove();
    }, 5000);
}

// Add confetti animation to CSS
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(confettiStyle);

// Trigger confetti on final surprise page
function triggerConfetti() {
    if (currentPage === 'final-surprise') {
        setTimeout(createConfetti, 1000);
    }
}

// Add this to the showPage function
const originalShowPage = showPage;
showPage = function(pageName) {
    originalShowPage(pageName);
    if (pageName === 'final-surprise') {
        triggerConfetti();
    }
}; 