/* ============================================================
   REEVAH TRAILS - INTERACTIVE ENGINE v2.0
   ============================================================ */

/* ---- DOMContentLoaded Init ---- */
document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initNavigation();
  initStickyHeader();
  initMobileMenu();
  initTestimonialSlider();
  initScrollReveal();
  initGalleryFilter();
  initForms();
  initCookieBar();
  initCounters();
  loadYouTubeAPI(); // Initialize the Video Hero player
});

/* ==========================================
   PAGE LOADER
   ========================================== */
function initLoader() {
  const loader = document.getElementById("pageLoader");
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add("done");
    setTimeout(() => loader.remove(), 700);
  }, 1600);
}

/* ==========================================
   TAB NAVIGATION (SPA Router)
   ========================================== */
function initNavigation() {
  window.navigateToTab = function (tabId) {
    // Close mobile menu
    const menu = document.getElementById("navMenu");
    const toggle = document.getElementById("menuToggle");
    if (menu) menu.classList.remove("open");
    if (toggle) toggle.classList.remove("open");

    // Deactivate all tabs
    document
      .querySelectorAll(".tab-content")
      .forEach((s) => s.classList.remove("active"));
    document.querySelectorAll(".nav-link").forEach((l) => {
      l.classList.toggle("active", l.getAttribute("href") === "#" + tabId);
    });

    // Activate target tab
    const target = document.getElementById(tabId);
    if (target) {
      target.classList.add("active");
      window.scrollTo({ top: 0, behavior: "smooth" });
      // Re-trigger scroll reveal inside new tab
      setTimeout(triggerReveal, 80);
    }

    history.pushState(null, null, "#" + tabId);
  };

  // Handle browser back/forward
  window.addEventListener("hashchange", () => {
    navigateToTab(window.location.hash.slice(1) || "home");
  });

  // Initial load
  const hash = window.location.hash.slice(1) || "home";
  navigateToTab(hash);
}

/* ==========================================
   STICKY HEADER
   ========================================== */
function initStickyHeader() {
  const header = document.getElementById("mainHeader");
  if (!header) return;
  const onScroll = () =>
    header.classList.toggle("scrolled", window.scrollY > 60);
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ==========================================
   MOBILE MENU
   ========================================== */
function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("navMenu");
  if (!toggle || !menu) return;
  toggle.addEventListener("click", () => {
    menu.classList.toggle("open");
    toggle.classList.toggle("open");
  });
}

/* ==========================================
   HERO IMAGE CAROUSEL
   ========================================== */
function initHeroCarousel() {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".hero-dot");
  const prev = document.getElementById("heroPrev");
  const next = document.getElementById("heroNext");
  if (!slides.length) return;

  let current = 0;
  let timer;

  function goTo(idx) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add("active");
    dots[current].classList.add("active");
  }

  function startAuto() {
    timer = setInterval(() => goTo(current + 1), 5000);
  }

  function resetAuto() {
    clearInterval(timer);
    startAuto();
  }

  if (prev)
    prev.addEventListener("click", () => {
      goTo(current - 1);
      resetAuto();
    });
  if (next)
    next.addEventListener("click", () => {
      goTo(current + 1);
      resetAuto();
    });

  dots.forEach((d) =>
    d.addEventListener("click", () => {
      goTo(parseInt(d.dataset.slide));
      resetAuto();
    }),
  );

  startAuto();
}

/* ==========================================
   TESTIMONIAL SLIDER
   ========================================== */
function initTestimonialSlider() {
  const cards = document.querySelectorAll(".testi-card");
  const dots = document.querySelectorAll(".testi-dot");
  if (!cards.length) return;

  let current = 0;
  let timer;

  function showCard(idx) {
    cards[current].classList.remove("active");
    dots[current].classList.remove("active");
    current = (idx + cards.length) % cards.length;
    cards[current].classList.add("active");
    dots[current].classList.add("active");
  }

  dots.forEach((d) =>
    d.addEventListener("click", () => {
      showCard(parseInt(d.dataset.idx));
      clearInterval(timer);
      timer = setInterval(() => showCard(current + 1), 5000);
    }),
  );

  timer = setInterval(() => showCard(current + 1), 5000);
}

/* ==========================================
   SCROLL REVEAL (Intersection Observer)
   ========================================== */
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add("visible"), i * 80);
          observer.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );

  document.querySelectorAll(".reveal-up").forEach((el) => observer.observe(el));
  window._revealObserver = observer;
}

// Called after tab switch to observe new elements
function triggerReveal() {
  document.querySelectorAll(".reveal-up:not(.visible)").forEach((el) => {
    if (window._revealObserver) window._revealObserver.observe(el);
  });
}

/* ==========================================
   ANIMATED COUNTERS (Stats Strip)
   ========================================== */
