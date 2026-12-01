(function () {
  "use strict";

  const cfg = window.COOPIXEL_CONFIG || {};

  // 1. Hydrate configurable brand/founder/contact text from config.js
  function getNested(obj, path) {
    return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  }

  document.querySelectorAll("[data-config]").forEach((el) => {
    const val = getNested(cfg, el.dataset.config);
    if (val) el.textContent = val;
  });

  document.querySelectorAll("[data-config-href]").forEach((el) => {
    const email = getNested(cfg, el.dataset.configHref);
    if (email) el.setAttribute("href", `mailto:${email}`);
  });

  document.querySelectorAll("[data-config-tel]").forEach((el) => {
    const tel = getNested(cfg, el.dataset.configTel);
    if (tel) el.setAttribute("href", tel);
  });

  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Dark / Light Theme Toggle (persisted in localStorage)
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("coopixel-theme");

  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("coopixel-theme", next);
    });
  }

  // 3. Mobile Navigation Drawer
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");

  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener("click", () => {
      const isOpen = !mobileNav.hasAttribute("hidden");
      if (isOpen) {
        mobileNav.setAttribute("hidden", "");
        mobileBtn.setAttribute("aria-expanded", "false");
      } else {
        mobileNav.removeAttribute("hidden");
        mobileBtn.setAttribute("aria-expanded", "true");
      }
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.setAttribute("hidden", "");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 4. Scroll-Spy Active Nav Highlight
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => ({ link, el: document.querySelector(link.getAttribute("href")) }))
    .filter((item) => item.el);

  function updateActiveNav() {
    const scrollPos = window.scrollY + 140;
    let current = null;
    for (const item of sections) {
      const top = item.el.offsetTop;
      const bottom = top + item.el.offsetHeight;
      if (scrollPos >= top && scrollPos < bottom) {
        current = item.link;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link === current);
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // 5. Interactive Live Demo Preview Modal
  const DEMO_PAGES = {
    dental: {
      title: "Hamilton Dental Studio — Demo Rebuild",
      url: "Demo preview — Hamilton Dental Studio",
      html: `
        <div class="demo-full-nav">
          <div class="mini-brand">
            <span class="mini-logo-circle">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c4-3 7-7.5 7-12a5 5 0 0 0-7-4.5A5 5 0 0 0 5 10c0 4.5 3 9 7 12z"></path></svg>
            </span>
            <strong>Hamilton Dental Studio</strong>
          </div>
          <span class="mini-cta-pill">Call Clinic</span>
        </div>
        <div class="demo-full-hero">
          <span class="mini-kicker">ACCEPTING NEW PATIENTS</span>
          <h4>Gentle dentistry you can trust.</h4>
          <p>Modern family, preventive, and emergency dental care in a calm neighborhood clinic — with direct insurance billing and clear booking options.</p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <span class="mini-btn-primary">Book Appointment</span>
            <span class="mini-btn-outline">Contact Clinic</span>
          </div>
        </div>
        <div class="demo-full-grid">
          <div class="demo-info-card">
            <strong>Emergency Care</strong>
            <span>Clear options for toothaches, chips, and urgent dental visits.</span>
          </div>
          <div class="demo-info-card">
            <strong>Direct Insurance Billing</strong>
            <span>Straightforward insurance submission information right upfront.</span>
          </div>
          <div class="demo-info-card">
            <strong>Family &amp; Preventive Care</strong>
            <span>Routine cleanings, checkups, and gentle care for all ages.</span>
          </div>
        </div>
      `,
    },
    restaurant: {
      title: "Dundurn Bistro & Café — Demo Rebuild",
      url: "Demo preview — Dundurn Bistro & Café",
      html: `
        <div class="demo-full-nav">
          <div class="mini-status">
            <span class="status-dot-green"></span>
            <strong>Dundurn Bistro &amp; Café</strong>
          </div>
          <div class="mini-btn-group">
            <span class="mini-cta-pill">Book a Table</span>
            <span class="mini-btn-outline">View Menu</span>
          </div>
        </div>
        <div class="restaurant-banner" style="height:220px;margin-bottom:18px;">
          <img src="assets/restaurant-hero.jpg" alt="Dundurn Bistro & Café demo" class="restaurant-photo" />
          <div class="restaurant-overlay">
            <h4 style="font-size:1.45rem;">Fresh kitchen &amp; cozy atmosphere</h4>
            <span>Dundurn Bistro &amp; Café • Seasonal dishes, café favourites, and walk-ins welcome.</span>
          </div>
        </div>
        <div class="demo-full-grid">
          <div class="demo-info-card">
            <strong>Mobile-Friendly Menu</strong>
            <span>Fast, readable food and drink menus — no awkward PDF downloads.</span>
          </div>
          <div class="demo-info-card">
            <strong>Simple Reservations</strong>
            <span>Clear table booking and contact buttons right at the top of the page.</span>
          </div>
          <div class="demo-info-card">
            <strong>Hours &amp; Directions</strong>
            <span>Easy-to-find opening hours and map link for local guests.</span>
          </div>
        </div>
      `,
    },
    optometry: {
      title: "Locke Street Eyecare — Demo Rebuild",
      url: "Demo preview — Locke Street Eyecare",
      html: `
        <div class="demo-full-nav">
          <div>
            <strong>Locke Street Eyecare</strong>
            <div class="opto-loc">Independent Family Optometry</div>
          </div>
          <span class="mini-cta-pill">Book Eye Exam</span>
        </div>
        <div class="demo-full-hero">
          <span class="mini-kicker">COMPREHENSIVE VISION CARE</span>
          <h4>Clear vision starts with a thorough eye exam.</h4>
          <p>Comprehensive eye exams, contact lens fittings, and optical frames — with clear direct billing information for major vision insurance plans.</p>
          <span class="mini-btn-primary">Schedule Your Eye Exam</span>
        </div>
        <div class="demo-full-grid">
          <div class="demo-info-card">
            <strong>Comprehensive Eye Exams</strong>
            <span>Thorough vision care for adults, kids, and seniors.</span>
          </div>
          <div class="demo-info-card">
            <strong>Contact Lens Fittings</strong>
            <span>Personalized fittings and follow-ups for everyday comfort.</span>
          </div>
          <div class="demo-info-card">
            <strong>Optical Frames</strong>
            <span>Curated frames fitted comfortably with in-clinic adjustments.</span>
          </div>
        </div>
      `,
    },
  };

  const modal = document.getElementById("preview-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalUrl = document.getElementById("modal-url");
  const modalBody = document.getElementById("modal-body");
  const browserFrame = document.getElementById("browser-frame");
  const modalClose = document.getElementById("modal-close");
  const vpBtns = Array.from(document.querySelectorAll(".vp-btn"));

  function openDemo(key) {
    const demo = DEMO_PAGES[key];
    if (!demo || !modal) return;
    modalTitle.textContent = demo.title;
    modalUrl.textContent = demo.url;
    modalBody.innerHTML = demo.html;
    browserFrame.classList.remove("is-mobile");
    vpBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.viewport === "desktop"));
    modal.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeDemo() {
    if (!modal) return;
    modal.setAttribute("hidden", "");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-demo]").forEach((trigger) => {
    trigger.addEventListener("click", () => openDemo(trigger.dataset.demo));
    trigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDemo(trigger.dataset.demo);
      }
    });
  });

  vpBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isMobile = btn.dataset.viewport === "mobile";
      browserFrame.classList.toggle("is-mobile", isMobile);
      vpBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeDemo);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeDemo();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hasAttribute("hidden")) {
      closeDemo();
    }
  });

  // 6. Homepage Review Form Validation & Submission
  const form = document.getElementById("homepage-review-form");
  const formSuccess = document.getElementById("form-success");
  const successSummary = document.getElementById("success-summary");
  const mailtoFallback = document.getElementById("mailto-fallback");
  const resetFormBtn = document.getElementById("reset-form-btn");

  function setFieldError(input, message) {
    const errEl = input.parentElement.querySelector(".field-error");
    input.classList.toggle("has-error", Boolean(message));
    if (errEl) errEl.textContent = message || "";
  }

  function validateForm() {
    const name = form.elements.name;
    const business = form.elements.business;
    const website = form.elements.website;
    const email = form.elements.email;
    let valid = true;

    if (!name.value.trim()) {
      setFieldError(name, "Please enter your name.");
      valid = false;
    } else {
      setFieldError(name, "");
    }

    if (!business.value.trim()) {
      setFieldError(business, "Please enter your business name.");
      valid = false;
    } else {
      setFieldError(business, "");
    }

    const siteVal = website.value.trim();
    if (!siteVal || !siteVal.includes(".")) {
      setFieldError(website, "Please enter a valid website address (e.g. yourbusiness.com).");
      valid = false;
    } else {
      setFieldError(website, "");
    }

    const emailVal = email.value.trim();
    if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      setFieldError(email, "Please enter a valid email address.");
      valid = false;
    } else {
      setFieldError(email, "");
    }

    return valid;
  }

  if (form) {
    form.querySelectorAll("input").forEach((input) => {
      input.addEventListener("input", () => setFieldError(input, ""));
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!validateForm()) return;

      const data = {
        name: form.elements.name.value.trim(),
        business: form.elements.business.value.trim(),
        website: form.elements.website.value.trim(),
        email: form.elements.email.value.trim(),
      };

      const submitBtn = document.getElementById("submit-btn");
      const contactEmail = (cfg.contact && cfg.contact.email) || "coopixel@outlook.com";
      const subject = encodeURIComponent(`Free Homepage Review Request — ${data.business}`);
      const body = encodeURIComponent(
        `Hi Cooper,\n\n` +
          `I'd like to request a free homepage review.\n\n` +
          `Name: ${data.name}\n` +
          `Business: ${data.business}\n` +
          `Website: ${data.website}\n` +
          `Email: ${data.email}\n`
      );
      const mailtoHref = `mailto:${contactEmail}?subject=${subject}&body=${body}`;

      if (cfg.formEndpoint) {
        try {
          submitBtn.disabled = true;
          const res = await fetch(cfg.formEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(data),
          });
          if (!res.ok) throw new Error("Request failed");
        } catch (_err) {
          // Graceful fallback to confirmation + direct email link
        } finally {
          submitBtn.disabled = false;
        }
      }

      successSummary.textContent = "Thank you! Cooper will review your homepage and get back to you.";
      mailtoFallback.setAttribute("href", mailtoHref);
      form.setAttribute("hidden", "");
      formSuccess.removeAttribute("hidden");
    });
  }

  if (resetFormBtn && form && formSuccess) {
    resetFormBtn.addEventListener("click", () => {
      form.reset();
      formSuccess.setAttribute("hidden", "");
      form.removeAttribute("hidden");
    });
  }
})();
