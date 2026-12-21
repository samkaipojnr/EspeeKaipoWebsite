(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var reduced = reduce.matches;
  document.documentElement.classList.add("js");

  reduce.addEventListener("change", function () {
    reduced = reduce.matches;
    if (reduced) {
      document.querySelectorAll("[data-reveal]").forEach(function (el) {
        el.classList.add("is-in");
      });
      document.querySelectorAll("video[data-autoplay-inview]").forEach(function (v) {
        v.pause();
      });
    }
  });

  /* Header colour follows the section under the nav */
  var header = document.querySelector("[data-header]");
  var sections = document.querySelectorAll("[data-theme]");
  function applyTheme(theme) {
    var map = {
      paper: "#17233B",
      sky: "#17233B",
      plum: "#F3F3EC",
      "plum-photo": "#FFFFFF"
    };
    var dark = theme === "plum" || theme === "plum-photo";
    header.style.setProperty("--header-fg", map[theme] || "#17233B");
    /* Signature cyan stays on both states; a navy shadow only on dark photo/navy bands. */
    header.style.setProperty("--logo-script", "#00ABEB");
    header.style.setProperty("--logo-script-shadow", dark ? "rgb(0 31 73 / 0.55)" : "transparent");
  }
  if (header && sections.length && "IntersectionObserver" in window) {
    var themeObs = new IntersectionObserver(
      function (entries) {
        var visible = entries
          .filter(function (e) { return e.isIntersecting; })
          .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; })[0];
        if (visible) applyTheme(visible.target.getAttribute("data-theme"));
      },
      { rootMargin: "-8% 0px -70% 0px", threshold: [0, 0.15, 0.4, 0.7] }
    );
    sections.forEach(function (s) { themeObs.observe(s); });
  }

  /* Scroll progress */
  var bar = document.querySelector("[data-progress]");
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var p = max > 0 ? (h.scrollTop / max) * 100 : 0;
    if (bar) bar.style.setProperty("--progress", p + "%");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Reveals */
  if (!reduced && "IntersectionObserver" in window) {
    var revealObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -15% 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 4, 3) * 0.1 + 0.15 + "s";
      revealObs.observe(el);
    });
  } else {
    document.querySelectorAll("[data-reveal]").forEach(function (el) {
      el.classList.add("is-in");
    });
  }

  /* Gentle parallax on marked images, desktop only */
  var parallaxEls = document.querySelectorAll("[data-parallax]");
  var canParallax =
    !reduced &&
    window.matchMedia("(min-width: 992px) and (pointer: fine)").matches;
  if (canParallax && parallaxEls.length) {
    var updateParallax = function () {
      parallaxEls.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        var vh = window.innerHeight;
        if (rect.bottom < 0 || rect.top > vh) {
          el.style.willChange = "auto";
          return;
        }
        el.style.willChange = "transform";
        var progress = (rect.top + rect.height / 2 - vh / 2) / vh;
        var shift = Math.max(-8, Math.min(8, progress * 10));
        /* The home hero photo is driven by the scroll-scrub below instead. */
        if (el.closest(".hero")) return;
        el.style.transform = "translate3d(0, " + shift + "%, 0) scale(1.08)";
      });
    };
    window.addEventListener("scroll", updateParallax, { passive: true });
    updateParallax();
  }

  /* Mobile menu */
  var toggle = document.querySelector("[data-menu-toggle]");
  var panel = document.querySelector("#site-menu");
  var lastFocus = null;
  function menuLinks() {
    return panel ? Array.prototype.slice.call(panel.querySelectorAll("a, button")) : [];
  }
  function openMenu() {
    if (!panel || !toggle) return;
    lastFocus = document.activeElement;
    panel.classList.add("is-open");
    panel.removeAttribute("hidden");
    toggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
    toggle.textContent = "Close";
    var first = menuLinks()[0];
    if (first) first.focus();
  }
  function closeMenu() {
    if (!panel || !toggle) return;
    panel.classList.remove("is-open");
    panel.setAttribute("hidden", "");
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
    toggle.textContent = "Menu";
    if (lastFocus) lastFocus.focus();
  }
  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      if (toggle.getAttribute("aria-expanded") === "true") closeMenu();
      else openMenu();
    });
    panel.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
      }
      if (e.key === "Tab" && toggle.getAttribute("aria-expanded") === "true") {
        var items = menuLinks().concat([toggle]);
        var i = items.indexOf(document.activeElement);
        if (e.shiftKey && (i <= 0)) {
          e.preventDefault();
          items[items.length - 1].focus();
        } else if (!e.shiftKey && (i === items.length - 1 || i === -1)) {
          e.preventDefault();
          items[0].focus();
        }
      }
    });
  }

  /* In-view muted autoplay; pause under reduced motion */
  var videos = document.querySelectorAll("video[data-autoplay-inview]");
  if ("IntersectionObserver" in window && videos.length) {
    var vObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var v = entry.target;
          if (reduced) {
            v.pause();
            return;
          }
          if (entry.isIntersecting) {
            var play = v.play();
            if (play && play.catch) play.catch(function () {});
          } else {
            v.pause();
          }
        });
      },
      { threshold: 0.4 }
    );
    videos.forEach(function (v) { vObs.observe(v); });
  }

  /* Magnetic circle button, desktop only */
  if (!reduced && window.matchMedia("(min-width: 992px) and (pointer: fine)").matches) {
    document.querySelectorAll("[data-magnetic]").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var x = e.clientX - (r.left + r.width / 2);
        var y = e.clientY - (r.top + r.height / 2);
        btn.style.transform = "translate(" + x * 0.18 + "px, " + y * 0.18 + "px)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
      });
    });
  }

  /* Forms: accessible validation, consent required, no live endpoint yet.
     Native `required` still blocks submission if this script does not run. */
  var forms = document.querySelectorAll("[data-contact-form]");
  Array.prototype.forEach.call(forms, function (form) {
    form.noValidate = true;
    var status = form.querySelector("[data-form-status]");
    var controls = Array.prototype.filter.call(
      form.querySelectorAll("input, select, textarea"),
      function (c) { return c.type !== "hidden" && c.type !== "submit"; }
    );

    function labelText(c) {
      if (c.type === "checkbox") return "the consent box";
      var l = form.querySelector('label[for="' + c.id + '"]');
      return l ? l.textContent.replace(/\(optional\)/i, "").trim() : (c.name || "this field");
    }
    function errorEl(c) { return c.id ? document.getElementById(c.id + "-error") : null; }
    function messageFor(c) {
      var v = c.validity;
      if (v.valueMissing) {
        if (c.type === "checkbox") return "Please tick the box to agree to the Privacy Policy and Terms & Conditions before sending.";
        if (c.tagName === "SELECT") return "Please choose what you are interested in.";
        return "Please enter your " + labelText(c).toLowerCase() + ".";
      }
      if (v.typeMismatch && c.type === "email") return "Please enter an email address like name@example.com.";
      return c.validationMessage || "Please check this field.";
    }
    function wrapperOf(c) { return c.closest(".field") || c.closest(".consent"); }
    function showError(c) {
      var e = errorEl(c);
      c.setAttribute("aria-invalid", "true");
      if (e) { e.textContent = messageFor(c); e.hidden = false; }
      var w = wrapperOf(c);
      if (w) w.classList.add("has-error");
    }
    function clearError(c) {
      var e = errorEl(c);
      c.removeAttribute("aria-invalid");
      if (e) { e.textContent = ""; e.hidden = true; }
      var w = wrapperOf(c);
      if (w) w.classList.remove("has-error");
    }
    function check(c) {
      if (c.checkValidity()) { clearError(c); return true; }
      showError(c);
      return false;
    }

    controls.forEach(function (c) {
      var live = c.type === "checkbox" || c.tagName === "SELECT" ? "change" : "input";
      c.addEventListener(live, function () {
        if (c.getAttribute("aria-invalid") === "true" || c.type === "checkbox" || c.tagName === "SELECT") check(c);
      });
      c.addEventListener("blur", function () {
        if (c.value && c.type !== "checkbox") check(c);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var invalid = controls.filter(function (c) { return !check(c); });
      if (invalid.length) {
        if (status) {
          status.className = "form-status is-error";
          status.textContent = invalid.length === 1
            ? "Please fix 1 field before sending: " + labelText(invalid[0]) + "."
            : "Please fix " + invalid.length + " fields before sending.";
        }
        invalid[0].focus();
        return;
      }
      if (status) {
        status.className = "form-status is-ok";
        status.textContent =
          "This form is not connected yet. Please call 027 818 3669 or email espee.kaipo@harcourts.co.nz and Espee will take it from there.";
      }
    });
  });

  /* Listing photo galleries */
  (function initListingGalleries() {
    var galleries = document.querySelectorAll("[data-gallery]");
    if (!galleries.length) return;

    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    var lightbox = document.querySelector("[data-lightbox]");
    var lbSource = lightbox ? lightbox.querySelector("[data-lightbox-webp]") : null;
    var lbImg = lightbox ? lightbox.querySelector("[data-lightbox-image]") : null;
    var lbCaption = lightbox ? lightbox.querySelector("[data-lightbox-caption]") : null;
    var lbClose = lightbox ? lightbox.querySelector("[data-lightbox-close]") : null;
    var lbPrev = lightbox ? lightbox.querySelector("[data-lightbox-prev]") : null;
    var lbNext = lightbox ? lightbox.querySelector("[data-lightbox-next]") : null;
    var activeGallery = null;
    var activeIndex = 0;

    function photosOf(gallery) {
      return Array.prototype.map.call(gallery.querySelectorAll("[data-gallery-index]"), function (btn) {
        return {
          btn: btn,
          webp: btn.getAttribute("data-webp"),
          jpg: btn.getAttribute("data-jpg"),
          width: btn.getAttribute("data-width"),
          height: btn.getAttribute("data-height"),
          alt: btn.getAttribute("data-alt") || ""
        };
      });
    }

    function setStage(gallery, index, scrollThumb) {
      var photos = photosOf(gallery);
      if (!photos.length) return;
      index = (index + photos.length) % photos.length;
      var photo = photos[index];
      var img = gallery.querySelector(".listing-stage img");
      var source = gallery.querySelector(".listing-stage source");
      var openBtn = gallery.querySelector("[data-gallery-open]");
      if (source) source.srcset = photo.webp;
      img.src = photo.jpg;
      img.width = photo.width;
      img.height = photo.height;
      img.alt = photo.alt;
      if (openBtn) {
        openBtn.setAttribute(
          "aria-label",
          "View larger photo " + (index + 1) + " of " + photos.length + ": " + photo.alt
        );
      }
      photos.forEach(function (p, i) {
        if (i === index) p.btn.setAttribute("aria-current", "true");
        else p.btn.removeAttribute("aria-current");
      });
      gallery.setAttribute("data-active-index", String(index));
      if (scrollThumb) {
        photo.btn.scrollIntoView({
          block: "nearest",
          inline: "nearest",
          behavior: reduce.matches ? "auto" : "smooth"
        });
      }
      return index;
    }

    function showLightbox() {
      var photos = photosOf(activeGallery);
      var photo = photos[activeIndex];
      if (!photo || !lbImg) return;
      if (lbSource) lbSource.srcset = photo.webp;
      lbImg.src = photo.jpg;
      lbImg.width = photo.width;
      lbImg.height = photo.height;
      lbImg.alt = photo.alt;
      if (lbCaption) {
        lbCaption.textContent =
          photo.alt +
          " (" + (activeIndex + 1) + " of " + photos.length + "). Photos: listing images via realestate.co.nz / Harcourts.";
      }
      if (lbPrev) lbPrev.disabled = photos.length < 2;
      if (lbNext) lbNext.disabled = photos.length < 2;
    }

    function openLightbox(gallery, index) {
      if (!lightbox || typeof lightbox.showModal !== "function") return;
      activeGallery = gallery;
      activeIndex = index;
      showLightbox();
      lightbox.showModal();
      if (lbClose) lbClose.focus();
    }

    function stepLightbox(delta) {
      if (!activeGallery) return;
      activeIndex = setStage(activeGallery, activeIndex + delta, true);
      showLightbox();
    }

    galleries.forEach(function (gallery) {
      gallery.addEventListener("click", function (e) {
        var openBtn = e.target.closest("[data-gallery-open]");
        var thumb = e.target.closest("[data-gallery-index]");
        if (thumb && gallery.contains(thumb)) {
          var i = Number(thumb.getAttribute("data-gallery-index"));
          setStage(gallery, i, false);
          return;
        }
        if (openBtn && gallery.contains(openBtn)) {
          var current = Number(gallery.getAttribute("data-active-index") || "0");
          openLightbox(gallery, current);
        }
      });
      gallery.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        if (!gallery.contains(document.activeElement)) return;
        e.preventDefault();
        var current = Number(gallery.getAttribute("data-active-index") || "0");
        var next = setStage(gallery, current + (e.key === "ArrowRight" ? 1 : -1), true);
        var photos = photosOf(gallery);
        if (photos[next]) photos[next].btn.focus();
      });
    });

    if (lightbox) {
      if (lbClose) lbClose.addEventListener("click", function () { lightbox.close(); });
      if (lbPrev) lbPrev.addEventListener("click", function () { stepLightbox(-1); });
      if (lbNext) lbNext.addEventListener("click", function () { stepLightbox(1); });
      lightbox.addEventListener("keydown", function (e) {
        if (!lightbox.open) return;
        if (e.key === "ArrowLeft") { e.preventDefault(); stepLightbox(-1); }
        if (e.key === "ArrowRight") { e.preventDefault(); stepLightbox(1); }
      });
      lightbox.addEventListener("close", function () {
        if (!activeGallery) return;
        var openBtn = activeGallery.querySelector("[data-gallery-open]");
        if (openBtn) openBtn.focus();
      });
    }
  })();


  /* Home hero scroll-scrub: --hero-scroll runs 0 -> 1 as the page scrolls
     through the hero's height; --cue-hide runs 0 -> 1 over the first ~120px.
     CSS maps these onto transforms/opacity. Stays 0 with reduced motion. */
  var heroEl = document.querySelector(".hero");
  if (heroEl && document.querySelector("#start")) {
    var rootStyle = document.documentElement.style;
    var heroTicking = false;
    var setHeroVars = function () {
      heroTicking = false;
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      var h = heroEl.offsetHeight || window.innerHeight || 1;
      var p = reduced ? 0 : Math.max(0, Math.min(1, y / h));
      var c = reduced ? 0 : Math.max(0, Math.min(1, y / 120));
      rootStyle.setProperty("--hero-scroll", p.toFixed(4));
      rootStyle.setProperty("--cue-hide", c.toFixed(4));
    };
    var queueHeroVars = function () {
      if (heroTicking) return;
      heroTicking = true;
      window.requestAnimationFrame(setHeroVars);
    };
    window.addEventListener("scroll", queueHeroVars, { passive: true });
    window.addEventListener("resize", queueHeroVars, { passive: true });
    reduce.addEventListener("change", queueHeroVars);
    setHeroVars();
  }
})();
