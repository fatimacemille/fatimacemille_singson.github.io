(() => {
  const $$ = (s) => document.querySelectorAll(s);
  const C = typeof CONFIG === "object" ? CONFIG : {};
  const el = (tag, props) => Object.assign(document.createElement(tag), props);

  // Name, photo, year
  if (C.name) {
    $$("[data-name]").forEach((n) => (n.textContent = C.name));
    document.title = C.name + " | Virtual Assistant Portfolio";
  }
  if (C.photo) {
    const img = el("img", { alt: "Portrait of " + (C.name || "the Virtual Assistant") });
    img.onload = () => document.getElementById("photo").replaceChildren(img);
    img.src = C.photo;
  }
  document.getElementById("year").textContent = new Date().getFullYear();

  // Contact links
  const web = (u) => /^https?:\/\//i.test(u || "");
  const link = (key, href, text) => {
    const a = el("a", { href, textContent: text });
    if (web(href)) { a.target = "_blank"; a.rel = "noopener"; }
    document.querySelector(`[data-contact="${key}"]`).replaceChildren(a);
  };
  if (C.email) link("email", "mailto:" + C.email, C.email);
  if (web(C.linkedin)) link("linkedin", C.linkedin, "View my LinkedIn profile");
  if (web(C.onlinejobs)) link("onlinejobs", C.onlinejobs, "View my OnlineJobs.ph profile");

  const status = document.getElementById("contact-status");
  document.getElementById("contact-btn").addEventListener("click", () => {
    if (!C.email) { status.textContent = "An email address hasn't been added yet."; return; }
    status.textContent = "Opening your email app. If nothing happens, write to " + C.email;
    location.href = "mailto:" + C.email + "?subject=" + encodeURIComponent("Virtual Assistant inquiry");
  });

  // Evidence
  Object.entries(C.evidence || {}).forEach(([id, items]) => {
    const box = document.querySelector(`[data-evidence="${id}"]`);
    if (!box || !items.length) return;
    box.replaceChildren(...items.map((item) => {
      const fig = el("figure", { className: "evidence" });
      if (item.image) {
        const img = el("img", { src: item.image, alt: item.caption || "Work sample", loading: "lazy" });
        const frame = el("button", { type: "button", className: "frame", title: "Tap to zoom" });
        frame.setAttribute("aria-pressed", "false");
        frame.onclick = () => frame.setAttribute("aria-pressed", frame.classList.toggle("zoom"));
        frame.append(img);
        fig.append(frame);
      }
      if (web(item.link)) fig.append(el("a", { href: item.link, target: "_blank", rel: "noopener", textContent: item.caption || "Open sample" }));
      else if (item.caption) fig.append(el("figcaption", { textContent: item.caption }));
      return fig;
    }));
  });

  // Certificates
  const certs = (C.certificates || []).filter((c) => c.image);
  const list = document.getElementById("cert-list");
  if (!certs.length) list.append(el("li", { textContent: "Certificates will be added here." }));
  certs.forEach((c) => {
    const b = el("button", { type: "button" });
    b.setAttribute("aria-haspopup", "dialog");
    b.append(el("img", { src: c.image, alt: "", loading: "lazy" }), el("strong", { textContent: c.title }), el("span", { textContent: c.details || "" }));
    b.addEventListener("click", () => {
      document.getElementById("cert-title").textContent = c.title;
      Object.assign(document.getElementById("cert-img"), { src: c.image, alt: c.title + ". " + (c.details || "") });
      document.getElementById("cert-view").showModal();
      document.body.classList.add("locked");
    });
    const li = el("li", {});
    li.append(b);
    list.append(li);
  });

  // Project windows
  $$("[data-open]").forEach((b) => b.addEventListener("click", () => {
    const d = document.getElementById(b.dataset.open);
    d.showModal();
    d.scrollTop = 0;
    document.body.classList.add("locked");
  }));
  $$("dialog").forEach((d) => {
    d.querySelector("[data-close]").addEventListener("click", () => d.close());
    d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
    d.addEventListener("close", () => document.body.classList.remove("locked"));
  });

  // Mobile menu
  const btn = document.querySelector(".menu-btn");
  const menu = document.getElementById("menu");
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open);
    btn.textContent = open ? "Close" : "Menu";
  };
  btn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Highlight current section in the navigation
  const navLinks = [...menu.querySelectorAll("a")];
  const mark = () => {
    let current = "home";
    navLinks.forEach((a) => {
      const s = document.querySelector(a.hash);
      if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id;
    });
    if (innerHeight + scrollY >= document.body.scrollHeight - 4) current = "contact";
    navLinks.forEach((a) => a.toggleAttribute("aria-current", a.hash === "#" + current));
  };
  addEventListener("scroll", mark, { passive: true });
  mark();

  // Subtle scroll reveal (content stays visible without JavaScript support)
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.remove("waiting"); io.unobserve(e.target); }
    }), { threshold: 0.1 });
    $$(".reveal").forEach((n) => {
      if (n.getBoundingClientRect().top > innerHeight) { n.classList.add("waiting"); io.observe(n); }
    });
  }
})();
