const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

function updateCountdown() {
  const target = new Date("2027-03-10T09:00:00+05:30").getTime();
  const diff = Math.max(0, target - Date.now());
  [
    ["days", Math.floor(diff / 86400000)],
    ["hours", Math.floor(diff / 3600000) % 24],
    ["minutes", Math.floor(diff / 60000) % 60],
    ["seconds", Math.floor(diff / 1000) % 60]
  ].forEach(([id, value]) => {
    document.getElementById(id).textContent = String(value).padStart(2, "0");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Opens WhatsApp with the guest's name and greeting pre-filled.
// The guest must press Send inside WhatsApp.
const form = document.getElementById("wishForm");
const statusEl = document.getElementById("formStatus");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const guestName = document.getElementById("guestName").value.trim();
  const wishMessage = document.getElementById("wishMessage").value.trim();
  if (!guestName || !wishMessage) return;

  const message =
    "திருமண வாழ்த்து\n" +
    "மணமக்கள்: M. பிரேம்குமார் & P. புவனலெட்சுமி\n" +
    "பெயர்: " + guestName + "\n" +
    "வாழ்த்து: " + wishMessage;

  const whatsappUrl = "https://wa.me/919443146979?text=" + encodeURIComponent(message);
  window.location.href = whatsappUrl;
  statusEl.textContent = "WhatsApp திறக்கப்படுகிறது. அங்கு Send பொத்தானை அழுத்தவும்.";
});