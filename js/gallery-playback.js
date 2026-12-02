(function () {
  const videos = document.querySelectorAll("#gallery video");
  for (const video of videos) {
    video.addEventListener("play", () => {
      if (video.paused) return;

      for (const other of videos) {
        if (other !== video && !other.paused) other.pause();
      }
    });
  }
})();
