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
    const startingPrice = price ? ` Sei que o valor começa em ${price.replace(/^A partir de\s*/i, "")}.` : "";
    return `Olá, Maria Luiza! Gostaria de solicitar um orçamento personalizado para ${service}.${startingPrice} Poderia me orientar sobre a proposta, a complexidade e os materiais? Também gostaria de consultar horários disponíveis.`;
  }

  if (kind === "maintenance") {
    const startingPrice = price.replace(/^A partir de\s*/i, "");
    return `Olá, Maria Luiza! Gostaria de consultar a manutenção de alongamento decorado. Sei que o valor começa em ${startingPrice} e varia conforme os detalhes escolhidos. Poderia me passar os horários disponíveis?`;
  }

  const choice = option ? `, na modalidade ${option.toLowerCase()}` : "";
  const priceText = price ? ` (valor informado: ${price})` : "";
  return `Olá, Maria Luiza! Gostaria de agendar ${service}${choice}${priceText}. Poderia me enviar os horários disponíveis?`;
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
