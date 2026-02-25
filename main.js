/* ═══════════════════════════════════════════════════════════
   FRAME — Main JavaScript
   GSAP scroll animations, copy-to-clipboard, magnetic buttons,
   navbar scroll behavior.
   ═══════════════════════════════════════════════════════════ */

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── Wait for DOM ───
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initScrollAnimations();
  initCopyButton();
  initMagneticButtons();
  initSmoothScroll();
});

/* ═══════════════════════ NAVBAR ═══════════════════════ */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  let lastScroll = 0;

  window.addEventListener(
    "scroll",
    () => {
      const current = window.scrollY;

      if (current > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }

      lastScroll = current;
    },
    { passive: true },
  );
}

/* ═══════════════════════ GSAP SCROLL ANIMATIONS ═══════════════════════ */
function initScrollAnimations() {
  // ── Hero elements (immediate, staggered) ──
  const heroElements = document.querySelectorAll(".hero .anim-fade-up");
  heroElements.forEach((el, i) => {
    const isScrollIndicator = el.classList.contains("scroll-indicator");
    gsap.to(el, {
      opacity: 1,
      y: 0,
      xPercent: isScrollIndicator ? -50 : 0,
      duration: 0.9,
      ease: "power3.out",
      delay: 0.3 + i * 0.12,
    });
  });

  // ── Section eyebrows & titles ──
  document
    .querySelectorAll(".section .anim-fade-up, .footer .anim-fade-up")
    .forEach((el) => {
      gsap.to(el, {
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          toggleActions: "play none none none",
        },
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease: "power3.out",
      });
    });

  // ── Journey Snake Timeline Animation ──
  const journeySection = document.querySelector(".journey");
  if (journeySection) {
    // Fill the progress line as we scroll
    gsap.to(".journey-connector-fill", {
      height: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: ".journey-steps",
        start: "top 25%",
        end: "bottom 80%",
        scrub: true,
      },
    });

    // Activate steps as they enter
    const journeySteps = document.querySelectorAll(".journey-step");
    journeySteps.forEach((step) => {
      ScrollTrigger.create({
        trigger: step,
        start: "top 70%",
        onEnter: () => step.classList.add("active"),
        onLeaveBack: () => step.classList.remove("active"),
      });

      // Subtle reveal for the content
      gsap.from(step.querySelector(".journey-step-content"), {
        opacity: 0,
        x: step.dataset.step % 2 === 0 ? 50 : -50,
        duration: 0.8,
        scrollTrigger: {
          trigger: step,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    });
  }

  // ── Phase cards (stagger) ──
  const phaseCards = document.querySelectorAll(".phase-card");
  if (phaseCards.length) {
    gsap.to(phaseCards, {
      scrollTrigger: {
        trigger: ".phase-cards",
        start: "top 85%",
        toggleActions: "play none none none",
      },
      opacity: 1,
      y: 0,
      duration: 0.7,
      stagger: 0.12,
      ease: "power3.out",
    });
  }

  // ── Doctrine cards (stagger) ──
  const doctrineCards = document.querySelectorAll(".doctrine-card");
  if (doctrineCards.length) {
    gsap.to(doctrineCards, {
      scrollTrigger: {
        trigger: ".doctrine-grid",
        start: "top 85%",
        toggleActions: "play none none none",
      },
      opacity: 1,
      y: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: "power3.out",
    });
  }

  // ── Tool cards (stagger) ──
  const toolCards = document.querySelectorAll(".tool-card");
  if (toolCards.length) {
    gsap.to(toolCards, {
      scrollTrigger: {
        trigger: ".tools-grid",
        start: "top 85%",
        toggleActions: "play none none none",
      },
      opacity: 1,
      y: 0,
      duration: 0.65,
      stagger: 0.08,
      ease: "power3.out",
    });
  }

  // ── Protocol block ──
  const protocolBlock = document.querySelector(".protocol-block");
  if (protocolBlock) {
    gsap.to(protocolBlock, {
      scrollTrigger: {
        trigger: protocolBlock,
        start: "top 88%",
        toggleActions: "play none none none",
      },
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
    });
  }
}

/* ═══════════════════════ COPY TO CLIPBOARD ═══════════════════════ */
function initCopyButton() {
  const copyBtn = document.getElementById("copyBtn");
  const protocolCode = document.getElementById("protocolCode");

  if (!copyBtn || !protocolCode) return;

  copyBtn.addEventListener("click", async () => {
    try {
      const text = protocolCode.textContent;
      await navigator.clipboard.writeText(text);

      copyBtn.classList.add("copied");

      setTimeout(() => {
        copyBtn.classList.remove("copied");
      }, 2000);
    } catch (err) {
      // Fallback for older browsers
      const textarea = document.createElement("textarea");
      textarea.value = protocolCode.textContent;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);

      copyBtn.classList.add("copied");
      setTimeout(() => {
        copyBtn.classList.remove("copied");
      }, 2000);
    }
  });
}