function initCounters() {
  const els = document.querySelectorAll(".stat-number");
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          if (e.target.dataset.animating === "true") return;
          if (e.target._counterInterval)
            clearInterval(e.target._counterInterval);

          e.target.dataset.animating = "true";
          const target = parseInt(e.target.dataset.count);
          let start = 0;
          const duration = 1600;
          const step = Math.ceil(target / (duration / 16));

          e.target._counterInterval = setInterval(() => {
            start = Math.min(start + step, target);
            e.target.textContent = start;
            if (start >= target) {
              clearInterval(e.target._counterInterval);
              e.target.dataset.animating = "false";
            }
          }, 16);
        } else {
          if (e.target._counterInterval)
            clearInterval(e.target._counterInterval);
          e.target.textContent = "0";
          e.target.dataset.animating = "false";
        }
      });
    },
    { threshold: 0.5 },
  );
  els.forEach((el) => {
    el.textContent = "0";
    obs.observe(el);
  });
}

/* ==========================================
   GALLERY CATEGORY FILTER
   ========================================== */
function initGalleryFilter() {
  const buttons = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".gal-item");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      items.forEach((item) => {
        const match = filter === "all" || item.dataset.cat === filter;
        item.style.transition = "opacity .3s ease, transform .3s ease";
        if (match) {
          item.style.display = "";
          item.style.opacity = "1";
          item.style.transform = "scale(1)";
        } else {
          item.style.opacity = "0";
          item.style.transform = "scale(0.85)";
          setTimeout(() => {
            if (!match) item.style.display = "none";
          }, 300);
        }
      });
    });
  });
}

/* ==========================================
   LIGHTBOX
   ========================================== */
window.openLightbox = function (el) {
  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lbImg");
  const cap = document.getElementById("lbCaption");
  if (!lb || !img) return;
  img.src = el.querySelector("img").src;
  img.alt = el.querySelector("img").alt;
  if (cap) cap.textContent = el.querySelector("img").alt;
  lb.classList.add("open");
  document.body.style.overflow = "hidden";
};

window.closeLightbox = function (e) {
  if (
    e &&
    e.target !== document.getElementById("lightbox") &&
    !e.target.classList.contains("lightbox-x")
  )
    return;
  closeLightboxModal();
};

window.closeLightboxModal = function () {
  const lb = document.getElementById("lightbox");
  if (lb) lb.classList.remove("open");
  document.body.style.overflow = "";
};

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLightboxModal();
    closeEnquiryModal();
  }
});

/* ==========================================
   ENQUIRY MODAL
   ========================================== */
window.openEnquiryModal = function (service = "") {
  const modal = document.getElementById("enquiryModal");
  if (!modal) return;
  if (service) {
    const sel = document.getElementById("mService");
    if (sel) sel.value = service;
  }
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
};

window.closeEnquiryModal = function () {
  const modal = document.getElementById("enquiryModal");
  if (modal) modal.classList.remove("active");
  document.body.style.overflow = "";
};

// Close modal on overlay click
document
  .getElementById("enquiryModal")
  ?.addEventListener("click", function (e) {
    if (e.target === this) closeEnquiryModal();
  });

// Global Inquire Now (data-package) buttons -> open modal or prefill form
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-panel-btn]")) return;
  const btn = e.target.closest(".btn-inquire-direct");
  if (!btn) return;
  const pkg = btn.dataset.package || "";

  const contactActive = document
    .getElementById("contact")
    ?.classList.contains("active");
  if (contactActive) {
    const sel = document.getElementById("serviceSelect");
    if (sel) {
      // find best matching option
      const opts = [...sel.options];
      const match = opts.find((o) =>
        o.value.toLowerCase().includes(pkg.toLowerCase()),
      );
      if (match) sel.value = match.value;
    }
    document
      .getElementById("inquiryForm")
      ?.scrollIntoView({ behavior: "smooth" });
  } else {
    openEnquiryModal(pkg);
  }
});

/* ==========================================
   FORM HANDLING
   ========================================== */
function initForms() {
  setupForm("inquiryForm", ["fullName", "email", "phone"], false);
  setupForm("modalForm", ["mName", "mEmail", "mPhone"], true);
}

function setupForm(formId, requiredIds, isModal) {
  const form = document.getElementById(formId);
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Validate required fields
    let valid = true;
    requiredIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.remove("error");
      if (!el.value.trim()) {
        el.classList.add("error");
        valid = false;
      }
    });
    if (!valid) return;

    // Gather data
    const name = document.getElementById(requiredIds[0])?.value.trim() || "";
    const email = document.getElementById(requiredIds[1])?.value.trim() || "";
    const phone = document.getElementById(requiredIds[2])?.value.trim() || "";
    const service =
      document.getElementById(isModal ? "mService" : "serviceSelect")?.value ||
      "General Inquiry";
    const msg = document.getElementById("message")?.value.trim() || "";

    // Simulate submit
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = "Sending...";

    await new Promise((r) => setTimeout(r, 1200));

    btn.textContent = "v Sent!";
    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = isModal
        ? "Submit Inquiry"
        : 'Send Inquiry <i class="fa-solid fa-paper-plane"></i>';
    }, 3000);

    // Show inline success (contact form only)
    if (!isModal) {
      const success = document.getElementById("formSuccess");
      if (success) {
        success.classList.add("show");
        setTimeout(() => success.classList.remove("show"), 6000);
      }
    }

    form.reset();
    if (isModal) closeEnquiryModal();

    // Build WhatsApp redirect
    const text = encodeURIComponent(
      `Hi Reevah Trails! \n\n` +
        `*Name:* ${name}\n*Phone:* ${phone}\n*Email:* ${email}\n` +
        `*Service:* ${service}\n` +
        (msg ? `*Message:* ${msg}` : ""),
    );
    window.open(`https://wa.me/919058877962?text=${text}`, "_blank");
  });
}

