// Global variables
let flippedCards = [false, false, false, false, false];
const totalCards = 5;

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    createSnowflakes();
    createLights();
    setupEventListeners();
});

// Create snowflakes
function createSnowflakes() {
    const snowContainer = document.getElementById('snowContainer');
    const numberOfFlakes = 100;
    
    for (let i = 0; i < numberOfFlakes; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.textContent = '❅';
        
        const left = Math.random() * 100;
        const delay = Math.random() * 5;
        const duration = 8 + Math.random() * 12;
        const size = 8 + Math.random() * 12;
        const opacity = 0.4 + Math.random() * 0.6;
        const drift = -20 + Math.random() * 40;
        
        snowflake.style.left = `${left}%`;
        snowflake.style.animationDelay = `${delay}s`;
        snowflake.style.animationDuration = `${duration}s`;
        snowflake.style.fontSize = `${size}px`;
        snowflake.style.opacity = opacity;
        snowflake.style.setProperty('--drift', `${drift}px`);
        
        snowContainer.appendChild(snowflake);
    }
}

// Create floating lights
function createLights() {
    const lightsContainer = document.getElementById('lightsContainer');
    const numberOfLights = 30;
    
    for (let i = 0; i < numberOfLights; i++) {
        const light = document.createElement('div');
        light.className = 'light';
        
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const delay = Math.random() * 5;
        const duration = 3 + Math.random() * 4;
        
        light.style.left = `${left}%`;
        light.style.top = `${top}%`;
        light.style.animationDelay = `${delay}s`;
        light.style.animationDuration = `${duration}s`;
        
        lightsContainer.appendChild(light);
    }
}

// Setup event listeners
function setupEventListeners() {
    const openGiftBtn = document.getElementById('openGiftBtn');
    openGiftBtn.addEventListener('click', showCardsScreen);
    
    const cardWrappers = document.querySelectorAll('.card-wrapper');
    cardWrappers.forEach((wrapper, index) => {
        wrapper.addEventListener('click', () => handleCardClick(index));
    });
}

// Show cards screen
function showCardsScreen() {
    const welcomeScreen = document.getElementById('welcomeScreen');
    const cardsScreen = document.getElementById('cardsScreen');
    
    welcomeScreen.classList.remove('active');
    
    setTimeout(() => {
        cardsScreen.classList.add('active');
    }, 500);
}

// Handle card click
function handleCardClick(index) {
    if (flippedCards[index]) {
        return; // Card already flipped
    }
    
    const cardWrapper = document.querySelector(`.card-wrapper[data-index="${index}"]`);
    const card = cardWrapper.querySelector('.card');
    
    card.classList.add('flipped');
    flippedCards[index] = true;
    
    // Check if all cards are flipped
    const allFlipped = flippedCards.every(card => card === true);
    
    if (allFlipped) {
        setTimeout(() => {
            showMessageScreen();
        }, 1000);
    }
}

// Show message screen
function showMessageScreen() {
    const cardsScreen = document.getElementById('cardsScreen');
    const messageScreen = document.getElementById('messageScreen');
    
    cardsScreen.classList.remove('active');
    
    setTimeout(() => {
        messageScreen.classList.add('active');
    }, 500);
}

// Optional: Reset function for testing
function resetApp() {
    flippedCards = [false, false, false, false, false];
    
    document.querySelectorAll('.card').forEach(card => {
        card.classList.remove('flipped');
    });
    
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    document.getElementById('welcomeScreen').classList.add('active');
}