"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const siteNavigation = document.querySelector("#primary-navigation");
const navigationLinks = siteNavigation.querySelectorAll("a");

function setMenuOpen(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  siteNavigation.classList.toggle("is-open", isOpen);
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteNavigation.classList.contains("is-open")) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

const whatsappNumber = (document.body.dataset.whatsappNumber || "").replace(/\D/g, "");

if (!/^\d{12,13}$/.test(whatsappNumber)) {
  throw new Error("Configure um número de WhatsApp válido no atributo data-whatsapp-number do body.");
}

function whatsappUrl(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function bookingMessage(service, kind, option, price) {
  if (kind === "quote") {
    const startingPrice = price ? ` Os valores começam em ${price.replace(/^A partir de\s*/i, "")}.` : "";
    return `Oii, Maria Luiza! Tudo bem? 💕 Estou sonhando com uma ${service.toLowerCase()} e queria conversar sobre uma ideia que tive.${startingPrice} Posso te contar a proposta para você me ajudar com um orçamento? ✨`;
  }

  if (kind === "maintenance") {
    const startingPrice = price.replace(/^A partir de\s*/i, "");
    return `Oii, Maria Luiza! Tudo bem? 💕 Queria agendar a manutenção do meu alongamento decorado para deixar minhas unhas lindas de novo. Vi que começa em ${startingPrice} e o valor varia conforme os detalhes. Posso te mandar uma foto para você avaliar? Tem algum horarinho disponível? ✨`;
  }

  const serviceName = service.toLowerCase().startsWith("hand spa")
    ? service.replace(/\s+-\s+/g, " — ")
    : service.toLowerCase();
  const details = [option && option.toLowerCase(), price].filter(Boolean).join(" · ");
  const detailText = details ? ` (${details})` : "";
  const servicePhrase = serviceName.toLowerCase().startsWith("maquiagem")
    ? `uma ${serviceName}`
    : `um ${serviceName}`;
  return `Oii, Maria Luiza! Tudo bem? 💕 Fiquei com muita vontade de fazer ${servicePhrase}${detailText}. Você teria um horarinho disponível para mim? ✨`;
}

const bookingDialog = document.querySelector(".booking-dialog");
const bookingService = bookingDialog.querySelector("[data-booking-service]");
const bookingChoices = bookingDialog.querySelectorAll("[data-booking-choice]");

document.querySelectorAll("[data-service]").forEach((link) => {
  const { service, applicationPrice, maintenancePrice, price, bookingKind } = link.dataset;
  const initialOption = applicationPrice ? "Aplicação" : "";
  const initialPrice = applicationPrice || price || "";
  link.href = whatsappUrl(bookingMessage(service, bookingKind, initialOption, initialPrice));
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  if (applicationPrice && maintenancePrice && typeof bookingDialog.showModal === "function") {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      bookingService.textContent = service;
      bookingChoices.forEach((choice) => {
        const isApplication = choice.dataset.bookingChoice === "application";
        const option = isApplication ? "Aplicação" : "Manutenção";
        const optionPrice = isApplication ? applicationPrice : maintenancePrice;
        choice.href = whatsappUrl(bookingMessage(service, "", option, optionPrice));
        choice.querySelector("[data-choice-price]").textContent = optionPrice;
      });
      bookingDialog.showModal();
    });
  }
});

const portfolioCarousel = document.querySelector("[data-carousel]");

if (portfolioCarousel) {
  const portfolioTrack = portfolioCarousel.querySelector("[data-carousel-track]");
  const portfolioSlides = Array.from(portfolioTrack.children);
  const portfolioViewport = portfolioCarousel.querySelector("[data-carousel-viewport]");
  const previousButton = portfolioCarousel.querySelector("[data-carousel-prev]");
  const nextButton = portfolioCarousel.querySelector("[data-carousel-next]");
  const portfolioStatus = portfolioCarousel.querySelector("[data-carousel-status]");
  let activeSlide = 0;
  let pointerStartX = null;

  function showPortfolioSlide(index) {
    activeSlide = Math.max(0, Math.min(index, portfolioSlides.length - 1));
    portfolioTrack.style.transform = `translateX(-${activeSlide * 100}%)`;
    portfolioSlides.forEach((slide, slideIndex) => {
      slide.setAttribute("aria-hidden", String(slideIndex !== activeSlide));
    });

    const currentSlide = String(activeSlide + 1).padStart(2, "0");
    const slideCount = String(portfolioSlides.length).padStart(2, "0");
    portfolioStatus.textContent = `${currentSlide} / ${slideCount}`;
    previousButton.disabled = activeSlide === 0;
    nextButton.disabled = activeSlide === portfolioSlides.length - 1;
  }

  previousButton.addEventListener("click", () => showPortfolioSlide(activeSlide - 1));
  nextButton.addEventListener("click", () => showPortfolioSlide(activeSlide + 1));

  portfolioViewport.addEventListener("pointerdown", (event) => {
    pointerStartX = event.isPrimary && event.pointerType !== "mouse" ? event.clientX : null;
  });

  portfolioViewport.addEventListener("pointerup", (event) => {
    if (pointerStartX === null) return;

    const distance = event.clientX - pointerStartX;
    pointerStartX = null;

    if (Math.abs(distance) >= 45) {
      showPortfolioSlide(activeSlide + (distance < 0 ? 1 : -1));
    }
  });

  portfolioViewport.addEventListener("pointercancel", () => {
    pointerStartX = null;
  });

  showPortfolioSlide(0);
}

document.querySelector("[data-current-year]").textContent = String(new Date().getFullYear());

bookingDialog.querySelector(".booking-dialog__close").addEventListener("click", () => {
  bookingDialog.close();
});

const revealElements = document.querySelectorAll("[data-reveal]");
const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion && revealElements.length > 0) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.body.classList.add("reveal-enabled");
  revealElements.forEach((element) => revealObserver.observe(element));
}
