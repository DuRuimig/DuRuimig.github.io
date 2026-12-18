import { SITE_CONFIG } from "./site-config.js";
import { I18N } from "./i18n-data.js";

function readPreference(key, allowed, fallback) {
  try {
    const value = localStorage.getItem(key);
    if (allowed.includes(value)) return value;
  } catch { /* Storage may be disabled. */ }
  return fallback;
}

function remember(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Use in-memory state only. */ }
}

const state = {
  lang: readPreference("v2_lang", ["zh", "en"], SITE_CONFIG.defaultLang),
  theme: readPreference("v2_theme", ["light", "dark"], SITE_CONFIG.defaultTheme),
  olympusViewIdx: 0,
  activeDrawer: null,
  cmdkOpen: false,
  cmdkSelectedIdx: 0,
  toastTimer: null
};

const $ = (id) => document.getElementById(id);

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(msg) {
  const el = $("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

async function copyText(text, toastMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(toastMsg);
  } catch {
    const target = text === SITE_CONFIG.links.publicEmail ? $("hero-email-btn") : $("drawer-code-block");
    if (target) {
      const range = document.createRange();
      range.selectNodeContents(target);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
    showToast(state.lang === "zh" ? "复制失败，请手动复制选中文字" : "Copy failed. Please copy the selected text manually.");
  }
}

let returnFocus;
const background = document.querySelectorAll(".topbar, main, footer");
function showModal(panel, control) {
  returnFocus = document.activeElement;
  background.forEach(el => { el.inert = true; });
  document.body.style.overflow = "hidden";
  panel.inert = false;
  panel.classList.add("open");
  control.focus({ preventScroll: true });
}

function hideModal(panel) {
  panel.inert = true;
  panel.classList.remove("open");
  background.forEach(el => { el.inert = false; });
  document.body.style.overflow = "";
  returnFocus?.focus({ preventScroll: true });
}

function applyTheme(nextTheme) {
  state.theme = nextTheme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", state.theme);
  remember("v2_theme", state.theme);
  const d = I18N[state.lang];
  if ($("theme-toggle")) {
    $("theme-toggle").textContent = state.theme === "dark" ? d.nav.themeToLight : d.nav.themeToDark;
  }
}

function renderOlympusStage(d, animate = false) {
  const views = d.showcase.olympus.views;
  const current = views[state.olympusViewIdx] || views[0];
  const img = $("olympus-stage-img");
  if (img) {
    if (animate && img.getAttribute("src") !== current.src) {
      img.classList.add("is-switching");
      setTimeout(() => {
        img.src = current.src;
        img.alt = current.alt;
        requestAnimationFrame(() => img.classList.remove("is-switching"));
      }, 110);
    } else {
      img.src = current.src;
      img.alt = current.alt;
    }
  }
  $("olympus-stage-caption").textContent = current.caption;
  $("olympus-zoom-hint").textContent = d.showcase.zoomHint;

  const tabs = $("olympus-view-tabs");
  tabs.innerHTML = views
    .map(
      (v, i) => `
      <button type="button"  class="stage-tab" data-view-idx="${i}" aria-pressed="${i === state.olympusViewIdx ? "true" : "false"}">
        ${esc(v.label)}
      </button>
    `
    )
    .join("");

  tabs.querySelectorAll(".stage-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.olympusViewIdx = Number(btn.getAttribute("data-view-idx"));
      renderOlympusStage(I18N[state.lang], true);
      tabs.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
    });
  });
}

function openLightbox(src, alt, caption) {
  $("lightbox-img").src = src;
  $("lightbox-img").alt = alt;
  $("lightbox-cap").textContent = caption;
  $("lightbox-close").textContent = I18N[state.lang].drawers.close;
  showModal($("lightbox"), $("lightbox-close"));
}

function closeLightbox() {
  hideModal($("lightbox"));
}

