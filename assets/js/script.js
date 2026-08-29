"use strict";

(() => {
  const siteHeader = document.querySelector(".site-header");
  const backToTop = document.querySelector(".back-to-top");
  const navbarCollapse = document.querySelector(".navbar-collapse");
  let ticking = false;

  const syncScrollState = () => {
    const isScrolled = window.scrollY > 16;
    const showBackToTop = window.scrollY > 650;
    siteHeader?.classList.toggle("is-scrolled", isScrolled);
    if (backToTop) {
      backToTop.classList.toggle("is-visible", showBackToTop);
      backToTop.tabIndex = showBackToTop ? 0 : -1;
      backToTop.setAttribute("aria-hidden", String(!showBackToTop));
    }
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(syncScrollState);
        ticking = true;
      }
    },
    { passive: true }
  );
  syncScrollState();

  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  backToTop?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  });

  document.querySelectorAll(".navbar-collapse .nav-link, .navbar-collapse .navbar-cta").forEach((link) => {
    link.addEventListener("click", () => {
      if (
        navbarCollapse?.classList.contains("show") &&
        window.bootstrap?.Collapse
      ) {
        window.bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
      }
    });
  });

  const filterButtons = document.querySelectorAll("[data-project-filter]");
  const projectItems = document.querySelectorAll("[data-project-category]");
  const projectCount = document.querySelector("[data-project-count]");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.projectFilter || "all";
      let visibleCount = 0;

      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      projectItems.forEach((item) => {
        const categories = (item.dataset.projectCategory || "").split(" ");
        const visible = filter === "all" || categories.includes(filter);
        item.hidden = !visible;
        if (visible) visibleCount += 1;
      });

      if (projectCount) {
        projectCount.textContent = `${visibleCount} fictional case ${visibleCount === 1 ? "study" : "studies"} shown`;
      }
    });
  });

  const contactForm = document.querySelector("[data-contact-form]");

  if (contactForm) {
    const status = contactForm.querySelector("[data-form-status]");
    const submitButton = contactForm.querySelector("button[type='submit']");
    const serviceSelect = contactForm.querySelector("#service");
    const requestedService = new URLSearchParams(window.location.search).get("service");

    if (requestedService && serviceSelect) {
      const matchingOption = Array.from(serviceSelect.options).find(
        (option) => option.value.toLowerCase() === requestedService.toLowerCase()
      );
      if (matchingOption) serviceSelect.value = matchingOption.value;
    }

    const setStatus = (message, type) => {
      if (!status) return;
      status.textContent = message;
      status.className = `form-status is-visible ${type}`;
      status.setAttribute("role", type === "error" ? "alert" : "status");
      status.focus({ preventScroll: true });
    };

    contactForm.querySelectorAll("input, select, textarea").forEach((field) => {
      field.addEventListener("input", () => {
        if (field.checkValidity()) {
          field.classList.remove("is-invalid");
        }
      });

      field.addEventListener("blur", () => {
        if (field.hasAttribute("required") || field.value) {
          field.classList.toggle("is-invalid", !field.checkValidity());
        }
      });
    });

    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      event.stopPropagation();
      contactForm.classList.add("was-validated");

      if (!contactForm.checkValidity()) {
        const firstInvalid = contactForm.querySelector(":invalid");
        setStatus("Please review the highlighted fields and complete the required information.", "error");
        firstInvalid?.focus();
        return;
      }

      const endpoint = (contactForm.dataset.formEndpoint || "").trim();
      if (!endpoint) {
        setStatus(
          "Validation passed. This is a portfolio demo, so no message was sent. Add an approved secure form endpoint to enable delivery.",
          "success"
        );
        return;
      }

      const originalLabel = submitButton?.innerHTML || "Send enquiry";
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.innerHTML = '<span class="spinner-border spinner-border-sm" aria-hidden="true"></span> Sending…';
      }

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          body: new FormData(contactForm),
          headers: { Accept: "application/json" },
        });

        if (!response.ok) throw new Error("Form endpoint returned an error response.");

        contactForm.reset();
        contactForm.classList.remove("was-validated");
        setStatus("Thank you. Your project enquiry has been sent successfully.", "success");
      } catch (error) {
        setStatus("We could not send your enquiry. Please try again or use the email option beside the form.", "error");
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.innerHTML = originalLabel;
        }
      }
    });
  }
})();
