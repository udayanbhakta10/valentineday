const cardEmojis = ['💕', '💖', '💗', '💘'];
const cards = [...cardEmojis, ...cardEmojis];
let flippedCards = [];
let matchedPairs = 0;
let canFlip = true;
let timeLeft = 20;
let timerInterval;
let gameStarted = false;

// Shuffle cards
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Create card elements
function createCards() {
    const cardGrid = document.getElementById('cardGrid');
    const shuffledCards = shuffle(cards);
    
    shuffledCards.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.emoji = emoji;
        card.dataset.index = index;
        
        const cardInner = document.createElement('div');
        cardInner.classList.add('card-inner');
        
        const cardFront = document.createElement('div');
        cardFront.classList.add('card-front');
        cardFront.textContent = '❤️';
        
        const cardBack = document.createElement('div');
        cardBack.classList.add('card-back');
        cardBack.textContent = emoji;
        
        cardInner.appendChild(cardFront);
        cardInner.appendChild(cardBack);
        card.appendChild(cardInner);
        
        card.addEventListener('click', () => flipCard(card));
        cardGrid.appendChild(card);
    });
}

// Start timer
function startTimer() {
    if (gameStarted) return;
    gameStarted = true;
    
    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById('timer').textContent = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            showMessage('Time\'s up! But that\'s okay... Let\'s move to something special! 💕', 'success');
            setTimeout(() => {
                window.location.href = 'proposal.html';
            }, 2000);
        }
    }, 1000);
}

// Flip card
function flipCard(card) {
    if (!canFlip || card.classList.contains('flipped') || card.classList.contains('matched')) {
        return;
    }
    
    if (!gameStarted) {
        startTimer();
    }
    
    card.classList.add('flipped');
    flippedCards.push(card);
    
    if (flippedCards.length === 2) {
        canFlip = false;
        checkMatch();
    }
}

// Check if cards match
function checkMatch() {
    const [card1, card2] = flippedCards;
    const emoji1 = card1.dataset.emoji;
    const emoji2 = card2.dataset.emoji;
    
    if (emoji1 === emoji2) {
        // Match found!
        setTimeout(() => {
            card1.classList.add('matched');
            card2.classList.add('matched');
            matchedPairs++;
            document.getElementById('matches').textContent = `${matchedPairs}/4`;
            
            flippedCards = [];
            canFlip = true;
            
            if (matchedPairs === 4) {
                clearInterval(timerInterval);
                showWinMessage();
            }
        }, 500);
    } else {
        // No match
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
            canFlip = true;
        }, 1000);
    }
}

// Show message
function showMessage(text, type = 'success') {
    const messageDiv = document.getElementById('gameMessage');
    messageDiv.textContent = text;
    messageDiv.className = `game-message ${type}`;
    messageDiv.style.display = 'block';
}

// Win message
function showWinMessage() {
    showMessage('Perfect! You found all the love! 💖', 'success');
    setTimeout(() => {
        showMessage('Get ready for something special... 💕', 'success');
    }, 1500);
    setTimeout(() => {
        window.location.href = 'proposal.html';
    }, 3500);
}

// Reset game
function resetGame() {
    clearInterval(timerInterval);
    timeLeft = 20;
    matchedPairs = 0;
    flippedCards = [];
    canFlip = true;
    gameStarted = false;
    
    document.getElementById('timer').textContent = timeLeft;
    document.getElementById('matches').textContent = '0/4';
    document.getElementById('cardGrid').innerHTML = '';
    document.getElementById('gameMessage').style.display = 'none';
    
    createCards();
}

// Initialize game
createCards();