/* ==========================================
   COOKIE BANNER
   ========================================== */
function initCookieBar() {
  const bar = document.getElementById("cookieBar");
  const accept = document.getElementById("acceptCookies");
  const decline = document.getElementById("declineCookies");
  if (!bar) return;

  if (!localStorage.getItem("rt_cookie")) {
    setTimeout(() => bar.classList.add("show"), 2000);
  }

  accept?.addEventListener("click", () => {
    localStorage.setItem("rt_cookie", "accepted");
    bar.classList.remove("show");
  });
  decline?.addEventListener("click", () => {
    localStorage.setItem("rt_cookie", "declined");
    bar.classList.remove("show");
  });
}

/* ==========================================
   PACKAGE CATEGORY FILTER
   ========================================== */
function initPackageFilter() {
  const filterBtns = document.querySelectorAll("[data-pkgfilter]");
  const pkgCards = document.querySelectorAll("[data-pkgcat]");
  if (!filterBtns.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.pkgfilter;
      pkgCards.forEach((card) => {
        if (cat === "all" || card.dataset.pkgcat === cat) {
          card.classList.remove("pkg-hidden");
        } else {
          card.classList.add("pkg-hidden");
        }
      });
    });
  });
}

/* ==========================================
   PACKAGE FILTER v3
   ========================================== */
function initPackageFilter() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-pkgfilter]");
    if (!btn) return;
    document
      .querySelectorAll("[data-pkgfilter].pkg-filter-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const cat = btn.dataset.pkgfilter;
    document.querySelectorAll(".pkg-ecard").forEach((card) => {
      const match = cat === "all" || card.dataset.pkgfilter === cat;
      card.classList.toggle("pkg-hidden", !match);
    });
  });
}

/* ==========================================
   PACKAGE DETAIL PANEL
   ========================================== */
