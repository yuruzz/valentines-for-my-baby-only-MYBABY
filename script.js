const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const response = document.getElementById('response');
const container = document.getElementById('mainContainer');
const giftSelection = document.getElementById('giftSelection');
const foodSelection = document.getElementById('foodSelection');
const finishBtn = document.getElementById('finishBtn');
const foodImageContainer = document.getElementById('foodImageContainer');
const foodPlaceholder = document.getElementById('foodPlaceholder');

let catMemeElements = [];
let selectedGift = null;
let selectedFood = null;
let selectedDate = null;
let selectedTime = null;
let selectedRating = 0;

// Smooth transition helper functions
function fadeOut(element, duration = 400) {
    return new Promise(resolve => {
        element.classList.add('fade-out');
        element.style.opacity = '0';
        element.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            element.style.display = 'none';
            resolve();
        }, duration);
    });
}

function fadeIn(element, duration = 400) {
    return new Promise(resolve => {
        element.style.display = '';
        element.classList.remove('fade-out');
        element.classList.add('fade-in');
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
        setTimeout(resolve, duration);
    });
}

function smoothScale(element, scale) {
    element.style.transform = `scale(${scale})`;
    element.style.transition = 'transform 0.3s ease';
}

// Add smooth-button class to all buttons
document.querySelectorAll('button').forEach(btn => {
    btn.classList.add('smooth-button');
});

function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = '💖';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = Math.random() * 100 + 'vh';
    heart.style.animationDelay = Math.random() * 3 + 's';
    document.body.appendChild(heart);
}

for (let i = 0; i < 15; i++) {
    createHeart();
}

yesBtn.addEventListener('click', async function() {
    response.innerHTML = '🎉 WOAAHHHHH 💕<br>no choice ka lan eh :(';
    response.style.color = '#ff1744';
    response.style.display = 'block';
    response.classList.add('fade-in');
    
    const buttonsContainer = document.querySelector('.buttons');
    buttonsContainer.classList.add('fade-out');
    
    const bgBear = document.querySelector('.bg-gif-container');
    if (bgBear) {
        bgBear.classList.add('fade-out');
    }

    catMemeElements.forEach(cat => cat.remove());
    catMemeElements = [];
    
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const celebration = document.createElement('div');
            celebration.className = 'celebration';
            celebration.textContent = ['🎉', '💕', '❤️', '💖', '✨'][Math.floor(Math.random() * 5)];
            celebration.style.left = Math.random() * 80 + 10 + '%';
            celebration.style.top = Math.random() * 80 + 10 + '%';
            container.appendChild(celebration);
            
            setTimeout(() => celebration.remove(), 2000);
        }, i * 200);
    }
    
    setTimeout(async () => {
        const emojiEl = document.querySelector('.emoji');
        const h1El = document.querySelector('h1');
        const questionEl = document.querySelector('.question');
        
        if (emojiEl) emojiEl.classList.add('fade-out');
        if (h1El) h1El.classList.add('fade-out');
        if (questionEl) questionEl.classList.add('fade-out');
        
        await new Promise(r => setTimeout(r, 400));
        
        response.style.display = 'none';
        if (emojiEl) emojiEl.style.display = 'none';
        if (h1El) h1El.style.display = 'none';
        if (questionEl) questionEl.style.display = 'none';
        
        const gifContainer = document.getElementById('gifContainer');
        gifContainer.style.display = 'block';
        gifContainer.classList.add('fade-in');

        if (window.twttr) {
            window.twttr.widgets.load();
        } else {
            const script = document.createElement('script');
            script.src = 'https://tenor.com/embed.js';
            script.async = true;
            document.body.appendChild(script);
        }
    }, 2000);
});

const giftBtns = document.querySelectorAll('.gift-btn');
giftBtns.forEach(btn => {
    btn.classList.add('smooth-button');
});

