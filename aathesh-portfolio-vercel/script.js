const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const form = document.querySelector("[data-inquiry-form]");
const formNote = document.querySelector("[data-form-note]");
const cursorGlow = document.querySelector("[data-cursor-glow]");
const counters = document.querySelectorAll("[data-count]");
const revealItems = document.querySelectorAll(".reveal-card, .project-card, .result-grid");
const slider = document.querySelector("[data-slider]");
const testimonials = Array.from(document.querySelectorAll(".testimonial"));
const prevButton = document.querySelector("[data-prev]");
const nextButton = document.querySelector("[data-next]");
const dotsWrap = document.querySelector("[data-dots]");
const parallaxCard = document.querySelector("[data-parallax-card]");
let activeTestimonial = 0;

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
};

const closeNav = () => {
  document.body.classList.remove("nav-open");
  header.classList.remove("nav-active");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open navigation");
};

const openNav = () => {
  document.body.classList.add("nav-open");
  header.classList.add("nav-active");
  navToggle.setAttribute("aria-expanded", "true");
  navToggle.setAttribute("aria-label", "Close navigation");
};

const animateCounter = (counter) => {
  if (counter.dataset.done === "true") {
    return;
  }

  counter.dataset.done = "true";
  const target = Number(counter.dataset.count);
  const duration = 1200;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    counter.textContent = Math.round(target * eased);

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      counter.textContent = target;
    }
  };

  requestAnimationFrame(tick);
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("visible");
      if (entry.target.classList.contains("result-grid")) {
        entry.target.querySelectorAll("[data-count]").forEach(animateCounter);
      }
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.2 }
);

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.45 }
);

const showTestimonial = (index) => {
  activeTestimonial = (index + testimonials.length) % testimonials.length;
  testimonials.forEach((testimonial, itemIndex) => {
    testimonial.classList.toggle("active", itemIndex === activeTestimonial);
  });
  dotsWrap.querySelectorAll("button").forEach((dot, itemIndex) => {
    dot.classList.toggle("active", itemIndex === activeTestimonial);
  });
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

window.addEventListener("pointermove", (event) => {
  if (!cursorGlow) {
    return;
  }

  cursorGlow.style.opacity = "1";
  cursorGlow.style.transform = `translate3d(${event.clientX - 160}px, ${event.clientY - 160}px, 0)`;
});

const updateParallaxDemo = () => {
  if (!parallaxCard) {
    return;
  }

  const rect = parallaxCard.getBoundingClientRect();
  const viewport = window.innerHeight || 1;
  const progress = (viewport - rect.top) / (viewport + rect.height);
  const clamped = Math.max(0, Math.min(1, progress));
  const shift = (clamped - 0.5) * 48;

  parallaxCard.style.setProperty("--parallax-back", `${shift * -0.35}px`);
  parallaxCard.style.setProperty("--parallax-mid", `${shift * 0.7}px`);
  parallaxCard.style.setProperty("--parallax-front", `${shift * -0.95}px`);
};

updateParallaxDemo();
window.addEventListener("scroll", updateParallaxDemo, { passive: true });
window.addEventListener("resize", updateParallaxDemo);

navToggle.addEventListener("click", () => {
  if (document.body.classList.contains("nav-open")) {
    closeNav();
  } else {
    openNav();
  }
});

nav.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    closeNav();
  }
});

document.querySelectorAll(".tilt-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${y * -5}deg) rotateY(${x * 7}deg) translateY(-4px)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

document.querySelectorAll(".magnetic").forEach((button) => {
  button.addEventListener("pointermove", (event) => {
    const rect = button.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.18;
    button.style.transform = `translate(${x}px, ${y}px)`;
  });

  button.addEventListener("pointerleave", () => {
    button.style.transform = "";
  });
});

revealItems.forEach((item) => observer.observe(item));
counters.forEach((counter) => counterObserver.observe(counter));

testimonials.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.setAttribute("aria-label", `Show testimonial ${index + 1}`);
  dot.addEventListener("click", () => showTestimonial(index));
  dotsWrap.appendChild(dot);
});

prevButton.addEventListener("click", () => showTestimonial(activeTestimonial - 1));
nextButton.addEventListener("click", () => showTestimonial(activeTestimonial + 1));
showTestimonial(0);

setInterval(() => {
  if (!slider.matches(":hover")) {
    showTestimonial(activeTestimonial + 1);
  }
}, 5200);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = data.get("name").trim();
  const email = data.get("email").trim();
  const phone = data.get("phone").trim() || "Not provided";
  const message = data.get("message").trim();
  const submitData = new FormData(form);

  submitData.set("name", name);
  submitData.set("email", email);
  submitData.set("phone", phone);
  submitData.set("message", message);
  submitData.set("_subject", `KOZA DESIGN'S inquiry from ${name}`);

  formNote.textContent = "Sending your inquiry to KOZA DESIGN'S...";

  fetch("https://formsubmit.co/ajax/kozadesigns08@gmail.com", {
    method: "POST",
    headers: {
      Accept: "application/json"
    },
    body: submitData
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Form service failed");
      }
      return response.json();
    })
    .then(() => {
      form.reset();
      formNote.textContent = "Inquiry sent. KOZA DESIGN'S will receive it by email.";
    })
    .catch(() => {
      form.submit();
    });
});
