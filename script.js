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

document.querySelectorAll("[data-service]").forEach((link) => {
  const service = link.dataset.service;
  const message = `Olá! Gostaria de saber mais sobre ${service} e consultar horários para agendamento no Espaço Himê.`;
  link.href = `https://wa.me/?text=${encodeURIComponent(message)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

document.querySelector("[data-current-year]").textContent = String(new Date().getFullYear());
