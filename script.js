const introScreen = document.getElementById("introScreen");
const introVideo = document.getElementById("introVideo");
const invitation = document.getElementById("invitation");
const openInvite = document.getElementById("openInvite");
const skipVideo = document.getElementById("skipVideo");
const pages = Array.from(document.querySelectorAll(".page"));
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageCount = document.getElementById("pageCount");
const pageDots = document.getElementById("pageDots");
const homeBtn = document.getElementById("homeBtn");
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
let currentPage = 0;

function showInvitation() {
  introScreen.classList.add("hidden");
  invitation.classList.remove("hidden");
  showPage(0);
}

function showPage(index) {
  currentPage = Math.max(0, Math.min(index, pages.length - 1));
  pages.forEach((page, i) => page.classList.toggle("active", i === currentPage));
  pageCount.textContent = `பக்கம் ${currentPage + 1} / ${pages.length}`;
  prevBtn.disabled = currentPage === 0;
  nextBtn.textContent = currentPage === pages.length - 1 ? "மீண்டும் தொடங்கு ↻" : "அடுத்தது →";
  Array.from(pageDots.children).forEach((dot, i) => dot.classList.toggle("active", i === currentPage));
}

pages.forEach((page, i) => {
  const dot = document.createElement("button");
  dot.className = "dot";
  dot.type = "button";
  dot.title = page.dataset.title || `பக்கம் ${i + 1}`;
  dot.setAttribute("aria-label", dot.title);
  dot.addEventListener("click", () => showPage(i));
  pageDots.appendChild(dot);
});

openInvite.addEventListener("click", showInvitation);
skipVideo.addEventListener("click", showInvitation);
introVideo.addEventListener("ended", showInvitation);
introVideo.addEventListener("error", () => {
  // If the video file is missing or unsupported, keep the opening screen
  // visible so the visitor can press the invitation button.
});
window.addEventListener("load", () => {
  const attempt = introVideo.play();
  if (attempt && typeof attempt.catch === "function") attempt.catch(() => {});
});

prevBtn.addEventListener("click", () => showPage(currentPage - 1));
nextBtn.addEventListener("click", () => showPage(currentPage === pages.length - 1 ? 0 : currentPage + 1));
homeBtn.addEventListener("click", () => showPage(0));

musicToggle.addEventListener("click", async () => {
  if (bgMusic.paused) {
    try {
      await bgMusic.play();
      musicToggle.textContent = "♫ இசை நிறுத்து";
    } catch (error) {
      musicToggle.textContent = "இசை கிடைக்கவில்லை";
    }
  } else {
    bgMusic.pause();
    musicToggle.textContent = "♫ இசை";
  }
});

function updateCountdown() {
  const target = new Date("2027-03-10T09:00:00+05:30").getTime();
  const now = Date.now();
  const distance = target - now;
  const el = document.getElementById("countdown");
  if (!el) return;
  if (distance <= 0) {
    el.textContent = "திருமண நாள் வந்துவிட்டது!";
    return;
  }
  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance % 86400000) / 3600000);
  const minutes = Math.floor((distance % 3600000) / 60000);
  const seconds = Math.floor((distance % 60000) / 1000);
  el.textContent = `${days} நாள் · ${hours} மணி · ${minutes} நிமிடம் · ${seconds} விநாடி`;
}
updateCountdown();
setInterval(updateCountdown, 1000);
