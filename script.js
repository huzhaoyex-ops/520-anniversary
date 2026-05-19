const musicButton = document.querySelector(".music-button");
const musicLabel = document.querySelector(".music-label");
const audio = document.querySelector("#bgm");

const song = {
  title: "张杰《他不懂》",
  src: "",
  url: "https://www.kugou.com/song/2hpdo0b.html",
};

if (song.src) {
  audio.src = song.src;
  musicLabel.textContent = `播放 ${song.title}`;
} else {
  musicLabel.textContent = `打开 ${song.title}`;
}

musicButton.addEventListener("click", async () => {
  if (!song.src) {
    window.open(song.url, "_blank", "noopener,noreferrer");
    return;
  }

  if (audio.paused) {
    await audio.play();
    musicButton.setAttribute("aria-pressed", "true");
    musicLabel.textContent = `正在播放 ${song.title}`;
    return;
  }

  audio.pause();
  musicButton.setAttribute("aria-pressed", "false");
  musicLabel.textContent = `播放 ${song.title}`;
});