/* ═══════════════════════ MAGNETIC BUTTONS ═══════════════════════ */
function initMagneticButtons() {
  const magneticBtns = document.querySelectorAll(".magnetic-btn");

  magneticBtns.forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(btn, {
        x: x * 0.15,
        y: y * 0.15,
        duration: 0.3,
        ease: "power2.out",
      });
    });

    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.5)",
      });
    });
  });
}

/* ═══════════════════════ SMOOTH SCROLL ═══════════════════════ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        const offset = 80; // navbar height
        const top =
          target.getBoundingClientRect().top + window.scrollY - offset;

        window.scrollTo({
          top,
          behavior: "smooth",
        });
      }
    });
  });
}

// --- Footer Terminal Interaction & Form ---
const footerTerminal = document.querySelector(".footer-terminal");
const footerTyping = document.getElementById("footerTyping");
const feedbackForm = document.getElementById("feedbackForm");
const hiddenInput = document.getElementById("hiddenInput");
const userInput = document.getElementById("userInput");
const terminalStatus = document.getElementById("terminalStatus");
const typingLine = footerTyping?.parentElement;
const inputLine = document.querySelector(".feedback-input-line");

if (footerTerminal && feedbackForm) {
  const messages = [
    "Ready to ship...",
    "Optimizing assets...",
    "Connecting edge network...",
    "Deploying globally...",
    "Site is live.",
  ];
  let msgIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;
  let isInteracting = false;
  let typingTimeout;

  function type() {
    if (isInteracting) return;
    const currentMsg = messages[msgIndex];
    if (isDeleting) {
      footerTyping.textContent = currentMsg.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 50;
    } else {
      footerTyping.textContent = currentMsg.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 100;
    }

    if (!isDeleting && charIndex === currentMsg.length) {
      isDeleting = true;
      typeSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      msgIndex = (msgIndex + 1) % messages.length;
      typeSpeed = 500;
    }

    typingTimeout = setTimeout(type, typeSpeed);
  }

  // Interruption logic
  footerTerminal.addEventListener("click", () => {
    if (isInteracting) {
      hiddenInput.focus();
      return;
    }

    isInteracting = true;
    clearTimeout(typingTimeout);

    // UI Transition
    typingLine.style.display = "none";
    inputLine.style.display = "block";
    terminalStatus.textContent = "Input feedback and press Enter to ship...";
    terminalStatus.classList.remove("secondary");
    terminalStatus.style.opacity = "1";
    terminalStatus.style.color = "var(--accent)";

    hiddenInput.focus();
  });

  // Mirror input
  hiddenInput.addEventListener("input", (e) => {
    userInput.textContent = e.target.value;
  });

  // Handle Submission
  feedbackForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const message = hiddenInput.value.trim();
    if (!message) return;

    // Submission Animation Sequence
    isInteracting = true;
    hiddenInput.disabled = true;
    inputLine.style.opacity = "0.5";
    terminalStatus.textContent = "> INITIALIZING TRANSMISSION...";

    const steps = [
      { t: "> ENCRYPTING PACKETS...", d: 600 },
      { t: "> ROUTING THROUGH EDGELAYER...", d: 800 },
      { t: "> UPLOADING TO FORMSPREE...", d: 1000 },
      { t: "> SIGNAL CONFIRMED. SHIPMENT COMPLETE.", d: 500 },
    ];

    try {
      // Start fake terminal logs while sending
      for (const step of steps) {
        await new Promise((r) => setTimeout(r, step.d));
        terminalStatus.textContent = step.t;
      }

      const response = await fetch(feedbackForm.action, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          message: message,
          timestamp: new Date().toISOString(),
        }),
      });

      if (response.ok) {
        terminalStatus.style.color = "#4ade80"; // success green
        terminalStatus.textContent = "> FEEDBACK RECEIVED. PREPARING LAUNCH.";
        setTimeout(() => {
          userInput.textContent = "";
          hiddenInput.value = "";
          terminalStatus.textContent = "Press any key to send more...";
          hiddenInput.disabled = false;
          inputLine.style.opacity = "1";
        }, 3000);
      }
    } catch (err) {
      terminalStatus.textContent = "> TRANSMISSION FAILED. RETRYING...";
      terminalStatus.style.color = "#ef4444";
      hiddenInput.disabled = false;
    }
  });

  ScrollTrigger.create({
    trigger: "#footer",
    start: "top 80%",
    onEnter: () => type(),
    once: true,
  });
}
