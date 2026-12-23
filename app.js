(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const welcome = $("#welcome");
  const experience = $("#experience");
  const envelope = $("#invitationEnvelope");
  const enterButton = $("#enterExperience");
  const header = $("#siteHeader");
  const toast = $("#toast");
  const audio = $("#birthdayAudio");
  const soundToggle = $("#soundToggle");
  let toastTimer = 0;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3000);
  }

  // The invitation is a deliberate first scene: opening it reveals the birthday world.
  enterButton?.addEventListener("click", () => {
    if (enterButton.disabled) return;
    enterButton.disabled = true;
    envelope?.classList.add("is-open");
    window.setTimeout(() => {
      welcome?.classList.add("is-hidden");
      document.body.classList.remove("is-locked");
      experience?.classList.add("is-live");
      experience?.setAttribute("aria-hidden", "false");
      header?.classList.add("is-visible");
      initReveals();
      window.setTimeout(() => {
        if (welcome?.isConnected) welcome.remove();
      }, reducedMotion ? 60 : 1150);
    }, reducedMotion ? 80 : 850);
  });

  // A few quiet stars make the invitation feel alive without overwhelming the copy.
  const starLayer = $("#welcomeStars");
  if (starLayer) {
    for (let i = 0; i < 36; i += 1) {
      const star = document.createElement("i");
      star.className = "welcome-star";
      star.style.left = `${(i * 37 + 11) % 100}%`;
      star.style.top = `${(i * 61 + 9) % 100}%`;
      star.style.animationDelay = `${(i % 9) * -0.43}s`;
      starLayer.append(star);
    }
  }

  // Scroll reveals: every element is observed once, then left alone.
  let revealObserver = null;
  function initReveals() {
    const pending = $$(".reveal:not(.is-visible)");
    if (reducedMotion || !("IntersectionObserver" in window)) {
      pending.forEach((element) => element.classList.add("is-visible"));
      document.body.classList.remove("reveal-ready");
      return;
    }

    // Progressive enhancement: reveal styles are enabled only after the
    // observer is ready. A scroll-based fallback prevents blank sections
    // in browsers where IntersectionObserver is throttled or interrupted.
    document.body.classList.add("reveal-ready");
    revealObserver?.disconnect();
    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
    pending.forEach((element, index) => {
      element.style.transitionDelay = `${Math.min(index % 4, 3) * 55}ms`;
      revealObserver.observe(element);
    });

    let fallbackFrame = 0;
    const revealNearViewport = () => {
      if (fallbackFrame) return;
      fallbackFrame = window.requestAnimationFrame(() => {
        fallbackFrame = 0;
        pending.forEach((element) => {
          if (element.classList.contains("is-visible")) return;
          const rect = element.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
            element.classList.add("is-visible");
            revealObserver?.unobserve(element);
          }
        });
      });
    };
    window.addEventListener("scroll", revealNearViewport, { passive: true });
    window.addEventListener("resize", revealNearViewport, { passive: true });
    revealNearViewport();
  }

  // Header glass treatment and scroll progress.
  let scrollPending = false;
  function onScroll() {
    if (scrollPending) return;
    scrollPending = true;
    window.requestAnimationFrame(() => {
      const doc = document.documentElement;
      const maximum = Math.max(1, doc.scrollHeight - window.innerHeight);
      const percent = Math.min(100, Math.max(0, (window.scrollY / maximum) * 100));
      const progress = $("#scrollProgress");
      if (progress) progress.style.width = `${percent}%`;
      header?.classList.toggle("is-scrolled", window.scrollY > 30);
      scrollPending = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // The final quotation is a quiet closing scene; remove the navigation chrome while it is in view.
  const finalSection = $("#final");
  const progressBar = $("#scrollProgress")?.parentElement;
  if (finalSection && "IntersectionObserver" in window) {
    const finalObserver = new IntersectionObserver(([entry]) => {
      header?.classList.toggle("is-final-hidden", entry.isIntersecting);
      progressBar?.classList.toggle("is-final-hidden", entry.isIntersecting);
    }, { threshold: 0.35 });
    finalObserver.observe(finalSection);
  }

  // Birthday target: exact midnight in India (24 Dec 2026, UTC+05:30).
  const birthdayStart = new Date("2026-12-24T00:00:00+05:30").getTime();
  const birthdayEnd = new Date("2026-12-25T00:00:00+05:30").getTime();
  const countdownFrame = $("#countdownFrame");
  const countdownValues = $("#countdownValues");
  const birthdayState = $("#birthdayState");

  function getNowForTest() {
    const params = new URLSearchParams(window.location.search);
    const test = params.get("birthdayTestAt");
    if (!test) return Date.now();
    const parsed = Date.parse(test);
    return Number.isFinite(parsed) ? parsed : Date.now();
  }

  function updateCountdown() {
    const now = getNowForTest();
    if (!countdownFrame || !countdownValues) return;

    if (now >= birthdayStart && now < birthdayEnd) {
      countdownFrame.classList.add("is-birthday");
      countdownValues.setAttribute("aria-hidden", "true");
      if (birthdayState) {
        birthdayState.hidden = false;
        birthdayState.textContent = "IT'S YOUR DAY!  ·  HAPPY BIRTHDAY, SHABANA! ♡";
      }
      return;
    }

    if (now >= birthdayEnd) {
      countdownFrame.classList.remove("is-birthday");
      countdownValues.removeAttribute("aria-hidden");
      if (birthdayState) {
        birthdayState.hidden = false;
        birthdayState.textContent = "THE CELEBRATION CONTINUES  ·  YOUR DAY, YOUR WAY, ALWAYS. ♡";
      }
      const values = [
        ["∞", "MEMORIES"], ["♡", "REASONS"], ["365", "DAYS"], ["✦", "TO CELEBRATE"]
      ];
      countdownValues.innerHTML = values.map(([number, label], index) =>
        `${index ? '<b aria-hidden="true">·</b>' : ''}<div class="countdown-unit"><strong>${number}</strong><span>${label}</span></div>`
      ).join("");
      return;
    }

    countdownFrame.classList.remove("is-birthday");
    if (birthdayState) birthdayState.hidden = true;
    countdownValues.removeAttribute("aria-hidden");
    const distance = Math.max(0, birthdayStart - now);
    const days = Math.floor(distance / 86400000);
    const hours = Math.floor((distance % 86400000) / 3600000);
    const minutes = Math.floor((distance % 3600000) / 60000);
    const seconds = Math.floor((distance % 60000) / 1000);
    const put = (id, value) => {
      const node = $(`#${id}`);
      if (node) node.textContent = String(value).padStart(2, "0");
    };
    put("days", days);
    put("hours", hours);
    put("minutes", minutes);
    put("seconds", seconds);
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  // Mobile navigation.
  const menuToggle = $("#menuToggle");
  const mainNav = $("#mainNav");
  menuToggle?.addEventListener("click", () => {
    const isOpen = mainNav?.classList.toggle("is-open") ?? false;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  $$(".main-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav?.classList.remove("is-open");
      menuToggle?.setAttribute("aria-expanded", "false");
      menuToggle?.setAttribute("aria-label", "Open navigation");
    });
  });

  // Music is always user controlled. The supplied track is local to this project.
  if (audio) audio.volume = 0.34;
  soundToggle?.addEventListener("click", async () => {
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
        soundToggle.classList.add("is-playing");
        soundToggle.setAttribute("aria-pressed", "true");
        soundToggle.setAttribute("aria-label", "Pause background music");
      } catch {
        showToast("The music could not start. Please check the audio file.");
      }
    } else {
      audio.pause();
      soundToggle.classList.remove("is-playing");
      soundToggle.setAttribute("aria-pressed", "false");
      soundToggle.setAttribute("aria-label", "Play background music");
    }
  });
  audio?.addEventListener("ended", () => {
    soundToggle?.classList.remove("is-playing");
    soundToggle?.setAttribute("aria-pressed", "false");
    soundToggle?.setAttribute("aria-label", "Play background music");
  });
  audio?.addEventListener("error", () => {
    soundToggle?.classList.remove("is-playing");
  });

  // Playful report accordions.
  $$(".playful-row").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".playful-item");
      const panel = $(".playful-answer", item);
      const open = button.getAttribute("aria-expanded") === "true";
      $$(".playful-row").forEach((other) => {
        other.setAttribute("aria-expanded", "false");
        const otherPanel = $(".playful-answer", other.closest(".playful-item"));
        if (otherPanel) otherPanel.hidden = true;
      });
      button.setAttribute("aria-expanded", String(!open));
      if (panel) panel.hidden = open;
    });
  });

  // One playful question, revealed only when she taps.
  const tolerateButton = $("#tolerateButton");
  const tolerateAnswer = $("#tolerateAnswer");
  tolerateButton?.addEventListener("click", () => {
    if (!tolerateAnswer) return;
    const open = tolerateButton.getAttribute("aria-expanded") === "true";
    tolerateAnswer.hidden = open;
    tolerateButton.setAttribute("aria-expanded", String(!open));
    tolerateButton.innerHTML = open
      ? 'Be honest with me <span class="btn__arrow">♡</span>'
      : 'I knew it <span class="btn__arrow">♡</span>';
  });

  // Secret notes flip on tap / keyboard.
  $$(".secret-note").forEach((note) => {
    note.addEventListener("click", () => {
      const open = note.classList.toggle("is-open");
      note.setAttribute("aria-pressed", String(open));
    });
  });

  // Garden wishes.
  $$(".garden-flower").forEach((flower) => {
    flower.addEventListener("click", () => {
      const reveal = $("#gardenReveal");
      if (reveal) reveal.textContent = flower.dataset.wish || "";
      $$(".garden-flower").forEach((item) => {
        const selected = item === flower;
        item.classList.toggle("is-selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
    });
  });

  // Gift reveal: the box opens, rose petals rise, then the final note appears.
  const giftBox = $("#giftBox");
  const openGift = $("#openGift");
  const giftMessage = $("#giftMessage");
  const giftParticles = $("#giftParticles");
  const toFinal = $("#toFinal");
  let giftOpened = false;
  openGift?.addEventListener("click", () => {
    if (giftOpened) return;
    giftOpened = true;
    giftBox?.classList.add("is-open");
    openGift.disabled = true;
    openGift.innerHTML = 'A little something, just for you <span class="btn__arrow">♡</span>';
    if (giftParticles) {
      for (let i = 0; i < 30; i += 1) {
        const petal = document.createElement("i");
        petal.className = "gift-particle";
        petal.style.left = `${34 + Math.random() * 32}%`;
        petal.style.setProperty("--dx", `${(Math.random() - 0.5) * 330}px`);
        petal.style.setProperty("--rot", `${Math.random() * 560 - 280}deg`);
        petal.style.animationDelay = `${Math.random() * 420}ms`;
        giftParticles.append(petal);
      }
    }
    window.setTimeout(() => {
      if (giftMessage) {
        giftMessage.hidden = false;
        giftMessage.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
        initReveals();
      }
    }, reducedMotion ? 100 : 920);
  });
  toFinal?.addEventListener("click", () => {
    $("#final")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  });

  // Subtle image tilt on a fine pointer only. Touch devices never depend on hover.
  if (window.matchMedia("(pointer:fine)").matches && !reducedMotion) {
    const frame = $("#heroPhoto");
    frame?.addEventListener("pointermove", (event) => {
      const rect = frame.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      frame.style.transform = `rotateY(${5 + x * 7}deg) rotateX(${-y * 6}deg) translateZ(4px)`;
    });
    frame?.addEventListener("pointerleave", () => {
      frame.style.transform = "";
    });
  }

  // Gentle 3D-style parallax for the rose-quartz heart on desktop pointers.
  if (window.matchMedia("(pointer:fine)").matches && !reducedMotion) {
    const stage = $("#heartScene");
    const crystal = $("#heartCrystal");
    stage?.addEventListener("pointermove", (event) => {
      const bounds = stage.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      if (crystal) crystal.style.transform = `translate3d(${x * 10}px,${y * 8}px,0) rotateY(${x * 16}deg) rotateX(${-y * 11}deg)`;
    });
    stage?.addEventListener("pointerleave", () => {
      if (crystal) crystal.style.transform = "";
    });
  }

  // Activate scroll reveal immediately for users who land mid-page by hash.
  if (location.hash && location.hash !== "#home") {
    history.replaceState(null, "", location.pathname + location.search);
  }
})();