function openDrawer(drawerId) {
  const d = I18N[state.lang];
  const content = d.drawers[drawerId];
  if (!content) return;
  state.activeDrawer = drawerId;

  $("drawer-kicker").textContent = content.kicker;
  $("drawer-close").textContent = d.drawers.close;
  $("drawer-body").innerHTML = `
    <div>
      <h3 class="drawer-title" id="drawer-title">${esc(content.title)}</h3>
      <p class="drawer-lead">${esc(content.lead)}</p>
    </div>
    ${content.sections
      .map(
        (sec) => `
      <div class="drawer-section">
        <h4>${esc(sec.heading)}</h4>
        <ul class="drawer-list">
          ${sec.items.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
    `
      )
      .join("")}
    <div class="drawer-callout">${content.callout}</div>
    ${content.code ? `<div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <span class="mono" style="font-size:11.5px;color:var(--ink-3);">macOS · Node.js 26.4.0</span>
        <button type="button" class="tool-pill mono" id="drawer-copy-btn">${esc(d.drawers.copyCmd)}</button>
      </div>
      <pre class="drawer-code"><code id="drawer-code-block">${esc(content.code)}</code></pre>
    </div>` : ""}
  `;

  $("drawer-copy-btn")?.addEventListener("click", () => {
    copyText(content.code, d.drawers.copiedCmd);
  });

  showModal($("drawer-backdrop"), $("drawer-close"));
  $("drawer-body").scrollTop = 0;
}

function closeDrawer() {
  state.activeDrawer = null;
  hideModal($("drawer-backdrop"));
}

function getFilteredCmdkItems(query) {
  const d = I18N[state.lang];
  const q = (query || "").trim().toLowerCase();
  const available = d.cmdk.items.filter(item => SITE_CONFIG.links.resumeReady || !item.id.startsWith("resume-"));
  if (!q) return available;
  return available.filter(
    (item) => item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q)
  );
}

function runCmdkAction(id) {
  closeCmdk();
  const d = I18N[state.lang];
  switch (id) {
    case "resume-a":
      window.open(SITE_CONFIG.links.resumes.product, "_blank", "noopener");
      break;
    case "resume-b":
      window.open(SITE_CONFIG.links.resumes.infra, "_blank", "noopener");
      break;
    case "resume-c":
      window.open(SITE_CONFIG.links.resumes.research, "_blank", "noopener");
      break;
    case "drawer-olympus":
      openDrawer("olympus");
      break;
    case "drawer-muse":
      openDrawer("muse");
      break;
    case "drawer-research":
      openDrawer("research");
      break;
    case "gh-olympus":
      window.open(SITE_CONFIG.links.olympusRepoUrl, "_blank", "noopener");
      break;
    case "gh-muse":
      window.open(SITE_CONFIG.links.museRepoUrl, "_blank", "noopener");
      break;
    case "copy-email":
      copyText(SITE_CONFIG.links.publicEmail, d.hero.btnEmailCopied);
      break;
    case "toggle-lang":
      state.lang = state.lang === "zh" ? "en" : "zh";
      renderAll();
      break;
    case "toggle-theme":
      applyTheme(state.theme === "dark" ? "light" : "dark");
      break;
    default:
      break;
  }
}

function renderCmdkList() {
  const list = $("cmdk-list");
  const items = getFilteredCmdkItems($("cmdk-input")?.value || "");
  if (state.cmdkSelectedIdx >= items.length) state.cmdkSelectedIdx = 0;

  $("cmdk-input").removeAttribute("aria-activedescendant");
  if (!items.length) {
    list.innerHTML = `<div style="padding:18px;text-align:center;font-size:13px;color:var(--ink-3);">${esc(I18N[state.lang].cmdk.empty)}</div>`;
    return;
  }

  list.innerHTML = items
    .map(
      (item, idx) => `
      <button type="button" role="option" id="command-${idx}" tabindex="-1" class="cmdk-item" data-cmdk-id="${esc(item.id)}" aria-selected="${idx === state.cmdkSelectedIdx ? "true" : "false"}">
        <span>${esc(item.label)}</span>
        <span class="cmdk-hint">${esc(item.hint)}</span>
      </button>
    `
    )
    .join("");

  const selected = $("command-" + state.cmdkSelectedIdx);
  $("cmdk-input").setAttribute("aria-activedescendant", selected.id);
  selected.scrollIntoView({ block: "nearest", behavior: "instant" });
  list.querySelectorAll(".cmdk-item").forEach((btn, idx) => {
    btn.addEventListener("mousemove", () => {
      $("cmdk-input").setAttribute("aria-activedescendant", btn.id);
      state.cmdkSelectedIdx = idx;
      list.querySelectorAll(".cmdk-item").forEach((el, j) => {
        el.setAttribute("aria-selected", j === idx ? "true" : "false");
      });
    });
    btn.addEventListener("click", () => runCmdkAction(btn.getAttribute("data-cmdk-id")));
  });
}

