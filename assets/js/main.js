/*
Template Name : Shieldra - Cyber Security & IT Solutions HTML Template
Author: Themiverse
Support: techsupport@themiverse.com
Description: Shieldra - Cyber Security & IT Solutions HTML Template
Version: 1.0
-----------------------------------------------------------------
  01. Preloader
  02. Sticky Header
  03. Active Menu Link
  04. Search Overlay
  05. Back To Top
  06. Scroll Reveal Animation
  07. Counter Up
  08. Progress Bars
  09. Typing Effect
  10. Project / Case Study Filter
  11. Pricing Monthly / Yearly Toggle
  12. Form Validation (contact, newsletter, auth)
  13. Password Toggle & Strength, Confirm Match, OTP Inputs, Resend Timer
  14. Countdown (Coming Soon)
  15. Current Year
  16. Dark / Light Mode, RTL / LTR & Style Switcher
-----------------------------------------------------------------*/
(function () {
  "use strict";

  var qs = function (s, ctx) { return (ctx || document).querySelector(s); };
  var qsa = function (s, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(s)); };

  /* 01. Preloader */
  window.addEventListener("load", function () {
    var pre = qs(".preloader");
    if (pre) { pre.classList.add("loaded"); setTimeout(function () { pre.remove(); }, 600); }
  });

  /* 02. Sticky Header + 05. Back To Top */
  var header = qs(".header-area");
  var backTop = qs(".back-to-top");
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle("sticky", y > 60);
    if (backTop) backTop.classList.toggle("show", y > 400);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (backTop) backTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* 03. Active Menu Link (based on current file name) */
  var page = location.pathname.split("https://html.themiverse.com/").pop() || "index.html";
  qsa(".header-area .nav-link, .header-area .dropdown-item").forEach(function (link) {
    var href = link.getAttribute("href");
    if (href === page) {
      link.classList.add("active");
      var parent = link.closest(".dropdown");
      if (parent) { var t = qs(".nav-link", parent); if (t) t.classList.add("active"); }
    }
  });

  /* 04. Search Overlay */
  var overlay = qs(".search-overlay");
  qsa(".search-toggle").forEach(function (b) {
    b.addEventListener("click", function () {
      if (!overlay) return;
      overlay.classList.add("active");
      setTimeout(function () { var i = qs("input", overlay); if (i) i.focus(); }, 200);
    });
  });
  if (overlay) {
    var closeBtn = qs(".search-close", overlay);
    if (closeBtn) closeBtn.addEventListener("click", function () { overlay.classList.remove("active"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") overlay.classList.remove("active"); });
  }

  /* 06. Scroll Reveal + 07. Counter + 08. Progress (IntersectionObserver) */
  function animateCounter(el) {
    var target = parseFloat(el.getAttribute("data-count")) || 0;
    var decimals = (el.getAttribute("data-count").split(".")[1] || "").length;
    var duration = 1800, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        if (el.classList.contains("reveal")) el.classList.add("active");
        if (el.hasAttribute("data-count")) animateCounter(el);
        if (el.classList.contains("progress-bar")) el.style.width = el.getAttribute("data-width");
        io.unobserve(el);
      });
    }, { threshold: 0.15 });
    qsa(".reveal, [data-count], .progress-bar[data-width]").forEach(function (el) { io.observe(el); });
  } else {
    qsa(".reveal").forEach(function (el) { el.classList.add("active"); });
    qsa("[data-count]").forEach(function (el) { el.textContent = el.getAttribute("data-count"); });
    qsa(".progress-bar[data-width]").forEach(function (el) { el.style.width = el.getAttribute("data-width"); });
  }

  /* 09. Typing Effect: <span class="typed-text" data-words="A,B,C"></span> */
  qsa(".typed-text").forEach(function (el) {
    var words = (el.getAttribute("data-words") || "").split(",");
    if (!words.length) return;
    var wi = 0, ci = 0, deleting = false;
    (function tick() {
      var word = words[wi];
      el.textContent = word.substring(0, ci);
      if (!deleting && ci < word.length) { ci++; setTimeout(tick, 90); }
      else if (!deleting) { deleting = true; setTimeout(tick, 1600); }
      else if (ci > 0) { ci--; setTimeout(tick, 45); }
      else { deleting = false; wi = (wi + 1) % words.length; setTimeout(tick, 300); }
    })();
  });

  /* 10. Project Filter */
  qsa(".filter-buttons").forEach(function (group) {
    var grid = qs(group.getAttribute("data-target") || ".project-grid");
    qsa("button", group).forEach(function (btn) {
      btn.addEventListener("click", function () {
        qsa("button", group).forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        var f = btn.getAttribute("data-filter");
        qsa(".project-item", grid).forEach(function (item) {
          var show = f === "all" || item.getAttribute("data-category") === f;
          item.classList.toggle("hide", !show);
        });
      });
    });
  });

  /* 11. Pricing Toggle */
  var priceSwitch = qs("#pricingSwitch");
  if (priceSwitch) {
    priceSwitch.addEventListener("change", function () {
      var yearly = priceSwitch.checked;
      qsa("[data-monthly]").forEach(function (el) {
        el.textContent = yearly ? el.getAttribute("data-yearly") : el.getAttribute("data-monthly");
      });
      qsa(".price-period").forEach(function (el) { el.textContent = yearly ? "/year" : "/month"; });
    });
  }

  /* 12. Form Validation (Bootstrap styles + demo success message)
     NOTE: Forms are front-end only. Connect the "action" attribute to your
     backend (PHP, Node, Formspree, etc.) to actually send data. */
  qsa("form.needs-validation:not(.php-email-form)").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      var next = form.nextElementSibling;
      var feedback = qs(".form-feedback", form) || (next && next.classList.contains("form-feedback") ? next : null);
      if (!form.checkValidity()) {
        e.preventDefault(); e.stopPropagation();
        if (feedback) { feedback.className = "form-feedback error"; feedback.textContent = "Please fill in all required fields correctly."; }
      } else if (!form.getAttribute("action")) {
        e.preventDefault();
        if (feedback) { feedback.className = "form-feedback success"; feedback.textContent = form.getAttribute("data-success") || "Thank you! Your message has been sent."; }
        form.reset();
        form.classList.remove("was-validated");
        qsa(".pass-strength span", form).forEach(function (s) { s.style.width = "0"; });
        return;
      }
      form.classList.add("was-validated");
    });
  });

  /* 13. Password Toggle & Strength */
  qsa(".toggle-pass").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var input = qs("input", btn.closest(".password-wrap"));
      var icon = qs("i", btn);
      var isPass = input.type === "password";
      input.type = isPass ? "text" : "password";
      icon.classList.toggle("ci-eye", !isPass);
      icon.classList.toggle("ci-eye-off", isPass);
      btn.setAttribute("aria-label", isPass ? "Hide password" : "Show password");
    });
  });
  qsa("input[data-strength]").forEach(function (input) {
    var bar = qs(input.getAttribute("data-strength"));
    input.addEventListener("input", function () {
      var v = input.value, s = 0;
      if (v.length >= 8) s++;
      if (/[A-Z]/.test(v)) s++;
      if (/[0-9]/.test(v)) s++;
      if (/[^A-Za-z0-9]/.test(v)) s++;
      var colors = ["#ff5c7c", "#ff9f1c", "#febc2e", "#22e39a"];
      bar.style.width = (s * 25) + "%";
      bar.style.background = colors[Math.max(s - 1, 0)];
    });
  });

  /* 13b. Confirm password: <input data-match="#otherInput"> must equal the other field */
  qsa("input[data-match]").forEach(function (confirm) {
    var original = qs(confirm.getAttribute("data-match"));
    var form = confirm.closest("form");
    var msg = form ? qs(".match-msg", form) : null;
    function check() {
      var mismatch = confirm.value && original.value !== confirm.value;
      confirm.setCustomValidity(mismatch ? "Passwords do not match" : "");
      if (msg) msg.textContent = mismatch ? "Passwords do not match." : "";
    }
    confirm.addEventListener("input", check);
    original.addEventListener("input", check);
  });

  /* 13c. One-time code inputs: auto-advance, backspace, arrow keys and paste */
  qsa("[data-otp]").forEach(function (group) {
    var inputs = qsa(".otp-input", group);
    function fill(start, digits) {
      digits.split("").forEach(function (d, k) {
        var el = inputs[start + k];
        if (el) { el.value = d; el.classList.add("filled"); }
      });
      var next = inputs[Math.min(start + digits.length, inputs.length - 1)];
      if (next) next.focus();
    }
    inputs.forEach(function (input, i) {
      input.addEventListener("input", function () {
        var digits = input.value.replace(/\D/g, "");
        input.value = "";
        input.classList.remove("filled");
        if (digits) fill(i, digits.slice(0, inputs.length - i));
      });
      input.addEventListener("keydown", function (e) {
        if (e.key === "Backspace" && !input.value && inputs[i - 1]) {
          inputs[i - 1].value = ""; inputs[i - 1].classList.remove("filled"); inputs[i - 1].focus(); e.preventDefault();
        } else if (e.key === "ArrowLeft" && inputs[i - 1]) { inputs[i - 1].focus(); e.preventDefault(); }
        else if (e.key === "ArrowRight" && inputs[i + 1]) { inputs[i + 1].focus(); e.preventDefault(); }
      });
      input.addEventListener("paste", function (e) {
        var text = (e.clipboardData || window.clipboardData).getData("text").replace(/\D/g, "");
        if (!text) return;
        e.preventDefault();
        fill(i, text.slice(0, inputs.length - i));
      });
      input.addEventListener("focus", function () { input.select(); });
    });
    var form = group.closest("form");
    if (form) form.addEventListener("reset", function () { inputs.forEach(function (el) { el.classList.remove("filled"); }); });
  });

  /* 13d. Resend code countdown: <button data-resend="30"> */
  qsa("[data-resend]").forEach(function (btn) {
    var label = btn.textContent;
    btn.addEventListener("click", function () {
      var left = parseInt(btn.getAttribute("data-resend"), 10) || 30;
      btn.disabled = true;
      (function tick() {
        btn.textContent = "Resend in " + left + "s";
        if (left-- > 0) { setTimeout(tick, 1000); } else { btn.disabled = false; btn.textContent = label; }
      })();
    });
  });

  /* 14. Countdown: <div class="countdown" data-date="2026-12-31T00:00:00"> */
  qsa(".countdown[data-date]").forEach(function (cd) {
    var raw = cd.getAttribute("data-date");
    var target = raw ? new Date(raw).getTime() : NaN;
    if (isNaN(target) || target < Date.now()) target = Date.now() + 45 * 864e5; // fallback: 45 days from now
    var pad = function (n) { return n < 10 ? "0" + n : String(n); };
    (function update() {
      var diff = Math.max(target - Date.now(), 0);
      var map = { days: Math.floor(diff / 864e5), hours: Math.floor(diff / 36e5) % 24, minutes: Math.floor(diff / 6e4) % 60, seconds: Math.floor(diff / 1e3) % 60 };
      Object.keys(map).forEach(function (k) { var el = qs("[data-" + k + "]", cd); if (el) el.textContent = pad(map[k]); });
      if (diff > 0) setTimeout(update, 1000);
    })();
  });

  /* 15. Current Year */
  qsa(".current-year").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* 16. Dark / Light Mode & LTR / RTL Switching
     Saved in localStorage ("sd-theme", "sd-dir") and applied early by theme-init.js */
  var root = document.documentElement;
  function save(key, val) { try { localStorage.setItem(key, val); } catch (e) {} }

  function setTheme(theme, persist) {
    root.setAttribute("data-bs-theme", theme);
    if (persist) save("sd-theme", theme);
    qsa(".theme-toggle").forEach(function (btn) {
      var icon = qs("i", btn);
      if (icon) icon.className = "ci " + (theme === "dark" ? "ci-sun" : "ci-moon");
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    });
    qsa("[data-set-theme]").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-set-theme") === theme); });
  }

  function setDir(dir, persist) {
    root.setAttribute("dir", dir);
    if (persist) save("sd-dir", dir);
    var link = document.getElementById("bootstrap-css");
    if (link) {
      var href = link.getAttribute("href");
      var next = href.replace(/bootstrap(\.rtl)?\.min\.css/, dir === "rtl" ? "bootstrap.rtl.min.css" : "bootstrap.min.css");
      if (next !== href) link.setAttribute("href", next);
    }
    qsa("[data-set-dir]").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-set-dir") === dir); });
  }

  setTheme(root.getAttribute("data-bs-theme") || "light", false);
  setDir(root.getAttribute("dir") || "ltr", false);

  qsa(".theme-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setTheme(root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark", true);
    });
  });
  qsa("[data-set-theme]").forEach(function (b) {
    b.addEventListener("click", function () { setTheme(b.getAttribute("data-set-theme"), true); });
  });
  qsa("[data-set-dir]").forEach(function (b) {
    b.addEventListener("click", function () { setDir(b.getAttribute("data-set-dir"), true); });
  });

  var switcher = qs(".style-switcher");
  if (switcher) {
    var sToggle = qs(".switcher-toggle", switcher);
    sToggle.addEventListener("click", function () {
      var open = switcher.classList.toggle("open");
      sToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!switcher.contains(e.target)) { switcher.classList.remove("open"); sToggle.setAttribute("aria-expanded", "false"); }
    });
  }
})();