const yesNextBtn = document.getElementById('yesNextBtn');
yesNextBtn.addEventListener('click', async function() {
    const gifContainer = document.getElementById('gifContainer');
    await fadeOut(gifContainer);
    
    const dateTimeSelection = document.getElementById('dateTimeSelection');
    dateTimeSelection.style.display = 'block';
    dateTimeSelection.classList.add('fade-in');
});

const dateTimeNextBtn = document.getElementById('dateTimeNextBtn');
dateTimeNextBtn.addEventListener('click', async function() {
    const dateInput = document.getElementById('dateInput').value;
    const timeInput = document.getElementById('timeInput').value;
    
    if (!dateInput || !timeInput) {
        alert('Please select both a date and time! 💕');
        return;
    }
    
    selectedDate = dateInput;
    selectedTime = timeInput;
    
    const dateTimeSelection = document.getElementById('dateTimeSelection');
    await fadeOut(dateTimeSelection);
    
    giftSelection.style.display = 'block';
    giftSelection.classList.add('fade-in');
});

const giftWrappers = document.querySelectorAll('.gift-wrapper');
giftWrappers.forEach(wrapper => {
    wrapper.style.transition = 'all 0.3s ease';
    wrapper.addEventListener('click', async function() {
        // Handle kisses gift - go to letter section
        if (this.dataset.gift === 'kisses') {
            selectedGift = 'kisses';
            
            await fadeOut(giftSelection);
            
            const letterSection = document.getElementById('letterSection');
            letterSection.style.display = 'block';
            letterSection.classList.add('fade-in');
            
            // Open envelope flap after showing section
            setTimeout(() => {
                const envelope = letterSection.querySelector('.letter-full-envelope');
                if (envelope) {
                    envelope.classList.add('open');
                }
            }, 500);
            
            return;
        }
        
        selectedGift = this.dataset.gift;
        
        giftWrappers.forEach(w => {
            if (w.dataset.gift !== selectedGift) {
                w.classList.add('hidden');
                w.style.opacity = '0';
                w.style.transform = 'scale(0.8)';
            } else {
                w.classList.remove('hidden');
                w.style.opacity = '1';
                w.style.transform = 'scale(1.1)';
                const label = w.querySelector('.gift-label');
                if (label) {
                    label.style.display = 'block';
                    label.style.transition = 'opacity 0.3s ease';
                    label.style.opacity = '1';
                }
            }
        });
        
        const confirmationButtons = document.getElementById('giftConfirmationButtons');
        confirmationButtons.style.display = 'flex';
        confirmationButtons.classList.add('fade-in');
    });
});

// Handle letter next button
const letterNextBtn = document.getElementById('letterNextBtn');
if (letterNextBtn) {
    letterNextBtn.addEventListener('click', async function() {
        const letterSection = document.getElementById('letterSection');
        await fadeOut(letterSection);
        
        foodSelection.style.display = 'block';
        foodSelection.classList.add('fade-in');
    });
}

// Handle letter back button
const letterBackBtn = document.getElementById('letterBackBtn');
if (letterBackBtn) {
    letterBackBtn.addEventListener('click', async function() {
        const letterSection = document.getElementById('letterSection');
        await fadeOut(letterSection);
        
        // Reset envelope
        const envelope = letterSection.querySelector('.letter-full-envelope');
        if (envelope) {
            envelope.classList.remove('open');
        }
        
        giftSelection.style.display = 'block';
        giftSelection.classList.add('fade-in');
        
        // Reset gift wrappers
        giftWrappers.forEach(w => {
            w.classList.remove('hidden');
            w.style.opacity = '';
            w.style.transform = '';
            const label = w.querySelector('.gift-label');
            if (label) {
                label.style.display = 'none';
            }
        });
        
        document.getElementById('giftConfirmationButtons').style.display = 'none';
        selectedGift = null;
    });
}

const giftConfirmYesBtn = document.getElementById('giftConfirmYes');
const giftConfirmNoBtn = document.getElementById('giftConfirmNo');