const PKG_DATA = {
  dodham: {
    title: "Do Dham Yatra",
    cat: "Spiritual Pilgrimage",
    img: "asset/badrinath.png",
    duration: "06 Nights / 07 Days",
    location: "Kedarnath & Badrinath",
    startFrom: "Haridwar / Rishikesh",
    includes: [
      "Twin/triple sharing accommodation",
      "Breakfast & Dinner",
      "Private transportation",
      "Driver allowance, toll & parking",
    ],
    itinerary: [
      {
        day: 1,
        title: "Haridwar/Rishikesh -> Guptkashi",
        desc: "Pickup & scenic drive via Devprayag, Rudraprayag, and Srinagar. Check-in at hotel in Guptkashi. Dinner & overnight stay.",
      },
      {
        day: 2,
        title: "Guptkashi -> Kedarnath",
        desc: "Early morning drive to Sonprayag/Gaurikund. Trek to Kedarnath Temple (or helicopter option). Attend evening aarti. Overnight stay at Kedarnath.",
      },
      {
        day: 3,
        title: "Kedarnath -> Guptkashi",
        desc: "Morning darshan and pooja. Trek back to Gaurikund. Drive to Guptkashi. Dinner & overnight stay.",
      },
      {
        day: 4,
        title: "Guptkashi -> Badrinath",
        desc: "Drive to Badrinath Temple. Visit Tapt Kund and attend the evening aarti. Overnight stay in Badrinath.",
      },
      {
        day: 5,
        title: "Badrinath Sightseeing",
        desc: "Morning darshan. Visit Mana Village, Vyas Gufa, Bhim Pul, and Saraswati River origin point. Overnight stay.",
      },
      {
        day: 6,
        title: "Badrinath -> Rudraprayag",
        desc: "Drive via Joshimath and Karnaprayag. Check-in at Rudraprayag. Overnight stay.",
      },
      {
        day: 7,
        title: "Rudraprayag -> Haridwar/Rishikesh",
        desc: "Return journey. Drop at Haridwar or Rishikesh as per plan.",
      },
    ],
    waMsg: "Do%20Dham%20Yatra",
  },
  chardham: {
    title: "Char Dham Yatra",
    cat: "Sacred Pilgrimage",
    img: "asset/char_dham_temple.jpg",
    duration: "10 Nights / 11 Days",
    location: "Yamunotri, Gangotri, Kedarnath & Badrinath",
    startFrom: "Haridwar",
    includes: ["Hotel accommodation", "Breakfast & Dinner", "Transportation"],
    itinerary: [
      {
        day: 1,
        title: "Haridwar -> Barkot",
        desc: "Drive to Barkot. Overnight stay.",
      },
      {
        day: 2,
        title: "Barkot -> Yamunotri -> Barkot",
        desc: "Drive to Janki Chatti. Trek to Yamunotri Temple. Darshan and return to Barkot. Overnight stay.",
      },
      {
        day: 3,
        title: "Barkot -> Uttarkashi",
        desc: "Transfer to Uttarkashi. Visit Kashi Vishwanath Temple. Overnight stay.",
      },
      {
        day: 4,
        title: "Uttarkashi -> Gangotri -> Uttarkashi",
        desc: "Excursion to Gangotri Temple. Darshan and sightseeing. Return to Uttarkashi.",
      },
      {
        day: 5,
        title: "Uttarkashi -> Guptkashi",
        desc: "Scenic drive through Tehri region. Overnight stay at Guptkashi.",
      },
      {
        day: 6,
        title: "Guptkashi -> Kedarnath",
        desc: "Transfer to Gaurikund. Trek/Helicopter to Kedarnath Temple. Overnight at Kedarnath.",
      },
      {
        day: 7,
        title: "Kedarnath -> Guptkashi",
        desc: "Morning darshan. Return trek. Overnight stay at Guptkashi.",
      },
      {
        day: 8,
        title: "Guptkashi -> Badrinath",
        desc: "Drive to Badrinath. Evening aarti. Overnight stay.",
      },
      {
        day: 9,
        title: "Badrinath Sightseeing -> Rudraprayag",
        desc: "Visit Mana Village and nearby attractions. Drive to Rudraprayag. Overnight stay.",
      },
      {
        day: 10,
        title: "Rudraprayag -> Rishikesh",
        desc: "Visit confluences en route. Overnight stay in Rishikesh.",
      },
      {
        day: 11,
        title: "Rishikesh -> Haridwar Departure",
        desc: "Local sightseeing if time permits. Departure.",
      },
    ],
    waMsg: "Char%20Dham%20Yatra",
  },
  mussoorie: {
    title: "Mussoorie Tour",
    cat: "Leisure & Hill Station",
    img: "asset/mussoorie.png",
    duration: "02 Nights / 03 Days",
    location: "Mussoorie",
    startFrom: "Dehradun",
    includes: [
      "2 nights accommodation",
      "Breakfast & Dinner",
      "Local sightseeing",
      "Transportation",
    ],
    itinerary: [
      {
        day: 1,
        title: "Dehradun -> Mussoorie",
        desc: "Pickup from Dehradun. Transfer to Mussoorie. Visit Mall Road. Overnight stay.",
      },
      {
        day: 2,
        title: "Mussoorie Sightseeing",
        desc: "Visit Kempty Falls, Gun Hill (ropeway), and Company Garden. Evening leisure at Mall Road. Overnight stay.",
      },
      {
        day: 3,
        title: "Mussoorie -> Dehradun",
        desc: "Breakfast. Visit Lal Tibba viewpoint. Departure to Dehradun.",
      },
    ],
    waMsg: "Mussoorie%20Tour",
  },
  rishikesh: {
    title: "Rishikesh Tour",
    cat: "Spiritual & Wellness",
    img: "asset/rishikesh_ganga.jpg",
    duration: "02 Nights / 03 Days",
    location: "Rishikesh",
    startFrom: "Haridwar / Dehradun",
    includes: [
      "2 nights accommodation",
      "Breakfast & Dinner",
      "Local sightseeing",
      "Transportation assistance",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Rishikesh",
        desc: "Pickup and hotel check-in. Visit Triveni Ghat. Attend Ganga Aarti. Overnight stay.",
      },
      {
        day: 2,
        title: "Rishikesh Sightseeing & Adventure",
        desc: "Visit Ram Jhula, Lakshman Jhula, and Parmarth Niketan. Optional rafting, bungee jumping, or camping activities. Overnight stay.",
      },
      {
        day: 3,
        title: "Departure",
        desc: "Breakfast. Local shopping and leisure. Drop at Haridwar or Dehradun.",
      },
    ],
    waMsg: "Rishikesh%20Tour",
  },
  nainital: {
    title: "Nainital Lake & Hills",
    cat: "Hill Station Getaway",
    img: "asset/nainital lake.png",
    duration: "02 Nights / 03 Days",
    location: "Nainital",
    startFrom: "Kathgodam / Haldwani / Delhi",
    includes: [
      "02 nights accommodation",
      "Breakfast & Dinner",
      "Local sightseeing",
      "Transportation",
    ],
    highlights: [
      "Visit the beautiful Naini Lake",
      "Darshan at Naina Devi Temple",
      "Ropeway ride & Snow View Point",
      "Explore The Mall Road",
      "Visit Bhimtal, Sattal & Naukuchiatal",
    ],
    waMsg: "Nainital%20Package",
  },
  valleyflowers: {
    title: "Valley of Flowers & Hemkund Sahib",
    cat: "UNESCO World Heritage Trek",
    img: "asset/valley.png",
    duration: "05 Nights / 06 Days",
    location: "Govindghat -> Ghangaria -> Valley of Flowers",
    startFrom: "Haridwar / Rishikesh / Dehradun",
    includes: [
      "Accommodation during journey",
      "Breakfast & Dinner",
      "Transportation from Haridwar/Rishikesh",
      "Trek assistance & guidance",
    ],
    highlights: [
      "Trek through Valley of Flowers National Park",
      "Visit sacred Hemkund Sahib",
      "Stay at Ghangaria & Govindghat",
      "Witness rare alpine flowers and glaciers",
      "Best time to visit: July to September",
    ],
    waMsg: "Valley%20of%20Flowers%20Trek",
  },
  tungnath: {
    title: "Tungnath & Chandrashila Trek",
    cat: "World's Highest Shiva Temple Trek",
    img: "asset/choptaa.png",
    duration: "02 Nights / 03 Days",
    location: "Chopta, Uttarakhand",
    startFrom: "Haridwar / Rishikesh / Dehradun",
    includes: [
      "Hotel/Camp accommodation",
      "Breakfast & Dinner",
      "Transportation",
      "Trek assistance",
    ],
    highlights: [
      "Trek to Tungnath Temple (world's highest Shiva temple)",
      "Sunrise trek to Chandrashila Summit",
      "Views of Nanda Devi, Trishul, Chaukhamba & Kedar Peaks",
      "Stay amidst scenic meadows of Chopta",
      "Perfect weekend adventure",
    ],
    waMsg: "Tungnath%20Trek",
  },
  jimcorbett: {
    title: "Jim Corbett Wildlife Package",
    cat: "Wildlife Safari",
    img: "asset/Wildlife.png",
    duration: "02 Nights / 03 Days",
    location: "Jim Corbett National Park",
    startFrom: "Delhi / Haridwar / Rishikesh",
    includes: [
      "02 nights resort accommodation",
      "Breakfast & Dinner",
      "Local sightseeing",
      "Transportation",
    ],
    highlights: [
      "Jeep Safari in Jim Corbett National Park",
      "Visit Garjiya Devi Temple",
      "Explore Corbett Falls",
      "Nature walks & bird watching",
      "Resort stay amidst lush greenery",
    ],
    waMsg: "Jim%20Corbett%20Package",
  },
  chopta: {
    title: "Chopta - Tungnath - Chandrashila",
    cat: "Mini Switzerland of Uttarakhand",
    img: "asset/chopta.png",
    duration: "02 Nights / 03 Days",
    location: "Chopta, Uttarakhand",
    startFrom: "Haridwar / Rishikesh / Dehradun",
    includes: [
      "02 nights accommodation",
      "Breakfast & Dinner",
      "Transportation",
      "Trek assistance",
    ],
    highlights: [
      "Stay in scenic Chopta (Mini Switzerland)",
      "Trek to Tungnath Temple",
      "Sunrise trek to Chandrashila Summit",
      "Visit Deoria Tal",
      "Spectacular panoramic Himalayan views",
    ],
    waMsg: "Chopta%20Package",
  },
  auli: {
    title: "Auli Skiing & Himalayan Retreat",
    cat: "Snow & Adventure",
    img: "asset/anuli skinng.png",
    duration: "03 Nights / 04 Days",
    location: "Auli, Joshimath",
    startFrom: "Haridwar / Rishikesh / Dehradun",
    includes: [
      "03 nights accommodation",
      "Breakfast & Dinner",
      "Local sightseeing",
      "Transportation",
    ],
    highlights: [
      "Visit Auli ski resort",
      "Famous Auli Ropeway experience",
      "Excursion to Gurso Bugyal meadows",
      "Explore Joshimath",
      "Skiing & snow activities (seasonal)",
    ],
    waMsg: "Auli%20Package",
  },
  lansdowne: {
    title: "Lansdowne Weekend Getaway",
    cat: "Serene Hill Retreat",
    img: "asset/lansdowne.png",
    duration: "02 Nights / 03 Days",
    location: "Lansdowne, Uttarakhand",
    startFrom: "Delhi / Haridwar / Rishikesh",
    includes: [
      "02 nights accommodation",
      "Breakfast & Dinner",
      "Local sightseeing",
      "Transportation",
    ],
    highlights: [
      "Visit Bhulla Tal lake",
      "Panoramic views from Tip N Top",
      "Explore St. Mary's Church",
      "Visit Tarkeshwar Mahadev Temple",
      "Nature walks & peaceful surroundings",
    ],
    waMsg: "Lansdowne%20Package",
  },
};

