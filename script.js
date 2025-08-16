// Countdown Timer
const countdownEl = document.getElementById("countdown");
const birthdayMessage = document.getElementById("birthday-message");
const slideshow = document.getElementById("slideshow");
const balloonsContainer = document.getElementById("balloons");
const song = document.getElementById("birthdaySong");
const bgMusic = document.getElementById("bg-music"); // background music element
const voice = new Audio("songs/voice.mp3"); // <-- your recorded voice

// Set target date
const targetDate = new Date("Aug 17, 2025 04:32:00").getTime();

// 🎶 Function to handle voice -> birthday song -> Zaalima
function playAfterCountdown() {
  // 🎤 Play your recorded voice first
  voice.play();

  // After your voice ends -> Play birthday song
  voice.onended = function () {
    song.play();
  };

  // After birthday song ends -> Play background music (Zaalima)
  song.onended = function () {
    bgMusic.muted = false;
    bgMusic.play();
  };

  startSlideshow();
  releaseBalloons();

  // Confetti popping effect
  function popConfetti() {
    var duration = 5 * 1000; // 5 seconds
    var end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }

  popConfetti();
}

let countdownInterval = setInterval(() => {
  let now = new Date().getTime();
  let distance = targetDate - now;

  if (distance <= 0) {
    clearInterval(countdownInterval);
    document.getElementById("countdown-container").style.display = "none";

    // Show message & slideshow
    birthdayMessage.classList.remove("hidden");
    slideshow.classList.remove("hidden");
    balloonsContainer.classList.remove("hidden");
    document.getElementById("music-container").classList.remove("hidden");

    // Call sequence
    playAfterCountdown();

  } else {
    let days = Math.floor(distance / (1000 * 60 * 60 * 24));
    let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdownEl.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }
}, 1000);

// ✅ Extra check: If page is refreshed after countdown already ended
window.addEventListener("load", () => {
  if (new Date().getTime() >= targetDate) {
    document.getElementById("countdown-container").style.display = "none";
    birthdayMessage.classList.remove("hidden");
    slideshow.classList.remove("hidden");
    balloonsContainer.classList.remove("hidden");
    document.getElementById("music-container").classList.remove("hidden");

    playAfterCountdown();
  }
});

// Slideshow
let slideIndex = 0;
function startSlideshow() {
  let slides = document.querySelectorAll(".slide");
  slides.forEach(slide => slide.style.display = "none");
  slideIndex++;
  if (slideIndex > slides.length) slideIndex = 1;
  slides[slideIndex - 1].style.display = "block";
  setTimeout(startSlideshow, 2500);
}

// Balloons
function releaseBalloons() {
  for (let i = 0; i < 20; i++) {
    let balloon = document.createElement("div");
    balloon.classList.add("balloon");
    balloon.style.left = Math.random() * window.innerWidth + "px";
    balloon.style.backgroundColor = randomColor();
    balloon.style.animationDuration = (5 + Math.random() * 5) + "s";
    balloonsContainer.appendChild(balloon);

    setTimeout(() => { balloon.remove(); }, 10000);
  }
}
function randomColor() {
  const colors = ["#ff7eb9", "#ff65a3", "#7afcff", "#feff9c", "#fff740"];
  return colors[Math.floor(Math.random() * colors.length)];
}
