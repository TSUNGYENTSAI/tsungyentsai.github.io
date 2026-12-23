// Project clips: silent, one at a time, each plays once when it comes on screen.
// Without this script the videos keep their native controls. With reduced motion
// or data saving switched on, nothing plays until the visitor presses Play.
(() => {
  let auto = !matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !(navigator.connection && navigator.connection.saveData);

  const clips = [...document.querySelectorAll(".clip video")].map((video) => {
    const button = document.createElement("button");
    const clip = { video, button, visible: false, done: false };

    button.type = "button";
    button.className = "clip-toggle";
    button.setAttribute("aria-describedby", video.closest("[aria-labelledby]").getAttribute("aria-labelledby"));
    button.addEventListener("click", () => {
      auto = false;
      if (video.paused) {
        clips.forEach((other) => other !== clip && other.video.pause());
        video.play();
      } else video.pause();
    });

    video.addEventListener("play", () => { clip.done = false; label(clip); });
    video.addEventListener("pause", () => label(clip));
    video.addEventListener("ended", () => { clip.done = true; label(clip); next(); });

    video.removeAttribute("controls");
    video.closest(".clip").append(button);
    label(clip);
    return clip;
  });

  function label({ video, button, done }) {
    button.textContent = !video.paused ? "Pause" : done ? "Replay" : "Play";
  }

  function next() {
    if (!auto || clips.some((clip) => !clip.video.paused)) return;
    const clip = clips.find((c) => c.visible && !c.done);
    if (clip) clip.video.play().catch(() => { auto = false; });
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const clip = clips.find((c) => c.video === entry.target);
      clip.visible = entry.isIntersecting;
      if (!clip.visible) clip.video.pause();
    }
    next();
  }, { threshold: 0.4 });
  clips.forEach((clip) => observer.observe(clip.video));
})();

// Links to #career-history lead into a closed <details>: open it.
(() => {
  const open = () => {
    const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    const details = target && target.closest("details");
    if (details && !details.open) { details.open = true; target.scrollIntoView(); }
  };
  addEventListener("hashchange", open);
  open();
})();
