/* WowMoman — Interaktivität (selbst-enthalten, keine externen Abhängigkeiten)
   - Mobile-Navigation
   - Scroll-Reveals (IntersectionObserver)
   - Affirmationen-Rotator
   - Hero-Video-Andockstelle (Platzhalter für spätere Higgsfield-Frame-Sequenz)
*/
(function () {
  "use strict";

  /* ---- Mobile- und Tablet-Navigation ---- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    var media = window.matchMedia("(max-width: 1180px)");
    function setMenu(open, restoreFocus) {
      links.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      if (restoreFocus) toggle.focus();
    }
    toggle.addEventListener("click", function () { setMenu(!links.classList.contains("open")); });
    links.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && links.classList.contains("open")) setMenu(false, true); });
    document.addEventListener("click", function (e) { if (!e.target.closest(".nav") && links.classList.contains("open")) setMenu(false); });
    function closeAtBreakpoint(e) { if (!e.matches) setMenu(false); }
    if (media.addEventListener) media.addEventListener("change", closeAtBreakpoint); else media.addListener(closeAtBreakpoint);
  }
  document.documentElement.classList.add("js");

  /* ---- Affirmationen-Rotator ---- */
  var affirmText = document.querySelector(".affirm-text");
  var dotsWrap = document.querySelector(".affirm-dots");
  if (affirmText) {
    var affirmations = [
      "Ich bin die Architektin meines Erfolgs. Ich diskutiere nicht mit meinen Zielen.",
      "Meine Angst ist kleiner als meine Vision. Ich handle sofort.",
      "Geld fließt zu mir, weil ich Werte schaffe und mutig verkaufe.",
      "Jeder Tag ist ein guter Tag, um neu anzufangen.",
      "Ich stehe wie der Phönix aus der Asche auf: stärker, besser, phänomenal.",
      "Ich brauche keine Erlaubnis, um mein Leben zu leben. Ich gehe jetzt leben.",
      "Ich bin eine Gewinnerin, denn ich treffe Entscheidungen rasch und bleibe lange dabei.",
      "Ich bin tatkräftig und umsetzungsstark. Lieber beginne ich unvollkommen, als perfekt zu zögern.",
      "Ich werde immer stärker; ich bin voller Stärke und Kraft. Ich gebe niemals auf.",
      "Ich bin eine Schöpferin und erschaffe mir das Leben, das ich haben will.",
      "Ich bin mutig und gehe trotz Angst vorwärts.",
      "Ich bin Reichtum, ich bin Wohlstand, ich bin Überfluss. Ich bin ein Geldmagnet.",
      "Ich bin auf dem Weg, Millionärin zu sein. Alles Große braucht Zeit.",
      "Ich akzeptiere keine Ausreden; ich suche Lösungen.",
      "Ich bin die Gestalterin meines Lebens."
    ];
    var idx = 0;
    var dots = [];
    if (dotsWrap) {
      affirmations.forEach(function (_, i) {
        var b = document.createElement("button");
        b.setAttribute("aria-label", "Affirmation " + (i + 1));
        b.type = "button";
        b.addEventListener("click", function () { show(i); });
        dotsWrap.appendChild(b);
        dots.push(b);
      });
    }
    function render() {
      affirmText.textContent = "„" + affirmations[idx] + "“";
      dots.forEach(function (d, i) { d.classList.toggle("active", i === idx); d.setAttribute("aria-pressed", String(i === idx)); });
    }
    function show(i) {
      idx = (i + affirmations.length) % affirmations.length;
      affirmText.classList.add("fade");
      setTimeout(function () { render(); affirmText.classList.remove("fade"); }, 320);
    }
    render();
    var motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    var timer = null, paused = motion.matches;
    var pause = document.createElement("button"); pause.type = "button"; pause.className = "affirm-pause";
    function updateTimer() {
      if (timer !== null) clearInterval(timer); timer = null;
      if (!paused && !document.hidden) timer = setInterval(function () { show(idx + 1); }, 5000);
      pause.textContent = paused ? "Automatische Anzeige starten" : "Automatische Anzeige pausieren";
    }
    pause.addEventListener("click", function () { paused = !paused; updateTimer(); });
    if (dotsWrap) dotsWrap.after(pause);
    document.addEventListener("visibilitychange", updateTimer);
    updateTimer();
  }

  /* ---- Hero-Video-Andockstelle ----
     Später: hier wird die Higgsfield-Frame-Sequenz per Canvas-Scrub eingehängt
     (siehe scroll-cinematic Skill). Aktuell nur Platzhalter-Gradient im CSS. */
  window.WOWMOMAN_HERO_READY = true;

  /* Kein Newsletter-Versand: keine E-Mail-Eingabe ohne Dienst. */
})();
