const profile = {
  name: "Diana",
  age: 20,
  secretNote: [
    "Feliz cumpleaños, mi amor.",
    "Hoy solo quiero que recuerdes lo importante que eres para mi y lo feliz que me hace tenerte en mi vida.",
    "Gracias por dejarme compartir estos momentos contigo, por tu cariño, por tu paciencia y por todos los recuerdos bonitos que hemos ido construyendo.",
    "Te amo mucho, Diana. Eres el amor de mi vida y deseo que este nuevo año te regale sonrisas, paz y muchos motivos para sentirte orgullosa de quien eres."
  ]
};

const wishes = [
  "Amo la manera en la que tu sonrisa puede cambiar por completo mi dia.",
  "Amo que contigo hasta los momentos sencillos se sientan especiales.",
  "Amo la paz que siento cuando estoy a tu lado.",
  "Amo tu forma de querer y lo bonito que haces sentir todo.",
  "Amo cada platica contigo, hasta cuando hablamos de cualquier cosa.",
  "Amo tus ojitos y la forma en la que me miras.",
  "Amo que existas y que coincidas conmigo en esta vida.",
  "Amo poder decir con orgullo que eres el amor de mi vida.",
  "Amo tu esencia, tu ternura y tambien tu caracter.",
  "Amo que me dejes compartir estos momentos contigo.",
  "Amo cada abrazo tuyo porque siempre me acomoda el corazon.",
  "Amo la forma en la que me haces sentir amado.",
  "Amo pensar en todo lo bonito que todavia nos falta vivir.",
  "Amo que seas tu la persona en la que pienso cuando estoy feliz.",
  "Amo tus detalles, incluso esos que tal vez ni tu notas.",
  "Amo que me inspires a ser mejor contigo.",
  "Amo la manera en la que haces que me importe aun mas el futuro.",
  "Amo que esta fecha exista porque hoy se celebra a alguien increible.",
  "Amo decirte te amo mucho, aunque nunca me alcance del todo.",
  "Amo, por encima de todo, que seas tu."
];

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let counterTimerId = 0;

function injectProfileData() {
  document.querySelectorAll("[data-name]").forEach((node) => {
    node.textContent = profile.name;
  });

  document.querySelectorAll("[data-age]").forEach((node) => {
    node.textContent = profile.age;
  });

  const noteContainer = document.getElementById("secretNoteText");

  if (noteContainer) {
    noteContainer.innerHTML = profile.secretNote
      .map((paragraph) => `<p>${paragraph}</p>`)
      .join("");
  }
}

function renderWishes() {
  const wishGrid = document.getElementById("wishGrid");

  if (!wishGrid) {
    return;
  }

  const cards = wishes
    .map(
      (wish, index) => `
        <article class="wish-card" data-reveal="up">
          <span class="wish-number">Motivo ${String(index + 1).padStart(2, "0")}</span>
          <p>${wish}</p>
        </article>
      `
    )
    .join("");

  wishGrid.innerHTML = cards;
}

function initPointerGlow() {
  const glow = document.getElementById("cursorGlow");

  if (!glow || reducedMotion) {
    return;
  }

  document.body.classList.add("pointer-ready");

  const updateGlow = (event) => {
    glow.style.transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;
  };

  window.addEventListener("pointermove", updateGlow, { passive: true });
}