const EXCLUSIONS = [
  "Airfare / Train tickets",
  "Helicopter tickets for Kedarnath",
  "Pony, palki & porter charges",
  "Personal expenses",
  "Entry fees not mentioned",
  "Travel insurance",
  "GST (if applicable)",
];

window.openPkgPanel = function (pkgId) {
  const pkg = PKG_DATA[pkgId];
  if (!pkg) return;

  const panel = document.getElementById("pkgPanel");
  const overlay = document.getElementById("pkgPanelOverlay");
  const content = document.getElementById("pkgPanelContent");

  // Build itinerary or highlights HTML
  let bodyHtml = "";

  if (pkg.itinerary) {
    bodyHtml += `<h4 class="panel-section-title"><i class="fa-solid fa-route"></i> Day-by-Day Itinerary</h4>
        <div class="panel-itinerary">`;
    pkg.itinerary.forEach((d) => {
      bodyHtml += `<div class="panel-day">
                <div class="panel-day-num">${d.day}</div>
                <div class="panel-day-content">
                    <strong>${d.title}</strong>
                    <p>${d.desc}</p>
                </div>
            </div>`;
    });
    bodyHtml += `</div>`;
  }

  if (pkg.highlights) {
    bodyHtml += `<h4 class="panel-section-title"><i class="fa-solid fa-star"></i> Package Highlights</h4>
        <div class="panel-highlights">`;
    pkg.highlights.forEach((h) => {
      bodyHtml += `<div class="panel-highlight-item"><i class="fa-solid fa-circle-check"></i><span>${h}</span></div>`;
    });
    bodyHtml += `</div>`;
  }

  // Exclusions
  bodyHtml += `<div class="panel-exclusions">
        <h5><i class="fa-solid fa-circle-xmark"></i> Exclusions</h5>
        <div class="panel-excl-grid">
            ${EXCLUSIONS.map((e) => `<span><i class="fa-solid fa-xmark"></i>${e}</span>`).join("")}
        </div>
    </div>`;

  content.innerHTML = `
        <div class="panel-hero" style="background-image:url('${pkg.img}')">
            <div class="panel-hero-overlay">
                <p class="panel-hero-cat">${pkg.cat}</p>
                <h2 class="panel-hero-title">${pkg.title}</h2>
                <div class="panel-hero-meta">
                    <span><i class="fa-solid fa-calendar-days"></i> ${pkg.duration}</span>
                    <span><i class="fa-solid fa-map-pin"></i> ${pkg.location}</span>
                    <span><i class="fa-solid fa-location-dot"></i> From ${pkg.startFrom}</span>
                </div>
            </div>
        </div>
        <div class="panel-body">
            <h4 class="panel-section-title"><i class="fa-solid fa-circle-check"></i> Package Includes</h4>
            <div class="panel-incl">
                ${pkg.includes.map((i) => `<div class="panel-incl-item"><i class="fa-solid fa-check"></i><span>${i}</span></div>`).join("")}
            </div>
            ${bodyHtml}
        </div>
    `;

  overlay.classList.add("open");
  document.body.style.overflow = "hidden";

  // Inject inline form + action buttons after panel opens
  setTimeout(() => {
    // Insert inline enquiry form above the panel footer
    const scroll = document.getElementById("pkgPanelContent");
    if (scroll) {
      const formDiv = document.createElement("div");
      formDiv.className = "panel-enquiry-form";
      formDiv.id = "panelEnquiryForm";
      formDiv.innerHTML = `
                <h4>Plan This Journey</h4>
                <p>Fill in your details and we will get back to you within 24 hours.</p>
                <div class="panel-form-row">
                    <div class="panel-form-group">
                        <label>Your Name *</label>
                        <input type="text" id="pf_name" placeholder="Full name">
                    </div>
                    <div class="panel-form-group">
                        <label>Phone *</label>
                        <input type="tel" id="pf_phone" placeholder="+91 98765 43210">
                    </div>
                </div>
                <div class="panel-form-group">
                    <label>Email</label>
                    <input type="email" id="pf_email" placeholder="you@example.com">
                </div>
                <div class="panel-form-row">
                    <div class="panel-form-group">
                        <label>Travel Dates</label>
                        <input type="text" id="pf_dates" placeholder="e.g. 20 Jul - 27 Jul">
                    </div>
                    <div class="panel-form-group">
                        <label>Group Size</label>
                        <select id="pf_group">
                            <option value="">Select...</option>
                            <option>Solo (1)</option>
                            <option>Couple (2)</option>
                            <option>Small Group (3-5)</option>
                            <option>Group (6-10)</option>
                            <option>Large Group (10+)</option>
                        </select>
                    </div>
                </div>
                <div class="panel-form-group">
                    <label>Message / Special Requests</label>
                    <textarea id="pf_msg" rows="3" placeholder="Any special requirements, preferences or questions..."></textarea>
                </div>
                <div class="panel-form-submit-row">
                    <button class="btn btn-gold" id="pf_submit" style="flex:1">Send Enquiry <i class="fa-solid fa-paper-plane"></i></button>
                    <button class="btn btn-ghost-hero" id="pf_cancel" type="button" style="border-color:rgba(255,255,255,.3)">Cancel</button>
                </div>
                <div class="panel-form-success" id="pf_success">
                    <i class="fa-solid fa-circle-check"></i>
                    <span>Thank you! Your enquiry has been sent. We will reach you shortly.</span>
                </div>
            `;
      scroll.appendChild(formDiv);

      // Wire up submit
      document
        .getElementById("pf_submit")
        ?.addEventListener("click", async () => {
          const name = document.getElementById("pf_name");
          const phone = document.getElementById("pf_phone");
          let valid = true;
          [name, phone].forEach((el) => {
            el.classList.remove("p-error");
            if (!el.value.trim()) {
              el.classList.add("p-error");
              valid = false;
            }
          });
          if (!valid) return;

          const btn = document.getElementById("pf_submit");
          btn.disabled = true;
          btn.textContent = "Sending...";
          await new Promise((r) => setTimeout(r, 900));

          const email = document.getElementById("pf_email")?.value || "";
          const dates = document.getElementById("pf_dates")?.value || "";
          const group = document.getElementById("pf_group")?.value || "";
          const msg = document.getElementById("pf_msg")?.value || "";
          const text = encodeURIComponent(
            `Hi Reevah Trails! \n\n*Package:* ${pkg.title}\n*Name:* ${name.value}\n*Phone:* ${phone.value}\n*Email:* ${email}\n*Dates:* ${dates}\n*Group:* ${group}\n*Message:* ${msg}`,
          );

          document.getElementById("pf_success")?.classList.add("show");
          btn.textContent = "v Sent!";
          setTimeout(() => {
            btn.disabled = false;
            btn.innerHTML =
              'Send Enquiry <i class="fa-solid fa-paper-plane"></i>';
          }, 3000);
          document.getElementById("pf_name").value = "";
          document.getElementById("pf_phone").value = "";
          window.open(`https://wa.me/919058877962?text=${text}`, "_blank");
        });

      document.getElementById("pf_cancel")?.addEventListener("click", () => {
        formDiv.classList.remove("show");
        document.getElementById("pf_enquirebtn").textContent = "Enquire Now";
      });
    }

    // Inject footer buttons
    const actions = document.getElementById("panelActions");
    if (actions) {
      actions.innerHTML = `
                <button class="btn btn-primary" id="pf_enquirebtn" data-panel-btn="true" style="flex:1">Enquire Now</button>
                <a href="https://wa.me/919058877962?text=Hi%20Reevah%20Trails!%20I%20am%20interested%20in%20${pkg.waMsg}%20package." target="_blank" class="btn btn-wa" style="flex:1;justify-content:center"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
            `;
      document
        .getElementById("pf_enquirebtn")
        ?.addEventListener("click", () => {
          const form = document.getElementById("panelEnquiryForm");
          if (!form) return;
          const isShown = form.classList.contains("show");
          form.classList.toggle("show");
          document.getElementById("pf_enquirebtn").textContent = isShown
            ? "Enquire Now"
            : "Close Form";
          if (!isShown) {
            form.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        });
    }
  }, 50);
};

window.closePkgPanel = function (e) {
  if (e && e.target !== document.getElementById("pkgPanelOverlay")) return;
  const overlay = document.getElementById("pkgPanelOverlay");
  if (overlay) overlay.classList.remove("open");
  document.body.style.overflow = "";
};

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const overlay = document.getElementById("pkgPanelOverlay");
    if (overlay && overlay.classList.contains("open")) {
      overlay.classList.remove("open");
      document.body.style.overflow = "";
    }
  }
});

