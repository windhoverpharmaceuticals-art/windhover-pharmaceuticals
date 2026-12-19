const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const recipient = "windhoverpharmaceuticals@gmail.com";
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const subject = encodeURIComponent("Website enquiry from " + name);
    const body = encodeURIComponent(
      "Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message
    );

    const status = document.getElementById("formStatus");
    if (status) status.textContent = "Opening your email application…";
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  });
}

// Homepage image slider
const sliderTrack = document.querySelector(".slider-track");
if (sliderTrack) {
  const slides = Array.from(sliderTrack.querySelectorAll(".slide"));
  const dots = Array.from(document.querySelectorAll(".slider-dots button"));
  const prev = document.querySelector(".slide-prev");
  const next = document.querySelector(".slide-next");
  let current = 0;
  const visibleCount = () => window.matchMedia("(max-width: 760px)").matches ? 1 : (window.matchMedia("(max-width: 1000px)").matches ? 2 : 3);
  const maxIndex = () => Math.max(0, slides.length - visibleCount());
  const update = () => {
    current = Math.min(current, maxIndex());
    const gap = 18;
    const width = slides[0].getBoundingClientRect().width + gap;
    sliderTrack.style.transform = `translateX(${-current * width}px)`;
    dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
  };
  prev?.addEventListener("click", () => { current = current <= 0 ? maxIndex() : current - 1; update(); });
  next?.addEventListener("click", () => { current = current >= maxIndex() ? 0 : current + 1; update(); });
  dots.forEach((dot, i) => dot.addEventListener("click", () => { current = Math.min(i, maxIndex()); update(); }));
  window.addEventListener("resize", update);
  update();
  let autoSlide = window.setInterval(() => { current = current >= maxIndex() ? 0 : current + 1; update(); }, 6000);
  sliderTrack.addEventListener("mouseenter", () => window.clearInterval(autoSlide));
}


// Close open dropdowns when a user clicks elsewhere or follows a dropdown link.
document.querySelectorAll(".nav-dropdown").forEach((dropdown) => {
  document.addEventListener("click", (event) => {
    if (!dropdown.contains(event.target)) dropdown.removeAttribute("open");
  });
  dropdown.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => dropdown.removeAttribute("open"));
  });
});


// Multilingual selector: English, French, German, Italian, Portuguese, Russian and Spanish.
(function addWindhoverLanguageSelector() {
  const header = document.querySelector(".site-header");
  if (!header || document.getElementById("google_translate_element")) return;

  const selector = document.createElement("div");
  selector.className = "language-selector";
  selector.setAttribute("aria-label", "Website language selector");
  selector.innerHTML = '<span class="language-globe" aria-hidden="true">🌐</span><span class="language-label">Language</span><div id="google_translate_element"></div>';
  header.appendChild(selector);

  window.googleTranslateElementInit = function () {
    if (!window.google || !google.translate || !google.translate.TranslateElement) return;
    new google.translate.TranslateElement({
      pageLanguage: "en",
      includedLanguages: "en,fr,de,it,pt,ru,es",
      autoDisplay: false,
      layout: google.translate.TranslateElement.InlineLayout.SIMPLE
    }, "google_translate_element");
  };

  const translateScript = document.createElement("script");
  translateScript.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  translateScript.async = true;
  document.head.appendChild(translateScript);
})();
