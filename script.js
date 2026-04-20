const audio = document.getElementById("audio");
const playPauseBtn = document.getElementById("playPause");
const muteBtn = document.getElementById("mute");
const volumeSlider = document.getElementById("volume");
const timeDisplay = document.getElementById("time");
const durationDisplay = document.getElementById("duration");
const progressBar = document.getElementById("progress");
const speedControl = document.getElementById("speed");

let isPlaying = false;

// PLAY / PAUSE
playPauseBtn.addEventListener("click", () => {
    if (!isPlaying) {
        audio.play();
        playPauseBtn.textContent = "Pause";
    } else {
        audio.pause();
        playPauseBtn.textContent = "Play";
    }
    isPlaying = !isPlaying;
});

// RESET WHEN FINISHED
audio.addEventListener("ended", () => {
    isPlaying = false;
    playPauseBtn.textContent = "Play";
});

// MUTE
muteBtn.addEventListener("click", () => {
    audio.muted = !audio.muted;
    muteBtn.textContent = audio.muted ? "Unmute" : "Mute";
});

// VOLUME
volumeSlider.addEventListener("input", () => {
    audio.volume = volumeSlider.value;
});

// TIME UPDATE
audio.addEventListener("timeupdate", () => {
    updateTime();
    updateProgress();
});

// LOAD DURATION
audio.addEventListener("loadedmetadata", () => {
    let min = Math.floor(audio.duration / 60);
    let sec = Math.floor(audio.duration % 60);
    if (sec < 10) sec = "0" + sec;
    durationDisplay.textContent = `${min}:${sec}`;
});

// UPDATE CURRENT TIME
function updateTime() {
    let min = Math.floor(audio.currentTime / 60);
    let sec = Math.floor(audio.currentTime % 60);
    if (sec < 10) sec = "0" + sec;
    timeDisplay.textContent = `${min}:${sec}`;
}

// PROGRESS BAR UPDATE
function updateProgress() {
    progressBar.value = (audio.currentTime / audio.duration) * 100;
}

// SEEK
progressBar.addEventListener("input", () => {
    audio.currentTime = (progressBar.value / 100) * audio.duration;
});

// SKIP FUNCTION
function skip(seconds) {
    audio.currentTime += seconds;
}

// SPEED CONTROL
speedControl.addEventListener("change", () => {
    audio.playbackRate = speedControl.value;
});

// KEYBOARD CONTROLS
document.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
        e.preventDefault();
        playPauseBtn.click();
    }

    if (e.code === "ArrowRight") {
        skip(5);
    }

    if (e.code === "ArrowLeft") {
        skip(-5);
    }

    if (e.code === "ArrowUp") {
        audio.volume = Math.min(1, audio.volume + 0.1);
        volumeSlider.value = audio.volume;
    }

    if (e.code === "ArrowDown") {
        audio.volume = Math.max(0, audio.volume - 0.1);
        volumeSlider.value = audio.volume;
    }
});