function initStarfield() {
  const canvas = document.getElementById("starfield");

  if (!canvas) {
    return;
  }

  const context = canvas.getContext("2d");

  if (!context) {
    return;
  }

  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let stars = [];
  let animationFrameId = 0;

  const createStars = () => {
    const total = Math.min(180, Math.max(80, Math.floor((width * height) / 14000)));

    stars = Array.from({ length: total }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.8 + 0.2,
      alpha: Math.random() * 0.7 + 0.15,
      speed: Math.random() * 0.22 + 0.03
    }));
  };

  const resizeCanvas = () => {
    pixelRatio = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    createStars();
  };

  const draw = () => {
    context.clearRect(0, 0, width, height);

    stars.forEach((star) => {
      star.y += star.speed;

      if (star.y > height + 5) {
        star.y = -5;
        star.x = Math.random() * width;
      }

      context.beginPath();
      context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      context.fillStyle =
        Math.random() > 0.87
          ? `rgba(242, 209, 143, ${star.alpha})`
          : `rgba(255, 255, 255, ${star.alpha})`;
      context.fill();
    });

    if (!reducedMotion) {
      animationFrameId = window.requestAnimationFrame(draw);
    }
  };

  resizeCanvas();
  draw();
  window.addEventListener("resize", resizeCanvas);

  if (reducedMotion) {
    window.cancelAnimationFrame(animationFrameId);
  }
}

function animateCounter() {
  const counter = document.getElementById("sparkCount");

  if (!counter) {
    return;
  }

  window.clearTimeout(counterTimerId);
  let current = 0;
  const target = profile.age;
  counter.textContent = "0";

  const step = () => {
    current += 1;
    counter.textContent = String(current);

    if (current < target) {
      counterTimerId = window.setTimeout(step, 42);
    }
  };

  step();
}

function launchConfetti() {
  if (typeof confetti !== "function") {
    return;
  }

  const defaults = {
    spread: 80,
    startVelocity: 40,
    ticks: 180,
    colors: ["#f2d18f", "#d7b26d", "#ffffff", "#7f4bc8", "#35203c"]
  };

  confetti({
    ...defaults,
    particleCount: 120,
    origin: { x: 0.12, y: 0.72 }
  });

  confetti({
    ...defaults,
    particleCount: 120,
    origin: { x: 0.88, y: 0.72 }
  });
}

function initCelebrationButtons() {
  const celebrateButton = document.getElementById("celebrateButton");
  const heroCelebrateButton = document.getElementById("heroCelebrateButton");

  [celebrateButton, heroCelebrateButton].forEach((button) => {
    if (!button) {
      return;
    }

    button.addEventListener("click", () => {
      animateCounter();
      launchConfetti();
    });
  });
}

function initModal() {
  const modal = document.getElementById("noteModal");
  const openButton = document.getElementById("noteButton");
  const closeButton = document.getElementById("closeModalButton");
  const closeArea = modal?.querySelector("[data-close-modal]");

  if (!modal || !openButton || !closeButton || !closeArea) {
    return;
  }

  const openModal = () => {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    launchConfetti();
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  };

  openButton.addEventListener("click", openModal);
  closeButton.addEventListener("click", closeModal);
  closeArea.addEventListener("click", closeModal);

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });
}

function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") {
        return;
      }

      const target = document.querySelector(targetId);

      if (!target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    });
  });
}

function initTilt() {
  if (typeof VanillaTilt !== "function" || reducedMotion) {
    return;
  }

  VanillaTilt.init(document.querySelectorAll(".tilt-card"), {
    max: 7,
    speed: 400,
    glare: true,
    "max-glare": 0.16,
    scale: 1.02
  });
}

function initRevealAnimations() {
  if (
    reducedMotion ||
    typeof gsap === "undefined" ||
    typeof ScrollTrigger === "undefined"
  ) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".topbar", {
    y: -30,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out"
  });

  document.querySelectorAll("[data-reveal]").forEach((element) => {
    gsap.from(element, {
      scrollTrigger: {
        trigger: element,
        start: "top 84%"
      },
      opacity: 0,
      y: 44,
      duration: 1,
      ease: "power3.out"
    });
  });
}

function init() {
  injectProfileData();
  renderWishes();
  initPointerGlow();
  initStarfield();
  initCelebrationButtons();
  initModal();
  initSmoothAnchors();
  initTilt();
  initRevealAnimations();
}

document.addEventListener("DOMContentLoaded", init);
