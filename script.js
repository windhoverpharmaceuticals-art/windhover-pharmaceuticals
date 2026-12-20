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


// Accessible language menu with country flags, connected to Google Translate.
(function addWindhoverLanguageSelector() {
  const header = document.querySelector(".site-header");
  if (!header || document.getElementById("windhover-language-menu")) return;

  const languages = [
    { code: "en", name: "English", flag: "gb" },
    { code: "fr", name: "French", flag: "fr" },
    { code: "de", name: "German", flag: "de" },
    { code: "it", name: "Italian", flag: "it" },
    { code: "pt", name: "Portuguese", flag: "pt" },
    { code: "ru", name: "Russian", flag: "ru" },
    { code: "es", name: "Spanish", flag: "es" }
  ];

  const selector = document.createElement("div");
  selector.className = "language-selector";
  selector.innerHTML = `
    <button class="language-trigger" type="button" aria-expanded="false" aria-controls="windhover-language-menu" aria-label="Choose website language">
      <span class="language-globe" aria-hidden="true">🌍</span>
    </button>
    <div class="language-menu" id="windhover-language-menu" hidden>
      ${languages.map(language => `
        <button class="language-option" type="button" data-language="${language.code}">
          <img src="https://flagcdn.com/w40/${language.flag}.png" alt="" width="32" height="22" loading="lazy">
          <span>${language.name}</span>
        </button>
      `).join("")}
    </div>
    <div id="google_translate_element" aria-hidden="true"></div>
  `;
  header.appendChild(selector);

  const trigger = selector.querySelector(".language-trigger");
  const menu = selector.querySelector(".language-menu");
  const closeMenu = () => {
    menu.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
  };

  trigger.addEventListener("click", () => {
    const opening = menu.hidden;
    menu.hidden = !opening;
    trigger.setAttribute("aria-expanded", String(opening));
  });

  document.addEventListener("click", event => {
    if (!selector.contains(event.target)) closeMenu();
  });

  selector.querySelectorAll(".language-option").forEach(option => {
    option.addEventListener("click", () => {
      const combo = document.querySelector(".goog-te-combo");
      if (combo) {
        combo.value = option.dataset.language;
        combo.dispatchEvent(new Event("change", { bubbles: true }));
      }
      selector.querySelectorAll(".language-option").forEach(item => {
        item.classList.toggle("is-selected", item === option);
      });
      closeMenu();
    });
  });

  window.googleTranslateElementInit = function () {
    if (!window.google || !google.translate || !google.translate.TranslateElement) return;
    new google.translate.TranslateElement({
      pageLanguage: "en",
      includedLanguages: "en,fr,de,it,pt,ru,es",
      autoDisplay: false
    }, "google_translate_element");
  };

  const translateScript = document.createElement("script");
  translateScript.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  translateScript.async = true;
  document.head.appendChild(translateScript);
})();

/* Homepage hero banner rotation */
(function(){
 const hero=document.querySelector(".hero-carousel");
 if(!hero)return;
 const slides=Array.from(hero.querySelectorAll(".hero-slide"));
 const dots=Array.from(hero.querySelectorAll(".hero-dots button"));
 const prev=hero.querySelector(".hero-prev"), next=hero.querySelector(".hero-next");
 let active=0, timer=null;
 function show(i){active=(i+slides.length)%slides.length;slides.forEach((s,n)=>s.classList.toggle("is-active",n===active));dots.forEach((d,n)=>d.classList.toggle("is-active",n===active));}
 function start(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;stop();timer=window.setInterval(()=>show(active+1),6500);}
 function stop(){if(timer)window.clearInterval(timer);timer=null;}
 prev?.addEventListener("click",()=>{show(active-1);start();});
 next?.addEventListener("click",()=>{show(active+1);start();});
 dots.forEach((d,i)=>d.addEventListener("click",()=>{show(i);start();}));
 hero.addEventListener("mouseenter",stop);hero.addEventListener("mouseleave",start);
 hero.addEventListener("focusin",stop);hero.addEventListener("focusout",start);
 show(0);start();
})();
