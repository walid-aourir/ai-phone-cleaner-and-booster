/* ==========================================================================
   AI Phone Cleaner & Booster — Interactive Site Behaviors
   ========================================================================== */

(function () {
  const root = document.documentElement;
  const THEME_KEY = "ai_cleaner_site_theme_v1";

  // 1. Theme Persistence & Toggle
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const toggleBtn = document.getElementById("themeToggleBtn");
    if (toggleBtn) {
      const isDark = theme === "dark";
      toggleBtn.setAttribute("aria-pressed", String(isDark));
      toggleBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      toggleBtn.innerHTML = isDark
        ? '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
        : '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
  } else {
    applyTheme("light");
  }

  const themeBtn = document.getElementById("themeToggleBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  // 2. Mobile Navigation Drawer
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("primaryNavLinks");
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener("click", function () {
      const open = navLinks.classList.toggle("is-open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Video Walkthrough Chapters & Play/Pause Control
  const video = document.getElementById("showcaseVideo");
  const playToggleBtn = document.getElementById("videoPlayToggle");
  const chapterBtns = document.querySelectorAll(".chapter-btn[data-seek]");

  if (video && playToggleBtn) {
    function syncPlayLabel() {
      playToggleBtn.textContent = video.paused ? "Play Walkthrough" : "Pause Walkthrough";
    }
    playToggleBtn.addEventListener("click", function () {
      if (video.paused) {
        video.play().catch(function () {});
      } else {
        video.pause();
      }
      syncPlayLabel();
    });
    video.addEventListener("play", syncPlayLabel);
    video.addEventListener("pause", syncPlayLabel);

    video.addEventListener("timeupdate", function () {
      const t = video.currentTime;
      chapterBtns.forEach(function (btn) {
        const start = parseFloat(btn.getAttribute("data-seek") || "0");
        const end = start + 3.0;
        btn.classList.toggle("is-active", t >= start && t < end);
      });
    });

    chapterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = parseFloat(btn.getAttribute("data-seek") || "0");
        video.currentTime = target;
        video.play().catch(function () {});
        chapterBtns.forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");
      });
    });
  }

  // 4. Interactive Feature Tour Tabs
  const tourTabs = document.querySelectorAll(".tour-tab[data-screen]");
  const tourImg = document.getElementById("tourPreviewImage");
  const tourCaption = document.getElementById("tourPreviewCaption");

  if (tourTabs.length && tourImg && tourCaption) {
    tourTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const src = tab.getAttribute("data-screen");
        const alt = tab.getAttribute("data-alt") || "";
        const cap = tab.getAttribute("data-caption") || "";

        tourTabs.forEach(function (t) {
          t.classList.remove("is-active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("is-active");
        tab.setAttribute("aria-selected", "true");

        if (src) {
          tourImg.src = src;
          tourImg.alt = alt;
        }
        tourCaption.textContent = cap;
      });
    });
  }

  // 5. FAQ Accordion
  const faqTriggers = document.querySelectorAll(".faq-trigger");
  faqTriggers.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const item = btn.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // 6. Contact Us Helpers (Copy Email & Support Request Composer)
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyEmailStatus = document.getElementById("copyEmailStatus");
  if (copyEmailBtn && copyEmailStatus) {
    copyEmailBtn.addEventListener("click", function () {
      const email = "walid.aourir1993@gmail.com";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          copyEmailStatus.textContent = "Copied walid.aourir1993@gmail.com to clipboard.";
        });
      } else {
        copyEmailStatus.textContent = "Email: " + email;
      }
    });
  }

  const supportForm = document.getElementById("supportComposerForm");
  const formStatus = document.getElementById("supportFormStatus");
  const copyRequestBtn = document.getElementById("copyRequestBtn");

  function buildSupportText() {
    const category = (document.getElementById("supportCategory") || {}).value || "General Support";
    const name = (document.getElementById("supportName") || {}).value || "iOS User";
    const email = (document.getElementById("supportEmail") || {}).value || "";
    const device = (document.getElementById("supportDevice") || {}).value || "Not specified";
    const message = (document.getElementById("supportMessage") || {}).value || "";

    const subject = "[AI Phone Cleaner & Booster] " + category;
    const body = [
      "App: AI Phone Cleaner and Booster (iOS)",
      "Category: " + category,
      "Name: " + name,
      "Reply Email: " + email,
      "Device / iOS Version: " + device,
      "",
      "Details:",
      message
    ].join("\n");

    return { subject: subject, body: body };
  }

  if (supportForm && formStatus) {
    supportForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const payload = buildSupportText();
      const mailto =
        "mailto:walid.aourir1993@gmail.com?subject=" +
        encodeURIComponent(payload.subject) +
        "&body=" +
        encodeURIComponent(payload.body);
      formStatus.textContent = "Opening your mail app with a pre-filled support request...";
      window.location.href = mailto;
    });
  }

  if (copyRequestBtn && formStatus) {
    copyRequestBtn.addEventListener("click", function () {
      const payload = buildSupportText();
      const text = "To: walid.aourir1993@gmail.com\nSubject: " + payload.subject + "\n\n" + payload.body;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          formStatus.textContent = "Formatted support request copied! Paste into your email client.";
        });
      } else {
        formStatus.textContent = "Please send your inquiry to walid.aourir1993@gmail.com.";
      }
    });
  }
})();