/* ============================================================
   VIDEO HERO - YouTube IFrame API Background Player
   ============================================================
   Slide 1: Ganga Aarti Rishikesh   -> _Sj-tf26TcY
   Slide 2: River Rafting + Bungee  -> x4k7-lGZCL0
   Slide 3: Destination Wedding     -> kj_ZPS7kADk
   Slide 4: Valley of Flowers       -> AjuCYGKt5vY
   Slide 5: Char Dham / Kedarnath   -> cxlIUOMUrS4
   ============================================================ */

const VH_VIDEOS = [
  { id: "125GJWgMZWo", start: 0 }, // Slide 1: The Beauty of Rishikesh (Aerial)
  { id: "sGwyVuROTLY", start: 0 }, // Slide 2: Divine Evening Aarti - Parmarth Niketan
  { id: "LLM0Njj9zIA", start: 0 }, // Slide 3: Ganga Aarti - Triveni Ghat
  { id: "y7-slJCyj-M", start: 0 }, // Slide 4: Serene Sunrise at Rishikesh Ghat
];

let ytPlayer = null;
let vhCurrent = 0;
let vhTimer = null;
let vhMuted = true;
let ytReady = false;
const VH_DURATION = 10000; // 10s per slide

// Load YouTube IFrame API
function loadYouTubeAPI() {
  if (document.getElementById("yt-api-script")) return;
  const tag = document.createElement("script");
  tag.id = "yt-api-script";
  tag.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(tag);
}

