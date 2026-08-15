(function () {
  "use strict";

  /**
   * Set this to a Formspree (or similar) form endpoint URL once configured,
   * e.g. "https://formspree.io/f/xxxxxxxx". See README "Contact form" section.
   * Until this is set, the form falls back to opening the visitor's email
   * client via a mailto: link so it is never fully broken.
   */
  var FORM_ENDPOINT = "";

  var FALLBACK_EMAIL = "info@sriconstructions.example";

  var form = document.getElementById("contact-form");
  if (!form) return;

  var messageEl = document.getElementById("contact-form-message");
  var submitBtn = form.querySelector('button[type="submit"]');

  function showMessage(type, text) {
    if (!messageEl) return;
    messageEl.textContent = text;
    messageEl.className = "form-message is-visible form-message--" + type;
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function validate(data) {
    if (!data.name.trim()) return "Please enter your name.";
    if (!data.email.trim() || !isValidEmail(data.email)) return "Please enter a valid email address.";
    if (!data.message.trim()) return "Please enter a message describing your requirement.";
    return null;
  }

  function buildMailto(data) {
    var subject = "Website enquiry" + (data.service ? " - " + data.service : "");
    var bodyLines = [
      "Name: " + data.name,
      "Email: " + data.email,
      data.phone ? "Phone: " + data.phone : null,
      data.service ? "Service: " + data.service : null,
      "",
      data.message
    ].filter(function (line) { return line !== null; });

    return (
      "mailto:" + FALLBACK_EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(bodyLines.join("\n"))
    );
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var honeypot = form.querySelector('input[name="_gotcha"]');
    if (honeypot && honeypot.value) {
      showMessage("success", "Thank you. Your message has been sent.");
      form.reset();
      return;
    }

    var data = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      service: form.service.value,
      message: form.message.value
    };

    var error = validate(data);
    if (error) {
      showMessage("error", error);
      return;
    }

    if (!FORM_ENDPOINT) {
      window.location.href = buildMailto(data);
      showMessage(
        "success",
        "Opening your email client to send this message. If nothing opens, please email us directly at " + FALLBACK_EMAIL + "."
      );
      return;
    }

    if (submitBtn) submitBtn.disabled = true;

    fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data)
    })
      .then(function (res) {
        if (!res.ok) throw new Error("Submit failed");
        showMessage("success", "Thank you. Your message has been sent — we'll get back to you shortly.");
        form.reset();
      })
      .catch(function () {
        showMessage(
          "error",
          "Sorry, something went wrong sending your message. Please try again or email us directly at " + FALLBACK_EMAIL + "."
        );
      })
      .finally(function () {
        if (submitBtn) submitBtn.disabled = false;
      });
  });
})();
