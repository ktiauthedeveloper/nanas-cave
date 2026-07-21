// =========================
// BOTÃO DE ESCOLHER JOGO
// =========================

const games = [
    ' dead by daylight',
    ' roblox',
    ' stardew valley',
    ' minecraft',
    ' fortnite'
];

const chooseBtn = document.getElementById('choose-game');
const result = document.getElementById('game-result');

chooseBtn.addEventListener('click', () => {
    const random = games[Math.floor(Math.random() * games.length)];

    result.style.opacity = 0;

    setTimeout(() => {
        result.textContent = random;
        result.style.opacity = 1;
    }, 150);
});

// =========================
// GIFS FLUTUANDO
// =========================

const gifContainer = document.getElementById("gif-container");

const gifs = [
    "gifs/gif1.gif",
    "gifs/gif2.gif",
    "gifs/gif3.gif",
    "gifs/gif4.gif",
    "gifs/gif5.gif",
    "gifs/gif6.gif",
    "gifs/gif7.gif",
    "gifs/gif8.gif",
    "gifs/gif9.gif",
    "gifs/gif10.gif",
    "gifs/gif11.gif",
    "gifs/gif12.gif",
    "gifs/gif13.gif",
    "gifs/gif14.gif",
    "gifs/gif15.gif",
    "gifs/gif16.gif"
];

const cols = 4;
const rows = 4;

const cellWidth = window.innerWidth / cols;
const cellHeight = window.innerHeight / rows;

gifs.forEach((gif, index) => {

    const img = document.createElement("img");

    img.src = gif;
    img.className = "bg-gif";

    const col = index % cols;
    const row = Math.floor(index / cols);

    const offsetX = (Math.random() - 0.5) * 80;
    const offsetY = (Math.random() - 0.5) * 80;

    img.style.left = `${col * cellWidth + cellWidth / 2 + offsetX}px`;
    img.style.top = `${row * cellHeight + cellHeight / 2 + offsetY}px`;

    img.style.animationDelay = `${Math.random() * 6}s`;
    img.style.animationDuration = `${8 + Math.random() * 5}s`;

    img.style.width = `${90 + Math.random() * 70}px`;

    gifContainer.appendChild(img);

});

// =========================
// NEVE
// =========================

const snow = document.getElementById('snow');

function createSnowflake() {
    const flake = document.createElement('div');
    flake.classList.add('snowflake');
    flake.textContent = '❄';

    flake.style.left = Math.random() * 100 + 'vw';
    flake.style.fontSize = Math.random() * 10 + 10 + 'px';
    flake.style.animationDuration = Math.random() * 5 + 5 + 's';
    flake.style.opacity = Math.random();

    snow.appendChild(flake);

    setTimeout(() => {
        flake.remove();
    }, 10000);
}

setInterval(createSnowflake, 300);

// =========================
// MÚSICA
// =========================

const music = document.getElementById('music');
const musicBtn = document.getElementById('music-btn');

// tenta tocar automaticamente
music.volume = 0.35;

const playPromise = music.play();

if (playPromise !== undefined) {
    playPromise
        .then(() => {
            musicBtn.style.display = 'none';
        })
        .catch(() => {
            musicBtn.style.display = 'block';
        });
}

musicBtn.addEventListener('click', () => {
    music.play();
    musicBtn.style.display = 'none';
});

// =========================
// CORAÇÕES AO CLICAR
// =========================

document.addEventListener('click', (e) => {
    const heart = document.createElement('div');
    heart.textContent = '♡';
    heart.style.position = 'fixed';
    heart.style.left = e.clientX + 'px';
    heart.style.top = e.clientY + 'px';
    heart.style.color = '#ff9ac1';
    heart.style.fontSize = '24px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    heart.style.transition = 'all 1s ease-out';

    document.body.appendChild(heart);

    requestAnimationFrame(() => {
        heart.style.transform = 'translateY(-40px) scale(1.5)';
        heart.style.opacity = '0';
    });

    setTimeout(() => {
        heart.remove();
    }, 1000);
});