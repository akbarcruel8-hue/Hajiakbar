
const danaNumber = "083182386351";

const copyButton = document.getElementById("copyDana");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

// SALIN NOMOR DANA
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(danaNumber);
    showToast("Nomor DANA berhasil disalin!");
  } catch (error) {
    const temp = document.createElement("textarea");
    temp.value = danaNumber;

    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();

    showToast("Nomor DANA berhasil disalin!");
  }
});

// POPUP QRIS
const modal = document.getElementById("qrisModal");

document.getElementById("showQris").onclick = () => {
  modal.classList.add("open");
};

document.getElementById("closeQris").onclick = () => {
  modal.classList.remove("open");
};

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.remove("open");
  }
});

// MUSIK OTOMATIS
const music = document.getElementById("backgroundMusic");

music.volume = 0.55;

function playMusic() {
  music.play().catch(() => {});
}

window.addEventListener("load", playMusic);

// Browser Android mungkin membutuhkan
// satu sentuhan layar sebelum musik berbunyi.
["click", "touchstart"].forEach(event => {
  document.addEventListener(event, playMusic, {
    once: true
  });
});
