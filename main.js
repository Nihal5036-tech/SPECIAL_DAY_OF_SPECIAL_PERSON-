// js/main.js
// Birthday page without countdown (Joanna's birthday greeting)

const carouselImg = document.getElementById('carousel-img');
const quoteEl = document.getElementById('quote');
const music = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');

// ----- Image Carousel -----
const photos = [
  'assets/photo1.png',
  'assets/photo2.png',
  'assets/photo3.png',
];
let photoIndex = 0;
function rotatePhoto() {
  photoIndex = (photoIndex + 1) % photos.length;
  carouselImg.src = photos[photoIndex];
}

// ----- Quote Rotator -----
const quotes = [
  "‘Count your life by smiles, not tears.’ – John Lennon",
  "‘The more you praise and celebrate your life, the more there is in life to celebrate.’ – Oprah Winfrey",
  "‘Every year on your birthday, you get a chance to start new.’ – Sammy Hagar",
];
let quoteIndex = 0;
function rotateQuote() {
  quoteIndex = (quoteIndex + 1) % quotes.length;
  quoteEl.textContent = quotes[quoteIndex];
}

// ----- Music Controls -----
let isMuted = true;
music.volume = 0.5;
music.muted = isMuted;
musicToggle.addEventListener('click', () => {
  isMuted = !isMuted;
  music.muted = isMuted;
  musicToggle.textContent = isMuted ? '🔈 Unmute' : '🔊 Mute';
});

// Autoplay music after user interaction (required by browsers)
window.addEventListener('click', () => {
  if (music.paused) {
    music.play();
  }
}, {once: true});

// ----- Intervals -----
setInterval(rotatePhoto, 5000); // every 5 seconds
setInterval(rotateQuote, 7000); // every 7 seconds

// Initial calls
rotatePhoto();
rotateQuote();
