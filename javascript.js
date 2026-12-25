
// =====================================
// 1. GIRLFRIEND'S NAME
// =====================================
const girlfriendName = "Love";

document.getElementById("girlfriendName").textContent =
    girlfriendName;


// =====================================
// 2. FALLING SNOW ANIMATION
// =====================================
const snowLayer = document.getElementById("snowLayer");

for (let i = 0; i < 75; i++) {
    const flake = document.createElement("span");

    flake.className = "snowflake";
    flake.textContent = Math.random() > 0.5 ? "❄" : "•";
    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = (6 + Math.random() * 12) + "px";
    flake.style.animationDuration = (7 + Math.random() * 13) + "s";
    flake.style.animationDelay = (-Math.random() * 20) + "s";
    flake.style.setProperty(
        "--drift",
        (-50 + Math.random() * 100) + "px"
    );

    snowLayer.appendChild(flake);
}


// =====================================
// 3. CHRISTMAS BACKGROUND MUSIC
// =====================================
const music = document.getElementById("christmasMusic");
const musicButton = document.getElementById("musicButton");
const musicIcon = document.getElementById("musicIcon");
const musicLabel = document.getElementById("musicLabel");
const musicNote = document.getElementById("musicNote");

// Set music volume
music.volume = 1.0;

// Update music button
function updateMusicButton(isPlaying) {
    if (isPlaying) {
        musicIcon.textContent = "❚❚";
        musicLabel.textContent = "Pause Christmas Music";
        musicNote.textContent = "Enjoy our Christmas music ❤️";
    } else {
        musicIcon.textContent = "▶";
        musicLabel.textContent = "Play Christmas Music";
    }
}

// Attempt autoplay
async function startMusic() {
    try {
        await music.play();

        updateMusicButton(true);

        console.log("Christmas music started successfully!");

        return true;

    } catch (error) {
        console.log("Browser blocked autoplay:", error);

        musicNote.textContent =
            "Your browser may have blocked automatic music playback ❤️";

        updateMusicButton(false);

        return false;
    }
}

// Try autoplay as soon as the page is ready
function initializeMusic() {
    startMusic();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeMusic);
} else {
    initializeMusic();
}

// Keep button status synchronized
music.addEventListener("play", () => {
    updateMusicButton(true);
});

music.addEventListener("pause", () => {
    updateMusicButton(false);
});

// Play / Pause button
musicButton.addEventListener("click", async () => {
    if (music.paused) {
        await startMusic();
    } else {
        music.pause();
    }
});


// =====================================
// 4. SURPRISE MESSAGE POPUP
// =====================================
const modal = document.getElementById("surpriseModal");

function openSurprise() {
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
}

function closeSurprise() {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
}

document.getElementById("surpriseButton")
    .addEventListener("click", openSurprise);

document.getElementById("closeModal")
    .addEventListener("click", closeSurprise);

document.getElementById("modalOkay")
    .addEventListener("click", closeSurprise);

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeSurprise();
    }
});


// =====================================
// 5. PERSONAL PHOTO POPUP
// =====================================
const photoModal = document.getElementById("photoModal");

function openPhoto() {
    photoModal.classList.add("show");
    photoModal.setAttribute("aria-hidden", "false");
}

function closePhoto() {
    photoModal.classList.remove("show");
    photoModal.setAttribute("aria-hidden", "true");
}

document.getElementById("photoButton")
    .addEventListener("click", openPhoto);

document.getElementById("closePhoto")
    .addEventListener("click", closePhoto);

photoModal.addEventListener("click", (event) => {
    if (event.target === photoModal) {
        closePhoto();
    }
});


// =====================================
// 6. CLOSE POPUPS WITH ESCAPE KEY
// =====================================
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeSurprise();
        closePhoto();
    }
});