// Called by YouTube API when ready
window.onYouTubeIframeAPIReady = function () {
  ytReady = true;

  // Build playerVars — do NOT include origin when on file:// to avoid CORS errors
  const isFileProtocol = window.location.protocol === "file:";
  const playerVars = {
    autoplay: 1,
    mute: 1,
    controls: 0,
    showinfo: 0,
    rel: 0,
    modestbranding: 1,
    iv_load_policy: 3,
    start: VH_VIDEOS[0].start,
    playsinline: 1,
    fs: 0,
    cc_load_policy: 0,
    disablekb: 1,
  };
  if (!isFileProtocol) {
    playerVars.origin = window.location.origin;
  }

  ytPlayer = new YT.Player("ytPlayer", {
    videoId: VH_VIDEOS[0].id,
    playerVars: playerVars,
    events: {
      onReady: onYTReady,
      onStateChange: onYTStateChange,
      onError: onYTError,
    },
  });

  // Hard fallback: force-show the iframe after 3 seconds
  // in case onReady never fires (common on file:// or with blocked cookies)
  setTimeout(() => {
    const iframe = document.querySelector("#vhVideoWrap iframe");
    if (iframe) {
      iframe.classList.add("video-ready");
      iframe.classList.add("video-loaded");
    }
  }, 3000);
};

