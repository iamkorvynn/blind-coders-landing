// Progressive enhancement only: the page is complete without JavaScript.
// Pause the decorative waveform when it is off-screen or the tab is hidden.
(function () {
  var wave = document.querySelector(".wave");
  if (!wave || !("IntersectionObserver" in window)) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      wave.style.visibility = entry.isIntersecting ? "visible" : "hidden";
    });
  });
  observer.observe(wave);
})();
