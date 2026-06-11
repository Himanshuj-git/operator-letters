// Operator Canon — interactions
(function () {
  "use strict";

  /* ── Theme toggle ── */
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  const saved = localStorage.getItem("oc-theme");
  if (saved === "dark") root.setAttribute("data-theme", "dark");
  toggle.addEventListener("click", () => {
    const dark = root.getAttribute("data-theme") === "dark";
    if (dark) {
      root.removeAttribute("data-theme");
      localStorage.setItem("oc-theme", "paper");
    } else {
      root.setAttribute("data-theme", "dark");
      localStorage.setItem("oc-theme", "dark");
    }
    toggle.textContent = dark ? "◐" : "◑";
  });
  toggle.textContent = saved === "dark" ? "◑" : "◐";

  /* ── Library render + filter ── */
  const grid = document.getElementById("libGrid");
  const search = document.getElementById("libSearch");
  const filterRow = document.getElementById("filterRow");
  let activeTheme = "all";

  // filter chips
  const allChip = document.createElement("button");
  allChip.className = "filter-chip active";
  allChip.textContent = "All";
  allChip.dataset.theme = "all";
  filterRow.appendChild(allChip);
  Object.entries(THEMES).forEach(([slug, label]) => {
    const b = document.createElement("button");
    b.className = "filter-chip";
    b.textContent = label;
    b.dataset.theme = slug;
    filterRow.appendChild(b);
  });

  filterRow.addEventListener("click", (e) => {
    const chip = e.target.closest(".filter-chip");
    if (!chip) return;
    activeTheme = chip.dataset.theme;
    filterRow.querySelectorAll(".filter-chip").forEach((c) => c.classList.toggle("active", c === chip));
    render();
  });

  search.addEventListener("input", render);

  function render() {
    const q = search.value.trim().toLowerCase();
    const matches = LEADERS.filter((l) => {
      const themeOk = activeTheme === "all" || l.themes.includes(activeTheme);
      if (!themeOk) return false;
      if (!q) return true;
      const hay = (l.name + " " + l.company + " " + l.line + " " + l.type + " " + l.works + " " + l.themes.map((t) => THEMES[t]).join(" ")).toLowerCase();
      return hay.includes(q);
    });

    grid.innerHTML = "";
    if (!matches.length) {
      const empty = document.createElement("div");
      empty.className = "lib-empty";
      empty.textContent = "Nothing in the canon matches that — yet.";
      grid.appendChild(empty);
      return;
    }

    matches.forEach((l, i) => {
      const a = document.createElement("a");
      a.className = "leader-card reveal";
      a.href = l.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.style.transitionDelay = Math.min(i * 35, 280) + "ms";
      a.innerHTML =
        '<div class="leader-top">' +
        '<span class="avatar">' + esc(l.initials) + "</span>" +
        "<div><h3>" + esc(l.name) + '</h3><div class="co">' + esc(l.company) + "</div></div>" +
        "</div>" +
        '<p class="line">' + esc(l.line) + "</p>" +
        '<div class="works">' + esc(l.works) + "</div>" +
        '<div class="leader-foot">' +
        '<span class="type-tag">' + esc(l.type) + "</span>" +
        '<span class="read-link">Read the source <span class="arrow">↗</span></span>' +
        "</div>";
      grid.appendChild(a);
    });
    observeReveals(grid);
  }

  function esc(s) {
    return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  /* ── Collections render ── */
  const shelf = document.getElementById("shelf");
  COLLECTIONS.forEach((c) => {
    const d = document.createElement("article");
    d.className = "shelf-card";
    d.innerHTML =
      '<div class="numeral">' + c.numeral + "</div>" +
      "<h3>" + esc(c.name) + "</h3>" +
      "<p>" + esc(c.line) + "</p>" +
      '<div class="chip-row">' + c.themes.map((t) => '<span class="chip">' + esc(t) + "</span>").join("") + "</div>";
    shelf.appendChild(d);
  });

  /* ── Reader tabs ── */
  const tabs = document.querySelectorAll(".tab");
  const panes = document.querySelectorAll(".reader-pane");
  tabs.forEach((t) => {
    t.addEventListener("click", () => {
      tabs.forEach((x) => x.classList.toggle("active", x === t));
      panes.forEach((p) => p.classList.toggle("active", p.id === "pane-" + t.dataset.pane));
    });
  });

  /* ── Copy quote cards ── */
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".quote-card");
      const quote = card.querySelector("blockquote").textContent.trim();
      const who = card.querySelector(".who").textContent.trim();
      const what = card.querySelector(".what").textContent.trim();
      const text = quote + "\n— " + who + ", " + what + "\nvia Operator Canon";
      navigator.clipboard.writeText(text).then(() => {
        const old = btn.textContent;
        btn.textContent = "Copied";
        setTimeout(() => (btn.textContent = old), 1600);
      });
    });
  });

  /* ── Signup (static demo) ── */
  const form = document.getElementById("signupForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = form.querySelector("input").value.trim();
    if (!email) return;
    form.innerHTML = '<div class="signup-done">Noted. The first brief ships soon.</div>';
  });

  /* ── Scroll reveal ── */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );

  // Synchronously mark anything already in view, so content is never
  // invisible while waiting on the observer (fresh loads, restored scroll).
  function revealNow() {
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) el.classList.add("in");
    });
  }

  function observeReveals(scope) {
    revealNow();
    (scope || document).querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
  }

  render();
  observeReveals(document);
  addEventListener("scroll", revealNow, { passive: true });
})();
