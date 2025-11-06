// Ambil elemen HTML
const playButton = document.getElementById("playButton");
const song = document.getElementById("song");
const extraMessage = document.getElementById("extraMessage");
const message = document.querySelector(".message"); // pesan awal
const photo = document.querySelector(".photo"); // foto awal
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// 🎉 Efek confetti
const confetti = [];
for (let i = 0; i < 100; i++) {
  confetti.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 6 + 2,
    d: Math.random() * 100,
    color: `hsl(${Math.random() * 360}, 100%, 70%)`,
  });
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confetti.forEach(c => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2, false);
    ctx.fillStyle = c.color;
    ctx.fill();
  });
  updateConfetti();
}

function updateConfetti() {
  confetti.forEach(c => {
    c.y += Math.cos(c.d) + 1 + c.r / 2;
    c.x += Math.sin(c.d);
    if (c.y > canvas.height) {
      c.y = 0;
      c.x = Math.random() * canvas.width;
    }
  });
}

setInterval(drawConfetti, 20);

// 🎶 Saat tombol diklik
playButton.addEventListener("click", () => {
  song.play();
  playButton.textContent = "Musik Berjalan 🎧";

  // Tambahkan kelas fade-out ke foto & pesan
  photo.classList.add("fade-out");
  message.classList.add("fade-out");

  // Setelah 1.5 detik, sembunyikan mereka
  setTimeout(() => {
    photo.classList.add("hidden");
    message.classList.add("hidden");
  }, 1500);

  // Setelah 2 detik, munculkan pesan baru
  setTimeout(() => {
    extraMessage.classList.remove("hidden");
  }, 2000);
});
