const progress = document.getElementById("progress");
const controlIcon = document.getElementById("controlIcon");
const playPauseButton = document.querySelector(".play-pause-btn");
const forwardButton = document.querySelector(".controls button.forward");
const backwardButton = document.querySelector(".controls button.backward");
const songName = document.querySelector(".music-player h1");
const artistName = document.querySelector(".music-player p");
const coverImage = document.getElementById("coverImage");
const audio = new Audio();

const songs = [
  {
    title: "Boy With Love",
    name: "BTS",
    source: "Songs/BTS - Boy With Love.mp3",
  },
  {
    title: "Permission to Dance",
    name: "BTS",
    source: "Songs/BTS - Permission to Dance.mp3",
  },
  {
    title: "Golden",
    name: "Golden Official Lyric Video",
    source: "Songs/Golden Official Lyric Video.mp3",
  },
  {
    title: "Main Rahun",
    name: "From Parwarish",
    source: "Songs/Main Rahun (From Parwarish).mp3",
  },
  {
    title: "Malang Sajna",
    name: "Malang Sajna",
    source: "Songs/Malang Sajna.mp3",
  },
  {
    title: "Payphone",
    name: "Maroon 5 Ft Wiz Khalifa",
    source: "Songs/Maroon 5 Ft Wiz Khalifa  Payphone.mp3",
  },
  {
    title: "Blank Space",
    name: "Taylor Swift",
    source: "Songs/Taylor Swift - Blank Space.mp3",
  },
  {
    title: "Cruel Summer",
    name: "Taylor Swift",
    source: "Songs/Taylor Swift - Cruel Summer.mp3",
  },
];

let currentSongIndex = 0;

// Update song info and load audio
function updateSongInfo() {
  const song = songs[currentSongIndex];
  audio.src = song.source;
  songName.textContent = song.title;
  artistName.textContent = song.name;
  coverImage.src = songs[currentSongIndex].image;
  audio.load();
}

// Play or pause toggle
function togglePlayPause() {
  if (audio.paused) {
    audio.play();
    controlIcon.classList.add("fa-pause");
    controlIcon.classList.remove("fa-play");
  } else {
    audio.pause();
    controlIcon.classList.add("fa-play");
    controlIcon.classList.remove("fa-pause");
  }
}

// Update progress bar as song plays
audio.addEventListener("timeupdate", () => {
  progress.value = audio.currentTime;
});

// Set duration once metadata loads
audio.addEventListener("loadedmetadata", () => {
  progress.max = audio.duration;
});

// User seeks using progress bar
progress.addEventListener("input", () => {
  audio.currentTime = progress.value;
});

// Auto-play after seeking
progress.addEventListener("change", () => {
  audio.play();
  controlIcon.classList.add("fa-pause");
  controlIcon.classList.remove("fa-play");
});

// Move to next song
forwardButton.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  updateSongInfo();
  audio.play();
  controlIcon.classList.add("fa-pause");
  controlIcon.classList.remove("fa-play");
});

// Move to previous song
backwardButton.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  updateSongInfo();
  audio.play();
  controlIcon.classList.add("fa-pause");
  controlIcon.classList.remove("fa-play");
});

// Handle play/pause button
playPauseButton.addEventListener("click", togglePlayPause);

// Optional: Swiper (if using slider)
var swiper = new Swiper(".swiper", {
  effect: "coverflow",
  centeredSlides: true,
  initialSlide: 0,
  slidesPerView: "auto",
  spaceBetween: 40,
  coverflowEffect: {
    rotate: 25,
    stretch: 0,
    depth: 50,
    modifier: 1,
    slideShadows: false,
  },
  allowTouchMove: false,
  navigation: {
    nextEl: ".forward",
    prevEl: ".backward",
  },
});

// Init first song
updateSongInfo();
