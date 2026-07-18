const hiddenWorld = document.getElementById('fst-hiddenWorld');
const darknessOverlay = document.getElementById('fst-darknessOverlay');
const target = document.getElementById('target');
const scoreElement = document.getElementById('score');
const floatingScoreContainer = document.getElementById('floating-score-container');
const playBtn = document.getElementById('fst-playBtn');
const stopBtn = document.getElementById('fst-stopBtn');
const gameContainer = document.getElementById('fst-gameContainer');
const shotsElement = document.getElementById('shots');
const gameOverModal = document.getElementById('fst-gameOverModal');
const finalScoreElement = document.getElementById('finalScore');
const restartBtn = document.getElementById('restartBtn');
const quitBtn = document.getElementById('quitBtn');
const modalTitle = document.getElementById('modalTitle');

let score = 0;
let shotsCount = 0;
const MAX_SHOTS = 10;
let isMoving = false;
let isPlaying = false;
let isPreviewing = false;
let moveTimeout = null;

playBtn.addEventListener('click', () => {
    isPlaying = true;
    isPreviewing = true;
    score = 0;
    shotsCount = 0;
    scoreElement.innerText = score;
    shotsElement.innerText = shotsCount;
    
    playBtn.classList.add('hidden');
    stopBtn.classList.remove('hidden');
    gameContainer.classList.remove('hidden');
    darknessOverlay.style.opacity = '0';
    
    spawnTarget();
    
    setTimeout(() => {
        if (!isPlaying) return;
        isPreviewing = false;
        darknessOverlay.style.opacity = '1';
        darknessOverlay.style.maskImage = `radial-gradient(circle 100px at -200px -200px, transparent 40%, black 100%)`;
    }, 500);
});

stopBtn.addEventListener('click', () => {
    isPlaying = false;
    clearTimeout(moveTimeout);
    target.style.transition = 'none';
    stopBtn.classList.add('hidden');
    playBtn.classList.remove('hidden');
    gameContainer.classList.add('hidden');
});

// Update flashlight position based on mouse movementCongrats
document.addEventListener('mousemove', (e) => {
    if (!isPlaying || isPreviewing) return;
    
    const rect = hiddenWorld.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const maskStr = `radial-gradient(circle 100px at ${x}px ${y}px, transparent 40%, black 100%)`;
    darknessOverlay.style.maskImage = maskStr;
});

function spawnTarget() {
    target.style.transition = 'none';
    const targetRadius = 50;
    const maxX = window.innerWidth - targetRadius * 2;
    const maxY = window.innerHeight - targetRadius * 2;
    
    const randomX = targetRadius + Math.random() * maxX;
    const randomY = targetRadius + Math.random() * maxY;
    
    target.style.left = `${randomX}px`;
    target.style.top = `${randomY}px`;
    target.style.display = 'block';
    isMoving = false;
    
    // Ép trình duyệt render để bỏ qua transition
    void target.offsetWidth;
    
    animateTarget();
}

function animateTarget() {
    if (isMoving) return;
    
    const targetRadius = 50;
    const maxX = window.innerWidth - targetRadius * 2;
    const maxY = window.innerHeight - targetRadius * 2;
    
    const nextX = targetRadius + Math.random() * maxX;
    const nextY = targetRadius + Math.random() * maxY;
    
    const currentX = parseFloat(target.style.left) || 0;
    const currentY = parseFloat(target.style.top) || 0;
    const dist = Math.hypot(nextX - currentX, nextY - currentY);
    
    // Tốc độ ngẫu nhiên từ 150px/s đến 650px/s để tạo độ khó
    const speed = 150 + Math.random() * 500;
    const duration = dist / speed;
    
    target.style.transition = `left ${duration}s ease-in-out, top ${duration}s ease-in-out`;
    target.style.left = `${nextX}px`;
    target.style.top = `${nextY}px`;
    
    clearTimeout(moveTimeout);
    moveTimeout = setTimeout(animateTarget, duration * 1000);
}

hiddenWorld.addEventListener('mousedown', (e) => {
    if (!isPlaying || isPreviewing) return;
    
    shotsCount++;
    shotsElement.innerText = shotsCount;
    
    if (!isMoving) {
        let clickedElement = e.target;
        let points = 0;
        
        while (clickedElement && clickedElement !== hiddenWorld) {
            if (clickedElement.classList.contains('ring')) {
                points = parseInt(clickedElement.getAttribute('data-points'), 10);
                break;
            }
            clickedElement = clickedElement.parentElement;
        }
        
        if (points > 0) {
            isMoving = true;
            
            score += points;
            scoreElement.innerText = score;
            showFloatingScore(points, e.clientX, e.clientY);
            
            clearTimeout(moveTimeout);
            
            // Tính toán vị trí thực tế của bia trên màn hình lúc bị bắn trúng
            const targetRect = target.getBoundingClientRect();
            const worldRect = hiddenWorld.getBoundingClientRect();
            const actualX = targetRect.left - worldRect.left + targetRect.width / 2;
            const actualY = targetRect.top - worldRect.top + targetRect.height / 2;
            
            createShatterEffect(actualX, actualY);
            target.style.display = 'none';
            
            // Luôn spawn lại bia kể cả khi hết đạn để nó tiếp tục bay phía sau background
            setTimeout(() => {
                spawnTarget();
            }, 300);
        }
    }
    
    if (shotsCount >= MAX_SHOTS) {
        isPlaying = false;
        setTimeout(endGame, 500);
    }
});

function endGame() {
    if (score === 0) {
        modalTitle.innerText = "Don't give up!";
        modalTitle.style.color = "#ff0000";
    } else {
        modalTitle.innerText = "Congrats!";
        modalTitle.style.color = "#00ffff";
    }
    
    finalScoreElement.innerText = score;
    gameOverModal.classList.remove('hidden');
    darknessOverlay.style.opacity = '0';
    stopBtn.classList.add('hidden');
}

restartBtn.addEventListener('click', () => {
    gameOverModal.classList.add('hidden');
    playBtn.click();
});

quitBtn.addEventListener('click', () => {
    gameOverModal.classList.add('hidden');
    stopBtn.click();
});

function createShatterEffect(x, y) {
    const colors = ['#00ffff', '#313131', '#ffffff'];
    const numParticles = 24;
    
    for (let i = 0; i < numParticles; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = 50 + Math.random() * 100;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        particle.style.setProperty('--tx', `${tx}px`);
        particle.style.setProperty('--ty', `${ty}px`);
        particle.style.setProperty('--rot', `${Math.random() * 360}deg`);
        
        hiddenWorld.appendChild(particle);
        
        // Clean up
        setTimeout(() => {
            particle.remove();
        }, 500);
    }
}

function showFloatingScore(points, x, y) {
    const floatEl = document.createElement('div');
    floatEl.classList.add('floating-score');
    floatEl.innerText = `+${points}`;
    floatEl.style.left = `${x}px`;
    floatEl.style.top = `${y}px`;
    
    if (points === 100) {
        floatEl.style.color = '#00ffff';
        floatEl.style.textShadow = '0 0 10px #00ffff, 0 0 5px #000';
    } else if (points >= 60) {
        floatEl.style.color = '#ffffff';
    } else {
        floatEl.style.color = '#aaaaaa';
    }

    floatingScoreContainer.appendChild(floatEl);
    
    // Clean up DOM element after animation ends
    setTimeout(() => {
        floatEl.remove();
    }, 1000);
}