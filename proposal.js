const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const messageDisplay = document.getElementById('messageDisplay');
const successModal = document.getElementById('successModal');

const messages = [
    "Are you sure? Think about it... 💭",
    "Really? But we'd be so perfect together! 💕",
    "Come on, give us a chance! 💖",
    "The No button is being shy... just like my heart! 💗",
    "I think the universe wants you to click Yes! ✨",
    "Even the button doesn't want you to say no! 💘",
    "Your heart knows the answer is Yes! 💝",
    "Please? Pretty please? 🥺💕",
    "Don't break my heart! Click Yes instead! 💔➡️💖"
];

let messageIndex = 0;

// Function to move the No button
function moveNoButton() {
    const container = document.querySelector('.proposal-container');
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    
    // Calculate safe boundaries
    const maxX = containerRect.width - btnRect.width - 40;
    const maxY = containerRect.height - btnRect.height - 40;
    
    // Random position within container
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    noBtn.style.position = 'absolute';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    
    // Show message
    if (messageIndex < messages.length) {
        messageDisplay.textContent = messages[messageIndex];
        messageDisplay.style.display = 'block';
        messageDisplay.classList.add('show');
        messageIndex++;
    } else {
        // Cycle through messages
        messageIndex = 0;
        messageDisplay.textContent = messages[messageIndex];
        messageIndex++;
    }
    
    // Make Yes button bigger each time
    const currentSize = parseFloat(getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = (currentSize + 2) + 'px';
    yesBtn.style.padding = (parseFloat(getComputedStyle(yesBtn).padding) + 3) + 'px';
}

// Mouse enter event for No button
noBtn.addEventListener('mouseenter', moveNoButton);

// Touch event for mobile
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
});

// Try to click No button - move it away
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton();
});

// Yes button click
yesBtn.addEventListener('click', () => {
    // Hide the proposal container
    document.querySelector('.proposal-container').style.display = 'none';
    
    // Show success modal
    successModal.classList.add('show');
    
    // Create more floating hearts
    createFloatingHearts();
    
    // Add confetti effect
    createConfetti();
});

// Create floating hearts animation
function createFloatingHearts() {
    const heartsContainer = document.querySelector('.hearts-background');
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart', 'extra-heart');
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDelay = Math.random() * 2 + 's';
            heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
            heartsContainer.appendChild(heart);
        }, i * 100);
    }
}

// Create confetti effect
function createConfetti() {
    const colors = ['#ff6b9d', '#c44569', '#ffa502', '#ff6348', '#ff4757'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            document.body.appendChild(confetti);
            
            // Remove confetti after animation
            setTimeout(() => confetti.remove(), 4000);
        }, i * 30);
    }
}

// Make No button start with relative position
noBtn.style.position = 'relative';