function openCmdk() {
  if (state.activeDrawer) closeDrawer();
  if ($("lightbox").classList.contains("open")) closeLightbox();
  closeResumeMenu();
  state.cmdkOpen = true;
  state.cmdkSelectedIdx = 0;
  const input = $("cmdk-input");
  input.value = "";
  input.placeholder = I18N[state.lang].cmdk.placeholder;
  input.setAttribute("aria-label", input.placeholder);
  showModal($("cmdk-backdrop"), input);
  renderCmdkList();
}

function closeCmdk() {
  state.cmdkOpen = false;
  hideModal($("cmdk-backdrop"));
}

function renderAll() {
  const d = I18N[state.lang] || I18N.zh;
  document.documentElement.lang = state.lang === "en" ? "en" : "zh-CN";
  document.title = d.pageTitle;
  remember("v2_lang", state.lang);

  // Header
  $("brand-name").textContent = state.lang === "en" ? SITE_CONFIG.identity.nameEn : SITE_CONFIG.identity.nameZh;
  $("nav-work").textContent = d.nav.work;
  $("nav-index").textContent = d.nav.index;
  $("nav-about").textContent = d.nav.about;
  $("nav-contact").textContent = d.nav.contact;
  $("lang-toggle").textContent = d.nav.lang;
  $("theme-toggle").textContent = state.theme === "dark" ? d.nav.themeToLight : d.nav.themeToDark;

  // Hero
  $("hero-status").textContent = d.hero.status;
  $("hero-heading").textContent = d.hero.heading;
  $("hero-subtitle").textContent = d.hero.subtitle;
  $("hero-bio-1").innerHTML = d.hero.bio1;
  $("hero-bio-2").innerHTML = d.hero.bio2;
  $("hero-resume-label").textContent = d.hero.btnResume;
  $("hero-github-btn").textContent = d.hero.btnGithub;
  $("hero-github-btn").href = SITE_CONFIG.links.githubProfile;
  $("hero-email-btn").textContent = SITE_CONFIG.links.publicEmail;
  $("cmdk-trigger").textContent = d.hero.btnCmdk + " ⌘K";
  $("hero-muse-btn").textContent = d.hero.museLink;
  $("hero-olympus-btn").textContent = d.hero.olympusLink;
  $("hero-olympus-btn").href = SITE_CONFIG.links.olympusRepoUrl;
  $("hero-resume-dropdown").hidden = !SITE_CONFIG.links.resumeReady;
  $("contact-resumes").hidden = !SITE_CONFIG.links.resumeReady;

  $("hero-resume-menu").innerHTML = d.hero.resumeMenu
    .map(
      (item) => `
      <a class="resume-menu-item" href="${esc(SITE_CONFIG.links.resumes[item.key])}" target="_blank" rel="noopener">
        <span class="resume-menu-title">${esc(item.title)}</span>
        <span class="resume-menu-sub">${esc(item.sub)}</span>
      </a>
    `
    )
    .join("");

  // Showcase
  $("showcase-kicker").textContent = d.showcase.kicker;
  $("showcase-heading").textContent = d.showcase.heading;

  // Olympus
  renderOlympusStage(d);
  $("olympus-title").textContent = d.showcase.olympus.title;
  $("olympus-stack").textContent = d.showcase.olympus.stack;
  $("olympus-desc").innerHTML = d.showcase.olympus.desc;
  $("olympus-gh-link").textContent = d.showcase.olympus.githubBtn;
  $("olympus-gh-link").href = SITE_CONFIG.links.olympusRepoUrl;
  $("olympus-detail-btn").textContent = d.showcase.olympus.detailBtn;

  // MUSE
  $("muse-stage-viewport").querySelector("img").alt = d.showcase.olympus.views[1].alt;
  $("muse-zoom-hint").textContent = d.showcase.zoomHint;
  $("muse-term-head").textContent = d.showcase.muse.termHead;
  $("muse-term-pass").textContent = d.showcase.muse.termPass;
  $("muse-term-rows").innerHTML = d.showcase.muse.termRows
    .map(
      (row) => `
      <div class="term-row">
        <span class="term-key">${esc(row.k)}</span>
        <span class="term-val ${row.accent ? "term-val-accent" : ""}">${esc(row.v)}</span>
      </div>
    `
    )
    .join("");
  $("muse-term-foot").textContent = d.showcase.muse.termFoot;
  $("muse-title").textContent = d.showcase.muse.title;
  $("muse-stack").textContent = d.showcase.muse.stack;
  $("muse-desc").innerHTML = d.showcase.muse.desc;
  $("muse-gh-link").textContent = d.showcase.muse.githubBtn;
  $("muse-gh-link").href = SITE_CONFIG.links.museRepoUrl;
  $("muse-detail-btn").textContent = d.showcase.muse.detailBtn;

  // Research & Engineering Index
  $("index-kicker").textContent = d.index.kicker;
  $("index-heading").textContent = d.index.heading;
  $("index-list").innerHTML = d.index.rows
    .map((r) => {
      let actionHtml = "";
      if (r.actionType === "drawer") {
        actionHtml = `<button type="button" class="text-link" data-open-drawer="${esc(r.drawerId)}">${esc(r.actionText)}</button>`;
      } else if (r.actionType === "link") {
        actionHtml = `<a class="text-link" href="${esc(r.href)}" target="_blank" rel="noopener noreferrer">${esc(r.actionText)}</a>`;
      }
      return `
        <article class="index-row">
          <div>
            <h3 class="index-name">
              <span>${esc(r.name)}</span>
              <span class="index-tag">${esc(r.tag)}</span>
            </h3>
            <p class="index-desc">${esc(r.desc)}</p>
          </div>
          <div class="index-right">
            <span class="index-metric">${esc(r.metric)}</span>
            ${actionHtml}
          </div>
        </article>
      `;
    })
    .join("");

  // Bind drawer triggers inside index list
  document.querySelectorAll("[data-open-drawer]").forEach((btn) => {
    btn.onclick = () => openDrawer(btn.getAttribute("data-open-drawer"));
  });

  // About & Boundaries
  $("about-kicker").textContent = d.about.kicker;
  $("about-heading").textContent = d.about.heading;
  $("about-stack").innerHTML = d.about.items
    .map(
      (item) => `
      <div class="prose-item">
        <p class="prose-label">${esc(item.label)}</p>
        <p class="prose-content">${item.html}</p>
      </div>
    `
    )
    .join("");

  // Internship & 3 Resume Downloads
  $("contact-kicker").textContent = d.contact.kicker;
  $("contact-heading").textContent = d.contact.heading;
  $("contact-facts").innerHTML = d.contact.facts
    .map(
      (f) => `
      <div>
        <div class="fact-label">${esc(f.label)}</div>
        <div class="fact-val">${esc(f.val)}</div>
      </div>
    `
    )
    .join("");

  $("contact-resumes").innerHTML = d.contact.resumes
    .map(
      (res) => `
      <a class="resume-card" href="${esc(SITE_CONFIG.links.resumes[res.key])}" target="_blank" rel="noopener">
        <div>
          <div class="resume-card-kicker">${esc(res.kicker)}</div>
          <div class="resume-card-title">${esc(res.title)}</div>
          <p class="resume-card-desc">${esc(res.desc)}</p>
        </div>
        <span class="resume-card-cta">${esc(res.cta)}</span>
      </a>
    `
    )
    .join("");

  $("contact-links-bar").innerHTML = `
    <button type="button" class="text-link mono" id="contact-email-copy">${esc(d.contact.emailCopyLabel)}</button>
    <a class="text-link mono" href="${esc(SITE_CONFIG.links.githubProfile)}" target="_blank" rel="noopener noreferrer">${esc(d.contact.githubLabel)}</a>
    <a class="text-link" href="${esc(SITE_CONFIG.links.olympusRepoUrl)}" target="_blank" rel="noopener noreferrer">${esc(d.contact.olympusLabel)}</a>
    <a class="text-link" href="${esc(SITE_CONFIG.links.museRepoUrl)}" target="_blank" rel="noopener noreferrer">${esc(d.contact.museLabel)}</a>
  `;
  $("contact-email-copy")?.addEventListener("click", () => {
    copyText(SITE_CONFIG.links.publicEmail, d.hero.btnEmailCopied);
  });

  // Footer
  $("footer-left").textContent = d.footer.left;
  $("footer-right").textContent = d.footer.right;

  if (state.activeDrawer) {
    openDrawer(state.activeDrawer);
  }
}

