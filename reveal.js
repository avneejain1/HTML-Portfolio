/* ScrollReveal settings: sections fade and slide in as you scroll down the page.
   Library: https://scrollrevealjs.org (loaded from the unpkg CDN in index.html) */
(function () {
  // If the CDN didn't load, do nothing: everything simply stays visible
  if (typeof window.ScrollReveal === "undefined") {
    return;
  }

  // Respect visitors who ask their device for less motion
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  var sr = ScrollReveal({
    distance: "32px",
    duration: 800,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    origin: "bottom",
    viewFactor: 0.15,
    // cleanup removes ScrollReveal's inline styles after each reveal, so my CSS
    // hover effects (card lift, button lift) and the theme fade keep working
    cleanup: true
  });

  // Only reveal elements that exist on this page (the home page and the case study share this file)
  function reveal(selector, options) {
    if (document.querySelector(selector)) {
      sr.reveal(selector, options);
    }
  }

  // Hero
  reveal(".hero-text", { origin: "left" });
  reveal(".stamp", { delay: 250, scale: 0.8 });
  reveal(".facts li", { interval: 120 });

  // About
  reveal("#about > .eyebrow, #about > h2, #about > .lead", { interval: 100 });
  reveal(".experience details", { interval: 100 });
  reveal(".sidebar .card", { origin: "right", interval: 150 });

  // Projects
  reveal("#projects > .eyebrow, #projects > h2, #projects > .lead", { interval: 100 });
  reveal("#projects article", { interval: 120 });

  // Contact
  reveal(".contact-info", { origin: "left" });
  reveal("#contact form", { origin: "right", delay: 150 });

  // Fairty case study
  reveal(".case-hero", { delay: 150 });
  reveal(".process li, .insights .card, .screens li", { interval: 100 });
  reveal(".talk-figure, .table-wrap, .wide-figure, .persona");
  reveal(".metrics li, .hmw li", { interval: 100 });
})();
