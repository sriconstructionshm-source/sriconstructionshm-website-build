(function () {
  "use strict";

  var slider = document.getElementById("testimonial-slider");
  if (!slider) return;

  var slides = Array.prototype.slice.call(slider.querySelectorAll(".testimonial-slide"));
  var dotsContainer = slider.querySelector(".slider-dots");
  var prevBtn = slider.querySelector(".slider-prev");
  var nextBtn = slider.querySelector(".slider-next");

  if (slides.length <= 1) {
    if (prevBtn) prevBtn.style.display = "none";
    if (nextBtn) nextBtn.style.display = "none";
    return;
  }

  var current = slides.findIndex(function (s) { return s.classList.contains("is-active"); });
  if (current < 0) current = 0;

  var dots = slides.map(function (_, index) {
    var dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", "Show testimonial " + (index + 1));
    if (index === current) dot.classList.add("is-active");
    dot.addEventListener("click", function () {
      goTo(index);
    });
    if (dotsContainer) dotsContainer.appendChild(dot);
    return dot;
  });

  function goTo(index) {
    slides[current].classList.remove("is-active");
    dots[current].classList.remove("is-active");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("is-active");
    dots[current].classList.add("is-active");
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      goTo(current - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      goTo(current + 1);
    });
  }

  var autoAdvance = window.setInterval(function () {
    goTo(current + 1);
  }, 7000);

  slider.addEventListener("mouseenter", function () {
    window.clearInterval(autoAdvance);
  });
})();
