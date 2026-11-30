/* GLPUSA landing — hero video swap + pill dust particles */
(function () {
  "use strict";

  /* ---- Hero video: show it only once a real file loads ---- */
  var media = document.querySelector(".hero-media");
  var video = media && media.querySelector("video");
  if (video) {
    var markReady = function () { media.classList.add("has-video"); };
    video.addEventListener("loadeddata", markReady);
    video.addEventListener("playing", markReady);
    video.addEventListener("error", function () { media.classList.remove("has-video"); }, true);
    // Sources that 404 fire `error` on the <source>, so listen there too.
    var sources = video.querySelectorAll("source");
    var failed = 0;
    for (var i = 0; i < sources.length; i++) {
      sources[i].addEventListener("error", function () {
        failed++;
        if (failed >= sources.length) media.classList.remove("has-video");
      });
    }
    var tryPlay = video.play && video.play();
    if (tryPlay && tryPlay.catch) tryPlay.catch(function () { /* autoplay blocked — poster/scene stays */ });
  }

  /* ---- Pill dust ---- */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var stage = document.querySelector(".pill-stage");
  var layer = stage && stage.querySelector(".pill-dust");
  var pill = stage && stage.querySelector(".pill-float");
  if (!layer || !pill || reduce) return;

  var MAX = 42;
  var live = 0;

  function rand(min, max) { return min + Math.random() * (max - min); }

  function spawn() {
    if (document.hidden || live >= MAX) return;
    var sr = stage.getBoundingClientRect();
    var pr = pill.getBoundingClientRect();
    // Emit from a ring around the pill's lower two-thirds, biased to the edges.
    var cx = pr.left - sr.left + pr.width / 2;
    var cy = pr.top - sr.top + pr.height / 2;
    var r = pr.width / 2;
    var ang = rand(-0.35, Math.PI + 0.35);           // 0..π = lower half, with spill above the sides
    var dist = r * rand(0.72, 1.08);
    var x = cx + Math.cos(ang) * dist;
    var y = cy + Math.sin(ang) * dist * 0.92;

    var size = rand(2, 7);
    var m = document.createElement("span");
    m.className = "mote";
    m.style.setProperty("--x", x + "px");
    m.style.setProperty("--y", y + "px");
    m.style.setProperty("--s", size + "px");
    m.style.setProperty("--b", (size > 5 ? rand(0.6, 1.4) : rand(0, 0.6)) + "px");
    m.style.setProperty("--o", rand(0.55, 1).toFixed(2));
    m.style.setProperty("--dx", rand(-38, 38) + "px");
    m.style.setProperty("--dy", rand(90, 230) + "px");
    m.style.setProperty("--d", rand(3.2, 6.5) + "s");
    m.style.setProperty("--delay", rand(0, 0.4) + "s");
    layer.appendChild(m);
    live++;
    m.addEventListener("animationend", function () { m.remove(); live--; });
  }

  // Steady trickle with a little randomness so it never looks mechanical.
  function loop() {
    spawn();
    if (Math.random() < 0.35) spawn();
    setTimeout(loop, rand(110, 260));
  }
  // Seed a few so the stage isn't empty on first paint.
  for (var k = 0; k < 10; k++) spawn();
  loop();
})();