giftConfirmYesBtn.addEventListener('click', async function() {
    giftWrappers.forEach(w => {
        w.classList.remove('hidden');
        const label = w.querySelector('.gift-label');
        if (label) {
            label.style.display = 'block';
        }
    });
    
    await fadeOut(giftSelection);
    
    foodSelection.style.display = 'block';
    foodSelection.classList.add('fade-in');
});

giftConfirmNoBtn.addEventListener('click', function() {
    giftWrappers.forEach(w => {
        w.classList.remove('hidden', 'selected');
        w.style.opacity = '';
        w.style.transform = '';
        const label = w.querySelector('.gift-label');
        if (label) {
            label.style.display = 'none';
        }
    });
    document.getElementById('giftConfirmationButtons').style.display = 'none';
    selectedGift = null;
});

const foodBtns = document.querySelectorAll('.food-btn');
foodBtns.forEach(btn => {
    btn.classList.add('smooth-button');
    btn.addEventListener('click', function() {
        foodBtns.forEach(b => b.classList.remove('selected'));
        this.classList.add('selected');
        selectedFood = this.dataset.food;
        
        document.querySelectorAll('.food-image').forEach(img => {
            img.classList.remove('visible');
            img.style.opacity = '0';
        });
        foodPlaceholder.style.display = 'none';

        const selectedImage = document.getElementById('food' + selectedFood.charAt(0).toUpperCase() + selectedFood.slice(1));
        if (selectedImage) {
            selectedImage.classList.add('visible');
            selectedImage.style.transition = 'opacity 0.5s ease';
            selectedImage.style.opacity = '1';
        }
        
        finishBtn.style.display = 'block';
        finishBtn.classList.add('fade-in');
    });
});

finishBtn.addEventListener('click', async function() {
    await fadeOut(foodSelection);
    
    const gallerySection = document.getElementById('gallerySection');
    gallerySection.style.display = 'block';
    gallerySection.classList.add('fade-in');
    
    if (window.twttr) {
        window.twttr.widgets.load();
    } else {
        const script = document.createElement('script');
        script.src = 'https://tenor.com/embed.js';
        script.async = true;
        document.body.appendChild(script);
    }
});

const galleryNextBtn = document.getElementById('galleryNextBtn');
galleryNextBtn.addEventListener('click', async function() {
    const gallerySection = document.getElementById('gallerySection');
    await fadeOut(gallerySection);
    
    const ratingSection = document.getElementById('ratingSection');
    ratingSection.style.display = 'block';
    ratingSection.classList.add('fade-in');
});

const stars = document.querySelectorAll('.star');
const ratingText = document.getElementById('ratingText');
const ratingMessages = {
    1: 'My code needs work... 😭',
    2: 'Could be better! 😔',
    3: 'It was nice! 😊',
    4: 'It was great! 😍',
    5: 'BEST CODE EVER! 💕✨'
};

stars.forEach(star => {
    star.style.transition = 'transform 0.2s ease, filter 0.2s ease';
    star.addEventListener('click', function() {
        selectedRating = parseInt(this.dataset.rating);
        
        stars.forEach(s => {
            s.classList.remove('active');
            s.style.transform = 'scale(1)';
        });
        
        for (let i = 0; i < selectedRating; i++) {
            stars[i].classList.add('active');
            stars[i].style.transform = 'scale(1.3)';
        }
        
        ratingText.textContent = ratingMessages[selectedRating];
        ratingText.style.transition = 'opacity 0.3s ease';
        ratingText.style.opacity = '1';
    });
});

