import './style.css'
import videojs from 'video.js'
import 'video.js/dist/video-js.css'

// Initialize Player
const player = videojs('live-player', {
    fluid: true,
    controls: true,
    autoplay: false,
    preload: 'auto'
});

// Server Switching Logic
const buttons = document.querySelectorAll('.server-btn');

const changeServer = (url, btn) => {
    // Update Source
    player.src({
        src: url,
        type: 'application/x-mpegURL'
    });
    player.play().catch(e => console.log('Autoplay blocked', e));

    // Update UI
    buttons.forEach(b => {
        b.classList.remove('active', 'bg-red-700', 'border-white');
        b.classList.add('bg-gray-800', 'border-transparent');
    });
    
    // Set active state
    btn.classList.remove('bg-gray-800', 'border-transparent');
    btn.classList.add('active', 'bg-red-700', 'border-white', 'border-2');
};

// Add Event Listeners
buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const url = btn.dataset.url;
        changeServer(url, btn);
    });
});

// Initialize with First Server
const firstBtn = buttons[0];
if (firstBtn) {
    // changeServer(firstBtn.dataset.url, firstBtn);
    // Don't auto-play immediately to save bandwidth/user data preference, wait for user interaction or use poster
    // Just define the source
    player.src({
        src: firstBtn.dataset.url,
        type: 'application/x-mpegURL'
    });
    // Set active UI without playing
    firstBtn.classList.add('active', 'bg-red-700', 'border-white', 'border-2');
    firstBtn.classList.remove('bg-gray-800', 'border-transparent');
}

// Countdown Logic
const matchDate = new Date();
matchDate.setHours(matchDate.getHours() + 2); // Mock 2 hours from now

const countdownEl = document.getElementById('countdown');
if(countdownEl) {
    const updateCountdown = () => {
        const now = new Date();
        const diff = matchDate - now;

        if (diff <= 0) {
            countdownEl.innerHTML = "المباراة بدأت!";
            return;
        }

        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        countdownEl.innerHTML = `يبدأ خلال: ${hours}س ${minutes}د ${seconds}ث`;
        countdownEl.classList.remove('hidden');
    };
    
    setInterval(updateCountdown, 1000);
    updateCountdown();
}