function onYTReady(e) {
  // Make iframe visible
  try {
    const iframe = e.target.getIframe();
    if (iframe) {
      iframe.classList.add("video-ready");
    }
  } catch (err) {}

  e.target.setVolume(0);
  try {
    e.target.mute();
  } catch (err) {}
  e.target.playVideo();
  vhStartTimer();
}

function onYTStateChange(e) {
  // If video ends, load next
  if (e.data === YT.PlayerState.ENDED) {
    vhGoTo((vhCurrent + 1) % VH_VIDEOS.length);
  }
  // Ensure iframe is visible once it starts playing
  if (e.data === YT.PlayerState.PLAYING) {
    try {
      const iframe = e.target.getIframe();
      if (iframe) iframe.classList.add("video-ready");
    } catch (err) {}
  }
}

function onYTError(e) {
  console.warn("YT Error:", e.data, "- skipping to next video");
  // Skip to next video if error (like Error 150/153 - embedding disabled)
  setTimeout(() => {
    vhGoTo((vhCurrent + 1) % VH_VIDEOS.length);
  }, 1500);
}

function vhLoadVideo(idx) {
  if (!ytPlayer || !ytReady) return;
  const v = VH_VIDEOS[idx];
  try {
    ytPlayer.loadVideoById({ videoId: v.id, startSeconds: v.start });
    if (vhMuted) {
      ytPlayer.mute();
      ytPlayer.setVolume(0);
    } else {
      ytPlayer.unMute();
      ytPlayer.setVolume(80);
    }
    ytPlayer.playVideo();
  } catch (err) {
    console.warn("YT load error:", err);
  }
}

function vhGoTo(idx) {
  // Update slides
  document
    .querySelectorAll(".vh-slide")
    .forEach((s, i) => s.classList.toggle("active", i === idx));
  // Update dots
  document
    .querySelectorAll(".vh-dot")
    .forEach((d, i) => d.classList.toggle("active", i === idx));
  // Load video
  vhLoadVideo(idx);
  vhCurrent = idx;
  // Restart timer
  vhStartTimer();
}

function vhStartTimer() {
  clearInterval(vhTimer);
  vhTimer = setInterval(() => {
    vhGoTo((vhCurrent + 1) % VH_VIDEOS.length);
  }, VH_DURATION);
}

function initVideoHero() {
  // Load YouTube API
  loadYouTubeAPI();

  // Dot navigation
  document.querySelectorAll(".vh-dot").forEach((dot, i) => {
    dot.addEventListener("click", () => {
      vhGoTo(i);
    });
  });

  // Arrow buttons
  document.getElementById("vhPrev")?.addEventListener("click", () => {
    vhGoTo((vhCurrent - 1 + VH_VIDEOS.length) % VH_VIDEOS.length);
  });
  document.getElementById("vhNext")?.addEventListener("click", () => {
    vhGoTo((vhCurrent + 1) % VH_VIDEOS.length);
  });

  // Mute toggle
  document.getElementById("vhMuteBtn")?.addEventListener("click", () => {
    vhMuted = !vhMuted;
    const icon = document.getElementById("vhMuteIcon");
    if (ytPlayer && ytReady) {
      if (vhMuted) {
        ytPlayer.mute();
        ytPlayer.setVolume(0);
        if (icon) {
          icon.className = "fa-solid fa-volume-xmark";
        }
      } else {
        ytPlayer.unMute();
        ytPlayer.setVolume(80);
        if (icon) {
          icon.className = "fa-solid fa-volume-high";
        }
      }
    }
  });

  // Pause video when user navigates away from home
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (ytPlayer && ytReady) {
        const isHome = link.getAttribute("href") === "#home";
        if (!isHome) ytPlayer.pauseVideo();
        else {
          ytPlayer.playVideo();
          vhStartTimer();
        }
      }
    });
  });
}

// Init on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  initVideoHero();
});
