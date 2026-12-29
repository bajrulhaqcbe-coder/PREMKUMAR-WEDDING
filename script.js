
const intro = document.getElementById("intro");
const video = document.getElementById("introVideo");
const invitation = document.getElementById("invitation");
const bgMusic = document.getElementById("bgMusic");

const soundBtn = document.getElementById("soundBtn");
const skipBtn = document.getElementById("skipBtn");
const musicBtn = document.getElementById("musicBtn");

// அழைப்பிதழைத் திறக்கும் செயல்பாடு
let invitationOpened = false;

function openInvitation() {
  if (invitationOpened) return;

  invitationOpened = true;
  intro.classList.add("hidden");
  invitation.classList.remove("hidden");
  musicBtn.classList.remove("hidden");

  window.scrollTo(0, 0);

  bgMusic.play().then(() => {
    musicBtn.textContent = "♫ இசை நிறுத்து";
  }).catch(() => {
    musicBtn.textContent = "♫ இசை இயக்கு";
  });
}

// காணொளி முடிந்ததும் அழைப்பிதழ் திறக்கும்
video.addEventListener("ended", openInvitation);

// காணொளி இயங்குவதில் பிழை ஏற்பட்டாலும் அழைப்பிதழ் திறக்கும்
video.addEventListener("error", openInvitation);

// அழைப்பிதழைத் தவிர்த்து நேரடியாகத் திறக்க
skipBtn.addEventListener("click", openInvitation);

// காணொளி ஒலி
soundBtn.addEventListener("click", () => {
  video.muted = !video.muted;

  soundBtn.textContent = video.muted
    ? "ஒலி இயக்கவும் 🔊"
    : "ஒலி நிறுத்தவும் 🔇";

  if (!video.muted) {
    video.play().catch(() => {});
  }
});

// பின்னணி இசை கட்டுப்பாடு
musicBtn.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play().then(() => {
      musicBtn.textContent = "♫ இசை நிறுத்து";
    }).catch(() => {
      musicBtn.textContent = "♫ இசை இயக்கு";
    });
  } else {
    bgMusic.pause();
    musicBtn.textContent = "♫ இசை இயக்கு";
  }
});

// திருமண நாள் கவுண்ட்டவுன்
const weddingDate = new Date("2027-03-10T09:00:00+05:30").getTime();

function updateCountdown() {
  const now = Date.now();
  const difference = weddingDate - now;

  if (difference <= 0) {
    document.getElementById("countdown").innerHTML =
      "<h2>திருமண நல்வாழ்த்துகள்! ❤️</h2>";
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
  );
  const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
  );
  const seconds = Math.floor(
    (difference / 1000) % 60
  );

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);

// WhatsApp வாழ்த்து
document.getElementById("whatsappBtn").addEventListener("click", () => {
  const message = document.getElementById("wishMessage").value.trim();

  if (!message) {
    alert("தயவுசெய்து உங்கள் வாழ்த்துச் செய்தியை எழுதுங்கள்.");
    return;
  }

  const phoneNumber = "919443146979";

  const text =
    "பிரேம்குமார் ❤️ புவனலெட்சுமி திருமண நல்வாழ்த்துகள்!\n\n" +
    message;

  const whatsappURL =
    "https://wa.me/" + phoneNumber +
    "?text=" + encodeURIComponent(text);

  window.open(whatsappURL, "_blank");
});
