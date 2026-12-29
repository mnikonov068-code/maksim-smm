(function () {
  document.documentElement.classList.add("js");

  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  const year = document.querySelector("[data-year]");
  const form = document.querySelector("#lead-form");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const projects = document.querySelectorAll("[data-category]");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
    window.setTimeout(() => {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }, 1200);
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const value = button.getAttribute("data-filter");
      filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
      projects.forEach((project) => {
        const match = value === "all" || project.getAttribute("data-category") === value;
        project.hidden = !match;
      });
    });
  });

  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  const openTelegram = (url) => {
    if (isMobile) {
      window.location.href = url;
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  document.querySelectorAll('a[href^="https://t.me/"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      if (!isMobile) return;
      event.preventDefault();
      openTelegram(link.href);
    });
  });

  if (!form) return;

  const status = form.querySelector(".form-status");

  const setError = (name, message) => {
    const field = form.querySelector(`[name="${name}"]`);
    const error = form.querySelector(`[data-error-for="${name}"]`);
    if (field) field.setAttribute("aria-invalid", message ? "true" : "false");
    if (error) error.textContent = message || "";
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = {
      name: form.name.value.trim(),
      business: form.business.value.trim(),
      niche: form.niche.value.trim(),
      service: form.service.value.trim(),
      contact: form.contact.value.trim(),
      task: form.task.value.trim(),
    };

    let valid = true;
    Object.entries(data).forEach(([key, value]) => {
      if (!value) {
        setError(key, "Заполните это поле");
        valid = false;
      } else {
        setError(key, "");
      }
    });

    if (!valid) {
      if (status) status.textContent = "Проверьте поля формы и заполните все пункты.";
      return;
    }

    const message = [
      "Заявка с сайта MAKSIM | SMM для бизнеса",
      "",
      `Имя: ${data.name}`,
      `Бизнес: ${data.business}`,
      `Направление: ${data.niche}`,
      `Услуга: ${data.service}`,
      `Контакт: ${data.contact}`,
      `Задача: ${data.task}`,
    ].join("\n");

    const url = `https://t.me/maksim_content?text=${encodeURIComponent(message)}`;
    if (status) {
      status.textContent =
        "Откроется Telegram с готовым сообщением. На сервере сайта заявка не сохраняется — отправьте сообщение в чате.";
    }
    openTelegram(url);
  });
})();