const submitRatingBtn = document.getElementById('submitRatingBtn');
submitRatingBtn.classList.add('smooth-button');
submitRatingBtn.addEventListener('click', async function() {
    if (selectedRating === 0) {
        alert('Please select a rating! ⭐');
        return;
    }
    
    // Hide the submit button
    submitRatingBtn.style.display = 'none';
    
    // Get the selected stars display
    const starsDisplay = '⭐'.repeat(selectedRating);
    
    // Create a personalized message based on rating
    const customMessages = {
        1: 'Aw, I\'ll do better! But you still love me right? 🥺💕',
        2: 'Thanks for being honest! I\'ll improve! 😔✨',
        3: 'Yay! That\'s a nice rating! You\'re the best! 😊💕',
        4: 'Wohooo! Almost perfect! You\'re amazing! 😍✨',
        5: 'YIPIEEEEEEE! You\'re the best! I\'m so happy you loved it! 💕✨'
    };
    
    // Show the result
    const ratingResult = document.getElementById('ratingResult');
    const resultMessage = document.getElementById('resultMessage');
    const resultStars = document.getElementById('resultStars');
    
    resultMessage.textContent = customMessages[selectedRating];
    resultStars.textContent = `You rated: ${starsDisplay}`;
    
    ratingResult.style.display = 'block';
    ratingResult.classList.add('fade-in');
});

let noBtnSize = 1;
let noClickCount = 0;
let usedPositions = [];

function getNoOverlapPosition() {
    const maxAttempts = 50;
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
        const x = Math.random() * (window.innerWidth - 250);
        const y = Math.random() * (window.innerHeight - 250);
        
        let overlaps = false;
        for (let pos of usedPositions) {
            const distance = Math.sqrt(Math.pow(x - pos.x, 2) + Math.pow(y - pos.y, 2));
            if (distance < 220) {
                overlaps = true;
                break;
            }
        }
        
        if (!overlaps) {
            usedPositions.push({x, y});
            return {x, y};
        }
    }

    const fallback = {
        x: Math.random() * (window.innerWidth - 250),
        y: Math.random() * (window.innerHeight - 250)
    };
    usedPositions.push(fallback);
    return fallback;
}

noBtn.addEventListener('click', function() {
    noClickCount++;
    
    const catImg = document.createElement('img');
    catImg.className = 'cat-meme';
    catImg.src = `images/cat${noClickCount}.jpg`;
    
    const position = getNoOverlapPosition();
    catImg.style.left = position.x + 'px';
    catImg.style.top = position.y + 'px';
    
    document.body.appendChild(catImg);
    catMemeElements.push(catImg);
    
    noBtnSize -= 0.15;
    noBtn.style.transition = 'transform 0.3s ease';
    noBtn.style.transform = `scale(${noBtnSize})`;
    noBtn.style.position = 'relative';
    noBtn.style.left = (Math.random() * 60 - 30) + 'px';
    noBtn.style.top = (Math.random() * 60 - 30) + 'px';
    
    let yesSize = parseFloat(getComputedStyle(yesBtn).transform.match(/scale\(([^)]+)\)/)?.[1] || 1);
    yesBtn.style.transition = 'transform 0.3s ease';
    yesBtn.style.transform = `scale(${yesSize + 0.15})`;
    
    if (noBtnSize <= 0.2 || noClickCount >= 5) {
        noBtn.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        noBtn.style.opacity = '0';
        noBtn.style.transform = `scale(${noBtnSize}) scale(0)`;
        
        response.innerHTML = '💔 The cats have spoken!<br>They said... Yes? 😊';
        response.style.color = '#ff1744';
        response.style.display = 'block';
        response.classList.add('fade-in');
    }
});

// Handle returning from collage page
window.addEventListener('DOMContentLoaded', function() {
    if (window.location.hash === '#ratingSection') {
        const mainContainer = document.getElementById('mainContainer');
        const h1 = document.querySelector('h1');
        const question = document.querySelector('.question');
        const buttons = document.querySelector('.buttons');
        const bgGif = document.querySelector('.bg-gif-container');
        
        if (h1) h1.style.display = 'none';
        if (question) question.style.display = 'none';
        if (buttons) buttons.style.display = 'none';
        if (bgGif) bgGif.style.display = 'none';
        
        const ratingSection = document.getElementById('ratingSection');
        if (ratingSection) {
            ratingSection.style.display = 'block';
            ratingSection.classList.add('fade-in');
        }
    }
});
