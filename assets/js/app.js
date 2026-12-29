/* ==========================================================================
   Chris Digitals - site behaviour
   --------------------------------------------------------------------------
   CONFIGURATION
   Set FORM_ENDPOINT to a real form/booking endpoint to enable direct
   submission (Formspree, Basin, Netlify Forms, a Google Apps Script Web App,
   or your own PHP handler). Leave it empty ("") and the form falls back to
   composing a pre-filled email in the visitor's mail client - which works
   with no backend at all, but requires the visitor to press Send.

   See SETUP-GUIDE.md for step-by-step instructions.
   ========================================================================== */

var SITE_CONFIG = window.CD_CONFIG || {
  FORM_ENDPOINT: "",
  FORM_ACCESS_KEY: "",
  OWNER_EMAIL: "christopherbakare014@gmail.com",
  CALENDLY_URL: "",
  CALENDLY_BRAND: ""
};

(function () {
  "use strict";

  /* ---------- Header scroll state ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var mobileNav = document.querySelector(".mobile-nav");

  function closeNav() {
    if (!toggle || !mobileNav) return;
    toggle.setAttribute("aria-expanded", "false");
    mobileNav.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      mobileNav.classList.toggle("is-open", !open);
      document.body.style.overflow = !open ? "hidden" : "";
    });

    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) closeNav();
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      revealEls.forEach(function (el, i) {
        el.style.transitionDelay = Math.min(i % 4, 3) * 70 + "ms";
        io.observe(el);
      });
    } else {
      revealEls.forEach(function (el) { el.classList.add("is-in"); });
    }
  }

  /* ---------- Card pointer glow ---------- */
  document.querySelectorAll(".card").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Calendly: popup + inline embed ---------- */
  var CALENDLY = SITE_CONFIG.CALENDLY_URL || "";
  var CALENDLY_FULL = CALENDLY
    ? CALENDLY + (CALENDLY.indexOf("?") > -1 ? "&" : "?") + (SITE_CONFIG.CALENDLY_BRAND || "")
    : "";

  // Load Calendly's official widget script once, only when needed.
  var calendlyLoading = false;
  function loadCalendly(cb) {
    if (window.Calendly) { cb(); return; }
    if (calendlyLoading) {
      document.addEventListener("calendly:ready", cb, { once: true });
      return;
    }
    calendlyLoading = true;
    document.addEventListener("calendly:ready", cb, { once: true });
    var s = document.createElement("script");
    s.src = "https://assets.calendly.com/assets/external/widget.js";
    s.async = true;
    s.onload = function () { document.dispatchEvent(new Event("calendly:ready")); };
    s.onerror = function () { document.dispatchEvent(new Event("calendly:ready")); };
    document.head.appendChild(s);
  }

  // Any element with [data-calendly] opens the booking popup.
  // Delegated, so links injected later (e.g. in the form success message) work too.
  document.addEventListener("click", function (e) {
    var trigger = e.target.closest ? e.target.closest("[data-calendly]") : null;
    if (!trigger) return;
    if (!CALENDLY_FULL) return; // no booking URL configured: let the link behave normally
    e.preventDefault();
    loadCalendly(function () {
      if (window.Calendly && window.Calendly.initPopupWidget) {
        window.Calendly.initPopupWidget({ url: CALENDLY_FULL });
      } else {
        window.open(CALENDLY_FULL, "_blank", "noopener");
      }
    });
  });

  // Inline embed in the contact sidebar.
  var bookingMount = document.querySelector("[data-booking-embed]");
  if (bookingMount && CALENDLY_FULL) {
    var inline = document.createElement("div");
    inline.className = "calendly-inline-widget";
    inline.setAttribute("data-url", CALENDLY_FULL);
    inline.style.minWidth = "280px";
    inline.style.height = "660px";
    bookingMount.innerHTML = "";
    bookingMount.appendChild(inline);
    loadCalendly(function () {
      if (window.Calendly && window.Calendly.initInlineWidget) {
        window.Calendly.initInlineWidget({ url: CALENDLY_FULL, parentElement: inline });
      }
    });
  }

  /* ---------- Projects carousel ---------- */
  document.querySelectorAll("[data-carousel]").forEach(function (root) {
    var track = root.querySelector("[data-carousel-track]");
    var prev = root.querySelector("[data-carousel-prev]");
    var next = root.querySelector("[data-carousel-next]");
    if (!track) return;

    function step() {
      var card = track.querySelector(".card:not([hidden])");
      if (!card) return track.clientWidth * 0.8;
      var gap = parseFloat(getComputedStyle(track).columnGap || "0") || 0;
      return card.getBoundingClientRect().width + gap;
    }

    function update() {
      var max = track.scrollWidth - track.clientWidth;
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= max - 2;
    }

    if (prev) {
      prev.addEventListener("click", function () {
        track.scrollBy({ left: -step(), behavior: "smooth" });
      });
    }
    if (next) {
      next.addEventListener("click", function () {
        track.scrollBy({ left: step(), behavior: "smooth" });
      });
    }

    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();

    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        track.scrollBy({ left: step(), behavior: "smooth" });
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        track.scrollBy({ left: -step(), behavior: "smooth" });
      } else if (e.key === "Home") {
        e.preventDefault();
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else if (e.key === "End") {
        e.preventDefault();
        track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
      }
    });
  });

  /* ---------- Projects category filter ---------- */
  document.querySelectorAll("[data-work-filters]").forEach(function (bar) {
    var section = bar.closest("section") || document;
    var track = section.querySelector("[data-carousel-track]");
    var empty = section.querySelector("[data-work-empty]");
    if (!track) return;
    var cards = Array.prototype.slice.call(track.querySelectorAll(".card"));
    var buttons = Array.prototype.slice.call(bar.querySelectorAll("[data-filter]"));

    function applyFilter(value) {
      var shown = 0;
      cards.forEach(function (card) {
        var match = value === "all" || card.getAttribute("data-category") === value;
        card.hidden = !match;
        if (match) {
          shown++;
          card.classList.add("is-in");
        }
      });
      if (empty) empty.hidden = shown > 0;
      track.scrollLeft = 0;
      track.dispatchEvent(new Event("scroll"));
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        applyFilter(btn.getAttribute("data-filter") || "all");
      });
    });
  });

  /* ---------- Reviews slider (v25) ---------- */
  document.querySelectorAll("[data-reviews]").forEach(function (root) {
    var track = root.querySelector("[data-reviews-track]");
    var prev = root.querySelector("[data-reviews-prev]");
    var next = root.querySelector("[data-reviews-next]");
    var dotsWrap = root.querySelector("[data-reviews-dots]");
    if (!track) return;

    var slides = Array.prototype.slice.call(track.querySelectorAll(".reviews__slide"));
    if (!slides.length) return;

    var dots = [];
    if (dotsWrap) {
      slides.forEach(function (slide, i) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.className = "reviews__dot";
        dot.setAttribute("aria-label", "Show review " + (i + 1) + " of " + slides.length);
        dot.addEventListener("click", function () {
          track.scrollTo({ left: slide.offsetLeft, behavior: "smooth" });
        });
        dotsWrap.appendChild(dot);
        dots.push(dot);
      });
    }

    function currentIndex() {
      var best = 0;
      var bestDist = Infinity;
      slides.forEach(function (slide, i) {
        var dist = Math.abs(slide.offsetLeft - track.scrollLeft);
        if (dist < bestDist) { bestDist = dist; best = i; }
      });
      return best;
    }

    function update() {
      var i = currentIndex();
      dots.forEach(function (dot, n) {
        dot.classList.toggle("is-active", n === i);
        dot.setAttribute("aria-current", n === i ? "true" : "false");
      });
      if (prev) prev.disabled = i <= 0;
      if (next) next.disabled = i >= slides.length - 1;
    }

    function goTo(i) {
      var target = slides[Math.max(0, Math.min(slides.length - 1, i))];
      if (target) track.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
    }

    if (prev) prev.addEventListener("click", function () { goTo(currentIndex() - 1); });
    if (next) next.addEventListener("click", function () { goTo(currentIndex() + 1); });

    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(currentIndex() + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); goTo(currentIndex() - 1); }
    });
    update();
  });

  /* ---------- Theme switch (light / dark) ----------
     Persists the visitor's choice in localStorage under "cd-theme". */
  var THEME_KEY = "cd-theme";
  var root = document.documentElement;
  var themeToggles = document.querySelectorAll("[data-theme-toggle]");

  function currentTheme() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function syncThemeUI() {
    var isLight = currentTheme() === "light";
    themeToggles.forEach(function (btn) {
      var label = isLight ? "Switch to dark mode" : "Switch to light mode";
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
      btn.setAttribute("aria-pressed", String(isLight));
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", isLight ? "#f7f7fb" : "#05060b");
  }

  function applyTheme(theme) {
    if (theme === "light") root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    syncThemeUI();
  }

  themeToggles.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyTheme(currentTheme() === "light" ? "dark" : "light");
    });
  });

  syncThemeUI();

  /* ---------- Enquiry form ---------- */
  var form = document.getElementById("enquiry-form");
  if (!form) return;

  var statusEl = document.getElementById("form-status");
  var submitBtn = form.querySelector('button[type="submit"]');
  var submitLabel = submitBtn ? submitBtn.innerHTML : "";

  var REQUIRED = ["fullName", "email", "service", "budget", "description", "consent"];

  /* A Web3Forms access key is a UUID. Anything empty, whitespace, or still
     the placeholder text from SETUP-GUIDE.md means "not configured yet". */
  function hasRealAccessKey() {
    var key = String(SITE_CONFIG.FORM_ACCESS_KEY || "").trim();
    if (!key) return false;
    if (/paste|your-key|here|xxxx/i.test(key)) return false;
    return key.length >= 20;
  }

  function setStatus(kind, html) {
    if (!statusEl) return;
    statusEl.className = "form-status is-visible form-status--" + kind;
    statusEl.innerHTML = html;
    statusEl.setAttribute("role", kind === "err" ? "alert" : "status");
  }

  function clearStatus() {
    if (!statusEl) return;
    statusEl.className = "form-status";
    statusEl.innerHTML = "";
  }

  function fieldWrap(input) {
    return input.closest(".field") || input.closest(".checkbox");
  }

  function showError(input, message) {
    input.setAttribute("aria-invalid", "true");
    var wrap = fieldWrap(input);
    if (!wrap) return;
    var err = wrap.querySelector(".field__error");
    if (err) {
      err.textContent = message;
      err.classList.add("is-visible");
    }
  }

  function clearError(input) {
    input.removeAttribute("aria-invalid");
    var wrap = fieldWrap(input);
    if (!wrap) return;
    var err = wrap.querySelector(".field__error");
    if (err) {
      err.textContent = "";
      err.classList.remove("is-visible");
    }
  }

  function validate() {
    var firstBad = null;
    var errors = 0;

    REQUIRED.forEach(function (name) {
      var input = form.elements[name];
      if (!input) return;
      var value = (input.type === "checkbox") ? input.checked : String(input.value || "").trim();

      if (!value) {
        errors++;
        showError(input, input.type === "checkbox"
          ? "Please confirm you agree to be contacted."
          : "This field is required.");
        if (!firstBad) firstBad = input;
        return;
      }

      if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        errors++;
        showError(input, "Please enter a valid email address.");
        if (!firstBad) firstBad = input;
        return;
      }

      if (name === "description" && value.length < 20) {
        errors++;
        showError(input, "Please add a little more detail (at least 20 characters).");
        if (!firstBad) firstBad = input;
        return;
      }

      clearError(input);
    });

    // Optional phone: validate only if filled
    var phone = form.elements["phone"];
    if (phone && String(phone.value || "").trim()) {
      if (!/^[+()\d\s.-]{7,20}$/.test(phone.value.trim())) {
        errors++;
        showError(phone, "Please enter a valid phone number, or leave it blank.");
        if (!firstBad) firstBad = phone;
      } else {
        clearError(phone);
      }
    }

    if (firstBad) {
      firstBad.focus({ preventScroll: false });
      firstBad.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    return errors === 0;
  }

  // Live clearing of errors
  form.querySelectorAll("input, select, textarea").forEach(function (input) {
    input.addEventListener("input", function () {
      if (input.getAttribute("aria-invalid") === "true") clearError(input);
    });
    input.addEventListener("change", function () {
      if (input.getAttribute("aria-invalid") === "true") clearError(input);
    });
  });

  function collect() {
    var d = new FormData(form);
    var out = {};
    d.forEach(function (v, k) { out[k] = typeof v === "string" ? v.trim() : v; });
    out.consent = form.elements["consent"].checked ? "Yes" : "No";
    out.submittedAt = new Date().toISOString();
    out.page = window.location.href;
    return out;
  }

  function prettyDate(iso) {
    if (!iso) return "Not specified";
    var parts = iso.split("-");
    if (parts.length !== 3) return iso;
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  }

  function buildEmailBody(data) {
    return [
      "New discovery call request, chrisdigitals.com",
      "",
      "Name: " + (data.fullName || ""),
      "Email: " + (data.email || ""),
      "Phone: " + (data.phone || "Not provided"),
      "Company: " + (data.company || "Not provided"),
      "Service required: " + (data.service || ""),
      "Project budget: " + (data.budget || ""),
      "Preferred meeting date: " + prettyDate(data.meetingDate),
      "Preferred meeting time: " + (data.meetingTime || "Not specified"),
      "",
      "Project description:",
      (data.description || ""),
      "",
      "Consent to be contacted: " + data.consent,
      "Submitted: " + data.submittedAt,
      "Page: " + data.page
    ].join("\n");
  }

  /* ---- Spam + duplicate protection ---------------------------------- */

  // Time trap: a real person cannot fill this form in under 3 seconds.
  var formRenderedAt = Date.now();
  var MIN_FILL_MS = 3000;

  // Duplicate guard: remember the last payload sent from this browser.
  var DUP_KEY = "cd_enquiry_last";
  var DUP_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

  function payloadFingerprint(data) {
    return [data.email, data.fullName, data.service, data.description]
      .join("|").toLowerCase().replace(/\s+/g, " ").trim();
  }

  function isDuplicate(data) {
    try {
      var raw = window.localStorage.getItem(DUP_KEY);
      if (!raw) return false;
      var prev = JSON.parse(raw);
      if (!prev || !prev.fp || !prev.at) return false;
      if (Date.now() - prev.at > DUP_WINDOW_MS) return false;
      return prev.fp === payloadFingerprint(data);
    } catch (err) {
      return false; // storage blocked (private mode): never block a real enquiry
    }
  }

  function rememberSubmission(data) {
    try {
      window.localStorage.setItem(DUP_KEY, JSON.stringify({
        fp: payloadFingerprint(data),
        at: Date.now()
      }));
    } catch (err) { /* ignore */ }
  }

  function clearSubmissionMemory() {
    try { window.localStorage.removeItem(DUP_KEY); } catch (err) { /* ignore */ }
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    clearStatus();

    if (!validate()) {
      setStatus("err", "Please check the highlighted fields and try again.");
      return;
    }

    // Honeypot: a hidden field only a bot would fill in.
    var honey = form.elements["company_website"];
    if (honey && String(honey.value || "").trim()) {
      setStatus("ok", "<strong>Thank you, your request has been received.</strong>");
      return;
    }

    // Time trap.
    if (Date.now() - formRenderedAt < MIN_FILL_MS) {
      setStatus("err", "That was a little too quick, please take a moment and submit again.");
      return;
    }

    var data = collect();

    // Duplicate guard.
    if (isDuplicate(data)) {
      setStatus(
        "info",
        "<strong>This enquiry has already been sent.</strong><br>" +
        "We received your details a few minutes ago and Christopher will reply to " +
        "<strong>" + data.email + "</strong> within one business day. " +
        "If you need to add something, email <a href=\"mailto:" + SITE_CONFIG.OWNER_EMAIL +
        "\" style=\"color:inherit;text-decoration:underline\">" + SITE_CONFIG.OWNER_EMAIL + "</a>."
      );
      return;
    }

    // Not configured yet: say so honestly instead of faking a send.
    // A key that is empty, whitespace, or still the guide's placeholder text
    // counts as "not configured" - otherwise the form would POST a bogus key
    // and show a confusing provider error instead of this clear notice.
    if (!SITE_CONFIG.FORM_ENDPOINT || !hasRealAccessKey()) {
      setStatus(
        "err",
        "<strong>The form is not connected yet.</strong><br>" +
        "Please email <a href=\"mailto:" + SITE_CONFIG.OWNER_EMAIL +
        "\" style=\"color:inherit;text-decoration:underline\">" + SITE_CONFIG.OWNER_EMAIL +
        "</a> directly and Christopher will reply within one business day."
      );
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = "Sending…";
    }

    // Web3Forms expects a flat JSON body with the access key included.
    var payload = {
      access_key: SITE_CONFIG.FORM_ACCESS_KEY,
      subject: "New project enquiry, " + (data.fullName || "Website visitor"),
      from_name: "Chris Digitals website",
      replyto: data.email,
      fullName: data.fullName,
      email: data.email,
      phone: data.phone || "Not provided",
      company: data.company || "Not provided",
      service: data.service,
      budget: data.budget,
      meetingDate: prettyDate(data.meetingDate),
      meetingTime: data.meetingTime,
      description: data.description,
      consent: data.consent,
      submittedAt: data.submittedAt,
      page: data.page
    };

    fetch(SITE_CONFIG.FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (body) {
          // Web3Forms answers {"success": true, ...} on delivery. Anything
          // else - a non-2xx status, success:false, or a body we could not
          // parse - is treated as a failure so we never claim a send that
          // did not happen.
          if (!res.ok || body.success !== true) {
            throw new Error(body.message || ("Request failed with status " + res.status));
          }
          return body;
        });
      })
      .then(function () {
        rememberSubmission(data);
        form.reset();
        formRenderedAt = Date.now();
        setStatus(
          "ok",
          "<strong>Thank you, your enquiry has been sent.</strong><br>" +
          "Christopher will reply to <strong>" + data.email + "</strong> within one business day. " +
          "If you'd like to pick a time right now, " +
          "<a href=\"#\" data-calendly style=\"color:inherit;text-decoration:underline\">book a discovery call</a>."
        );
        if (statusEl) statusEl.scrollIntoView({ behavior: "smooth", block: "center" });
      })
      .catch(function (err) {
        setStatus(
          "err",
          "<strong>Something went wrong sending the form.</strong><br>" +
          (err && err.message ? "(" + err.message + ") " : "") +
          "Please try again in a moment, or email <a href=\"mailto:" + SITE_CONFIG.OWNER_EMAIL +
          "\" style=\"color:inherit;text-decoration:underline\">" + SITE_CONFIG.OWNER_EMAIL + "</a> directly."
        );
      })
      .finally(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = submitLabel;
        }
      });
  });


  /* ---------- Minimum date = today ---------- */
  var dateInput = form.elements["meetingDate"];
  if (dateInput) {
    var today = new Date();
    var iso = today.getFullYear() + "-" +
      String(today.getMonth() + 1).padStart(2, "0") + "-" +
      String(today.getDate()).padStart(2, "0");
    dateInput.min = iso;
  }
})();
