document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.textContent = isOpen ? "×" : "☰";
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    }));
  }

  document.querySelectorAll("#year").forEach(el => el.textContent = new Date().getFullYear());

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(el => observer.observe(el));
  } else {
    revealItems.forEach(el => el.classList.add("visible"));
  }

  const form = document.getElementById("whatsappForm");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const get = key => (data.get(key) || "").toString().trim();
      const message = [
        "السلام عليكم، أرغب في طلب خدمة من ورشة على بابك.",
        "",
        `الاسم: ${get("name")}`,
        `رقم الجوال: ${get("phone")}`,
        `السيارة: ${get("car")}`,
        `الموديل / السنة: ${get("model") || "غير محدد"}`,
        `الحي: ${get("district") || "غير محدد"}`,
        `الخدمة المطلوبة: ${get("service")}`,
        `وصف المشكلة: ${get("details") || "لا يوجد"}`
      ].join("\n");
      window.open(`https://wa.me/966546703066?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    });
  }
});