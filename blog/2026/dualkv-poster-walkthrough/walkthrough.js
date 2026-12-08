(() => {
  const clips = Array.from(document.querySelectorAll(".dualkv-clip"));
  const links = document.querySelectorAll("#dualkv-blocks a");
  const video = document.createElement("video");
  video.controls = true;
  video.playsInline = true;
  video.preload = "none";

  let selectedClip;

  function selectClip() {
    const clip = clips.find((item) => "#" + item.id === location.hash) || clips[0];
    if (clip === selectedClip) return;
    selectedClip = clip;

    video.pause();
    const heading = clip.querySelector("h2");
    const captions = document.createElement("track");
    captions.kind = "captions";
    captions.label = "English";
    captions.srclang = "en";
    captions.src = clip.dataset.captions;

    video.replaceChildren(captions);
    video.poster = clip.dataset.poster;
    video.src = clip.querySelector(".dualkv-mp4").getAttribute("href");
    video.setAttribute("aria-labelledby", heading.id);
    heading.after(video);

    for (const item of clips) item.hidden = item !== clip;
    for (const link of links) {
      if (link.hash === "#" + clip.id) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    }
  }

  window.addEventListener("hashchange", selectClip);
  selectClip();
})();
