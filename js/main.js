// ==================================
// GUEST PERSONALIZATION
// ==================================

const urlParams = new URLSearchParams(window.location.search);
const guestId = urlParams.get("id");

const guestNameElement = document.getElementById("guest-name");

async function loadGuest() {
    try {
        const response = await fetch("data/guest.json");

        if (!response.ok) {
            throw new Error("Gagal mengambil data tamu");
        }

        const guests = await response.json();

        const guest = guests.find(
            item => item.id === Number(guestId)
        );

        guestNameElement.textContent = guest
            ? guest.name
            : "Bapak/Ibu";

    } catch (error) {
        guestNameElement.textContent = "Bapak/Ibu";
        console.error("Error:", error);
    }
}

loadGuest();


// ==================================
// OPEN INVITATION
// ==================================

const openButton = document.getElementById("open-invitation");
const bgMusic = document.getElementById("bg-music");
const openingPage = document.getElementById("opening");
const mainContent = document.getElementById("main-content");
const musicButton = document.getElementById("music-toggle");

function updateMusicIcon() {
    musicButton.innerHTML = bgMusic.paused
        ? '<i class="bi bi-volume-mute-fill"></i>'
        : '<i class="bi bi-volume-up-fill"></i>';
}

// Open invitation

openButton.addEventListener("click", async function () {

    openingPage.style.display = "none";
    mainContent.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    try {
        await bgMusic.play();
    } catch (error) {
        console.warn("Musik tidak dapat diputar:", error);
    }

    updateMusicIcon();
});

// Toggle music

musicButton.addEventListener("click", async function () {

    if (bgMusic.paused) {
        try {
            await bgMusic.play();
        } catch (error) {
            console.warn("Musik tidak dapat diputar:", error);
        }
    } else {
        bgMusic.pause();
    }

    updateMusicIcon();
});

// Update icon whenever playback state changes

bgMusic.addEventListener("play", updateMusicIcon);
bgMusic.addEventListener("pause", updateMusicIcon);