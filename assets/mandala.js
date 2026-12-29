/* ==========================================================================
   Axis & Insights — User-Provided Mandala Art Loader
   Mounts transparent, theme-tinted PNG renders of the supplied mandala:
     • mandala-amber.png  (#EC9D58) — dark midnight slate bands & hover states
     • mandala-copper.png (#994E2C) — light alabaster/sand sections & dividers
     • mandala-slate.png  (#1D2734) — subtle emboss on copper backing card
   ========================================================================== */

(function () {
  function createImg(src, className) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    img.className = className;
    img.decoding = "async";
    img.draggable = false;
    return img;
  }

  function mountMandalas() {
    document.querySelectorAll("[data-mandala]").forEach((host) => {
      if (host.dataset.mounted === "true") return;

      const isDarkBand = Boolean(
        host.closest(".section-navy, .site-footer, .card-face")
      );
      const isEmboss = host.classList.contains("card-mandala-emboss");
      const isServiceCorner = host.classList.contains("mandala-corner");

      if (isServiceCorner) {
        // Dual layer allows silky copper -> amber tint swap on card hover
        host.appendChild(createImg("assets/mandala-copper.png", "mandala-img mandala-img-base"));
        host.appendChild(createImg("assets/mandala-amber.png", "mandala-img mandala-img-hover"));
      } else if (isEmboss) {
        host.appendChild(createImg("assets/mandala-slate.png", "mandala-img"));
      } else if (isDarkBand) {
        host.appendChild(createImg("assets/mandala-amber.png", "mandala-img"));
      } else {
        host.appendChild(createImg("assets/mandala-copper.png", "mandala-img"));
      }

      host.dataset.mounted = "true";
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountMandalas);
  } else {
    mountMandalas();
  }
})();
