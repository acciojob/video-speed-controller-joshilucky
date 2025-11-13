document.addEventListener("DOMContentLoaded", () => {

    const video = document.querySelector(".viewer");
    const toggle = document.querySelector(".toggle");
    const progressFilled = document.querySelector(".progress__filled");

    const volume = document.getElementById("volume");
    const speed = document.getElementById("playbackSpeed");
    const rewind = document.getElementById("rewind");
    const forward = document.getElementById("forward");

    // Play / Pause toggle
    function togglePlay() {
        if (video.paused) {
            video.play();
            toggle.textContent = "❚❚";
        } else {
            video.pause();
            toggle.textContent = "►";
        }
    }

    toggle.addEventListener("click", togglePlay);

    // Update progress bar
    video.addEventListener("timeupdate", () => {
        const percent = (video.currentTime / video.duration) * 100;
        progressFilled.style.width = percent + "%";
    });

    // Volume control
    volume.addEventListener("input", () => {
        video.volume = volume.value;
    });

    // Playback speed control
    speed.addEventListener("input", () => {
        video.playbackRate = speed.value;
    });

    // Rewind
    rewind.addEventListener("click", () => {
        video.currentTime = Math.max(0, video.currentTime - 10);
    });

    // Forward
    forward.addEventListener("click", () => {
        video.currentTime = Math.min(video.duration, video.currentTime + 25);
    });

});
