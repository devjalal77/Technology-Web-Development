/*
Shieldra - AJAX form handler for forms with the class "php-email-form".
Validates the form, posts it to the form's "action" (assets/contact.php)
and shows the .loading / .sent-message / .error-message boxes.
*/
(function () {
  "use strict";

  document.querySelectorAll(".php-email-form").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var action = form.getAttribute("action");
      if (!action) {
        showError(form, "The form action property is not set!");
        return;
      }

      hide(form, ".error-message");
      hide(form, ".sent-message");

      // Browser validation (required fields, email format, privacy checkbox)
      form.classList.add("was-validated");
      if (!form.checkValidity()) {
        return;
      }

      var submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) { submitBtn.disabled = true; }
      show(form, ".loading");

      fetch(action, {
        method: "POST",
        body: new FormData(form),
        headers: { "X-Requested-With": "XMLHttpRequest" }
      })
        .then(function (response) {
          if (!response.ok) {
            return response.text().then(function (text) {
              throw new Error(text || response.status + " " + response.statusText);
            });
          }
          return response.text();
        })
        .then(function (data) {
          if (data.trim() !== "OK") {
            throw new Error(data || "Form submission failed and no error message was returned.");
          }
          form.reset();
          form.classList.remove("was-validated");
          show(form, ".sent-message");
        })
        .catch(function (error) {
          showError(form, error.message || error);
        })
        .then(function () {
          hide(form, ".loading");
          if (submitBtn) { submitBtn.disabled = false; }
        });
    });
  });

  function show(form, selector) {
    var el = form.querySelector(selector);
    if (el) { el.classList.add("d-block"); }
  }

  function hide(form, selector) {
    var el = form.querySelector(selector);
    if (el) { el.classList.remove("d-block"); }
  }

  function showError(form, message) {
    hide(form, ".loading");
    var el = form.querySelector(".error-message");
    if (el) {
      el.textContent = message; // textContent: never inject server text as HTML
      el.classList.add("d-block");
    }
  }
})();
