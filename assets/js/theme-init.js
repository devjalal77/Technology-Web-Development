/*
Template Name : Shieldra - Cyber Security & IT Solutions HTML Template
File          : theme-init.js
Purpose       : Applies the saved color mode (light/dark) and direction (ltr/rtl)
                BEFORE the page is painted, to prevent a flash of the wrong theme.
Load it in <head>, right after the stylesheets.

Priority: URL parameter (?theme=dark&dir=rtl)  >  saved choice  >  <html> attributes
To make RTL or dark the default for your site, simply set them on the <html> tag:
  <html lang="ar" dir="rtl" data-bs-theme="dark">
*/
(function () {
  "use strict";
  var root = document.documentElement;
  var theme = null, dir = null;

  try {
    theme = localStorage.getItem("sd-theme");
    dir = localStorage.getItem("sd-dir");
  } catch (e) { /* storage blocked: fall back to <html> attributes */ }

  if (window.URLSearchParams) {
    var params = new URLSearchParams(window.location.search);
    var pTheme = params.get("theme"), pDir = params.get("dir");
    if (pTheme === "light" || pTheme === "dark") { theme = pTheme; try { localStorage.setItem("sd-theme", pTheme); } catch (e) {} }
    if (pDir === "ltr" || pDir === "rtl") { dir = pDir; try { localStorage.setItem("sd-dir", pDir); } catch (e) {} }
  }

  if (theme === "light" || theme === "dark") root.setAttribute("data-bs-theme", theme);
  if (dir === "ltr" || dir === "rtl") root.setAttribute("dir", dir);

  // Load the matching Bootstrap build (bootstrap.min.css or bootstrap.rtl.min.css)
  var link = document.getElementById("bootstrap-css");
  if (link) {
    var file = root.getAttribute("dir") === "rtl" ? "bootstrap.rtl.min.css" : "bootstrap.min.css";
    var href = link.getAttribute("href");
    var next = href.replace(/bootstrap(\.rtl)?\.min\.css/, file);
    if (next !== href) link.setAttribute("href", next);
  }
})();