function closeResumeMenu() {
  $("hero-resume-menu").classList.remove("open");
  $("hero-resume-btn").setAttribute("aria-expanded", "false");
}

function positionResumeMenu() {
  const menu = $("hero-resume-menu");
  if (!menu.classList.contains("open")) return;
  const rect = $("hero-resume-btn").getBoundingClientRect();
  const below = window.innerHeight - rect.bottom - 16;
  const above = rect.top - document.querySelector(".topbar").offsetHeight - 16;
  const up = below < menu.scrollHeight && above > below;
  menu.classList.toggle("above", up);
  menu.style.maxHeight = Math.max(80, up ? above : below) + "px";
}

function bindStaticEvents() {
  $("lang-toggle").addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    renderAll();
  });

  $("theme-toggle").addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  // Hero Resume Dropdown
  const resumeBtn = $("hero-resume-btn");
  const resumeMenu = $("hero-resume-menu");
  resumeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = resumeMenu.classList.toggle("open");
    resumeBtn.setAttribute("aria-expanded", open ? "true" : "false");
    positionResumeMenu();
  });
  document.addEventListener("click", closeResumeMenu);
  document.addEventListener("focusin", (event) => {
    if (!$("hero-resume-dropdown").contains(event.target)) closeResumeMenu();
  });
  window.addEventListener("resize", positionResumeMenu);
  window.addEventListener("scroll", positionResumeMenu, { passive: true });

  // Copy email
  $("hero-email-btn").addEventListener("click", () => {
    copyText(SITE_CONFIG.links.publicEmail, I18N[state.lang].hero.btnEmailCopied);
  });

  // Lightbox triggers
  const openOlympusZoom = () => {
    const v = I18N[state.lang].showcase.olympus.views[state.olympusViewIdx];
    openLightbox(v.src, v.alt, `${v.label} — ${v.caption}`);
  };
  $("olympus-stage-viewport").addEventListener("click", openOlympusZoom);
  $("olympus-stage-viewport").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openOlympusZoom();
    }
  });

  const openMuseZoom = () => {
    const v = I18N[state.lang].showcase.olympus.views[1];
    openLightbox(v.src, v.alt, `${v.label} — ${v.caption}`);
  };
  $("muse-stage-viewport").addEventListener("click", openMuseZoom);
  $("muse-stage-viewport").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openMuseZoom();
    }
  });

  $("lightbox-close").addEventListener("click", closeLightbox);
  $("lightbox").addEventListener("click", (e) => {
    if (e.target === $("lightbox")) closeLightbox();
  });

  // Drawer close
  $("drawer-close").addEventListener("click", closeDrawer);
  $("drawer-backdrop").addEventListener("click", (e) => {
    if (e.target === $("drawer-backdrop")) closeDrawer();
  });

  // Command Palette
  $("cmdk-trigger").addEventListener("click", openCmdk);
  $("cmdk-backdrop").addEventListener("click", (e) => {
    if (e.target === $("cmdk-backdrop")) closeCmdk();
  });
  $("cmdk-input").addEventListener("input", () => {
    state.cmdkSelectedIdx = 0;
    renderCmdkList();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (state.cmdkOpen) closeCmdk();
      else openCmdk();
      return;
    }

    if (e.isComposing) return;
    if (e.key === "Tab") {
      const dialog = document.querySelector('[role="dialog"].open');
      if (!dialog) return;
      const controls = dialog.querySelectorAll('button:not([tabindex="-1"]), input, [tabindex="0"]');
      const first = controls[0], last = controls[controls.length - 1];
      if (e.shiftKey ? document.activeElement === first : document.activeElement === last) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    }
    if (e.key === "Escape") {
      if (state.cmdkOpen) closeCmdk();
      else if ($("lightbox").classList.contains("open")) closeLightbox();
      else if (state.activeDrawer) closeDrawer();
      else if (resumeMenu.classList.contains("open")) {
        closeResumeMenu();
        resumeBtn.focus();
      }
      return;
    }

    if (state.cmdkOpen) {
      const items = getFilteredCmdkItems($("cmdk-input").value);
      if (!items.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        state.cmdkSelectedIdx = (state.cmdkSelectedIdx + 1) % items.length;
        renderCmdkList();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        state.cmdkSelectedIdx = (state.cmdkSelectedIdx - 1 + items.length) % items.length;
        renderCmdkList();
      } else if (e.key === "Enter") {
        e.preventDefault();
        const selected = items[state.cmdkSelectedIdx];
        if (selected) runCmdkAction(selected.id);
      }
    }
  });
}

function initScrollReveal() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = document.querySelectorAll(".artifact-card, .index-row, .prose-item, .resume-card");
  if (reduced || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "120px 0px 80px 0px" }
  );
  targets.forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}

applyTheme(state.theme);
renderAll();
bindStaticEvents();
initScrollReveal();
