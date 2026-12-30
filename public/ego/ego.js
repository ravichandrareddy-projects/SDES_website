// Same renderer for the desktop focus warning and the extension block page.
// Everything is local. Site names enter the artwork as text, never as markup.
const guardians = {
  Reaper: ["Two-handed scythe", "#79efcd"],
  Kitsune: ["Twin stars", "#ffb77e"],
  Volt: ["Chain lightning", "#7cdaff"],
  Nova: ["Orbit burst", "#ff9fce"],
};

const template = document.createElement("template");
template.innerHTML = `
  <button type="button" class="ego-stage" aria-label="Replay attack">
    <span class="guardian-scene" aria-hidden="true" hidden>
      <span class="guardian-tile"><span></span><span></span></span>
      <span class="guardian-result"><i>● ● ●</i><b></b><small></small></span>
    </span>
    <svg viewBox="0 0 300 220" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="150" cy="110" r="98" fill="#292451"/>
      <circle cx="150" cy="110" r="88" stroke="currentColor" opacity=".14" stroke-dasharray="2 6"/>
      <g transform="translate(221 103)">
        <g class="ego-target">
          <rect x="-36" y="-36" width="72" height="72" rx="18" fill="#fff"/>
          <text text-anchor="middle" y="13" font-family="system-ui" font-size="38" font-weight="800" fill="#251f48"></text>
          <image x="-32" y="-32" width="64" height="64"/>
        </g>
      </g>
      <g class="ego-enter">
        <g class="ego-lean">
          <path fill="var(--cloak)" d="M59 85 Q62 165 24 183 L67 180 59 197 Q102 192 136 180 L119 92Z"/>
          <g data-face="Reaper">
            <ellipse cx="93" cy="152" rx="27" ry="32" fill="#15132f"/>
            <path d="M79 144l14 5 14-5 M81 154l12 5 12-5 M83 164l10 5 10-5" stroke="#faf6e7" stroke-width="4"/>
            <rect x="39" y="38" width="103" height="98" rx="49" fill="#a58aff"/>
            <ellipse cx="95" cy="94" rx="42" ry="41" fill="#15132f"/>
            <path fill="#faf6e7" d="M78 110C54 100 62 62 96 62C130 62 138 100 114 110V119Q114 125 108 125H84Q78 125 78 119Z"/>
            <path d="M88 119v7m8-7v7m8-7v7" stroke="#15132f" stroke-width="3"/>
            <circle cx="81" cy="93" r="11" fill="#15132f"/><circle cx="111" cy="93" r="11" fill="#15132f"/>
            <circle cx="96" cy="109" r="3" fill="#15132f"/>
            <path d="M76 91l9 4m22 0 9-4" stroke="currentColor" stroke-width="4"/>
          </g>
          <g data-face="Kitsune">
            <path d="M51 86L45 28 93 63 139 28 134 86Z" fill="#d55538"/>
            <path d="M44 88Q44 57 94 57T140 88Q139 111 95 134Q45 111 44 88" fill="#fff8ed"/>
            <path d="M59 102l12 5m-6 5 8 2m58-12-12 5m6 5-8 2" stroke="#d55538" stroke-width="5"/>
            <path d="M69 88l16 8m20 0 16-8" stroke="#15132f" stroke-width="6"/>
            <circle cx="95" cy="115" r="5" fill="#15132f"/>
          </g>
          <g data-face="Volt">
            <path d="M90 38v24" stroke="#3467bb" stroke-width="7"/>
            <circle cx="90" cy="33" r="8" fill="currentColor"/>
            <rect x="39" y="67" width="107" height="47" rx="12" fill="#3467bb"/>
            <rect x="47" y="51" width="91" height="75" rx="20" fill="currentColor"/>
            <rect x="56" y="66" width="76" height="44" rx="14" fill="#15132f"/>
            <path d="M69 88l16 8m20 0 16-8" stroke="currentColor" stroke-width="6"/>
          </g>
          <g data-face="Nova">
            <circle cx="92" cy="93" r="47" fill="#ad55b6"/>
            <ellipse cx="95" cy="94" rx="40" ry="31" fill="#15132f"/>
            <path d="M48 61L93 11 123 18 105 24 140 61Z" fill="#8844a7"/>
            <ellipse cx="90" cy="59" rx="60" ry="8" fill="currentColor"/>
            <circle cx="103" cy="46" r="6" fill="currentColor"/>
            <path d="M69 88l16 8m20 0 16-8" stroke="currentColor" stroke-width="6"/>
          </g>
          <path class="ego-scarf" d="M68 134h54" stroke="currentColor" stroke-width="14"/>
        </g>
        <g transform="translate(136 148)" data-face="Reaper">
          <g class="ego-scythe">
            <path d="M-30 0H119" stroke="#15132f" stroke-width="10"/>
            <path d="M-30 0H119" stroke="#b8a6ff" stroke-width="5"/>
            <path d="M103-10Q110 31 54 67Q132 44 122-9Z" fill="currentColor"/>
            <path d="M109 8Q106 38 54 67Q113 42 109 8" fill="white"/>
            <circle cx="112" cy="0" r="5" fill="#15132f"/>
            <path d="M-7-6V5M0-6V5M7-6V5" stroke="#faf6e7" stroke-width="6"/>
          </g>
        </g>
        <g data-face="Kitsune" fill="currentColor">
          <path class="ego-star" d="M0-21L6-6 21 0 6 6 0 21-6 6-21 0-6-6Z"/>
          <path class="ego-star" d="M0-21L6-6 21 0 6 6 0 21-6 6-21 0-6-6Z"/>
          <path class="ego-star" d="M0-21L6-6 21 0 6 6 0 21-6 6-21 0-6-6Z"/>
        </g>
        <g data-face="Volt" class="ego-bolt">
          <path d="M126 151L178 111 170 141 223 102" stroke="currentColor" stroke-width="8"/>
          <path d="M164 122L195 70M172 141L213 115" stroke="white" stroke-width="3"/>
        </g>
        <g transform="translate(221 103)" data-face="Nova">
          <circle class="ego-orbit" r="50" stroke="currentColor" stroke-width="15" stroke-dasharray="1 51.36"/>
        </g>
      </g>
      <g transform="translate(221 103)" stroke="currentColor" stroke-width="4">
        <path class="ego-hit" d="M-45 31L45-31M-48-23l-8-4M0 46v10M43 23l11 5M0-46v-10"/>
      </g>
    </svg>
  </button>
  <div class="ego-caption"></div>
  <div class="ego-choices" role="group" aria-label="Choose Ego"></div>`;

class EgoScene extends HTMLElement {
  static get observedAttributes() { return ["target-name", "icon", "still", "rest"]; }
  connectedCallback() {
    this.reduced = matchMedia("(prefers-reduced-motion: reduce)");
    this.onMotion = () => this.play();
    this.reduced.addEventListener("change", this.onMotion);
    this.replaceChildren(template.content.cloneNode(true));
    this.querySelector(".ego-stage").onclick = () => this.play();
    for (const name of Object.keys(guardians)) {
      const option = document.createElement("button");
      option.type = "button";
      option.textContent = name;
      option.onclick = () => {
        try { localStorage.setItem("sdes-ego", name); } catch {}
        this.choose(name);
      };
      this.querySelector(".ego-choices").append(option);
    }
    let saved;
    try { saved = localStorage.getItem("sdes-ego"); } catch {}
    this.syncContent();
    this.choose(this.hasAttribute("rest") ? "Reaper" : Object.hasOwn(guardians, saved) ? saved : "Reaper");
  }

  disconnectedCallback() {
    this.reduced?.removeEventListener("change", this.onMotion);
    this.renderer?.dispose();
    this.renderer = null;
  }

  syncContent() {
    if (!this.querySelector("svg")) return;
    const targetName = this.getAttribute("target-name") || "SDOES";
    const icon = this.getAttribute("icon") || "";
    const showIcon = /^data:image\//i.test(icon);
    const initial = Array.from(targetName)[0]?.toUpperCase() || "S";
    const image = this.querySelector("image");
    if (showIcon) image.setAttribute("href", icon);
    else image.removeAttribute("href");
    this.querySelector("text").textContent = showIcon ? "" : initial;
    for (const tile of this.querySelectorAll(".guardian-tile > span")) {
      tile.replaceChildren();
      const logoWrap = document.createElement("em");
      logoWrap.className = "guardian-tile-logo";
      if (showIcon) {
        const img = document.createElement("img");
        img.src = icon;
        img.alt = "";
        logoWrap.append(img);
      } else {
        logoWrap.textContent = initial;
      }
      const nameEl = document.createElement("strong");
      nameEl.className = "guardian-tile-name";
      nameEl.textContent = targetName;
      tile.append(logoWrap, nameEl);
    }
    const state = this.getAttribute("action");
    const target = this.getAttribute("target-name") || "This app";
    this.querySelector(".guardian-result b").textContent =
      state === "warn"
        ? target + " can wait"
        : state === "close"
          ? target + " will close"
          : "EGO paused " + target + " until session completes";
    this.querySelector(".guardian-result small").textContent = state === "close" ? "Save your work before the countdown ends." :
      state === "warn" ? "Switch back to your scheduled task." : "Stay locked in — it unlocks the moment your timer hits zero.";
  }

  attributeChangedCallback() {
    if (!this.querySelector("svg")) return;
    this.syncContent();
    this.play();
  }

  choose(name) {
    this.dataset.guardian = name;
    const stage = this.querySelector(".guardian-scene");
    stage.hidden = name !== "Reaper";
    if (name === "Reaper" && !this.renderer) {
      this.dataset.webgl = "loading";
      import("./guardian.js").then(({ mount }) => {
        if (!this.isConnected || this.querySelector(".guardian-scene") !== stage || this.renderer) return;
        this.renderer = mount(stage);
        this.dataset.webgl = "ready";
        this.play();
      }).catch(() => {
        // WebGL unavailable. Keep the local vector guardian and the same controls.
        this.dataset.webgl = "unavailable";
        this.play();
      });
    }
    const [move, color] = guardians[name];
    this.style.setProperty("--ego-accent", color);
    this.style.setProperty("--cloak", {Reaper:"#7152df",Kitsune:"#c64e41",Volt:"#3467bb",Nova:"#ad55b6"}[name]);
    this.querySelector(".ego-caption").textContent = name + "  /  " + move;
    this.querySelectorAll("[data-face]").forEach(node => {
      node.style.display = node.dataset.face === name ? "" : "none";
    });
    this.querySelector(".ego-scarf").style.display = name === "Reaper" ? "none" : "";
    this.querySelectorAll(".ego-choices button").forEach(b =>
      b.setAttribute("aria-pressed", String(b.textContent === name)));
    if (name !== "Reaper" || this.dataset.webgl === "ready" || this.dataset.webgl === "unavailable") {
      this.play();
    }
  }

  play() {
    this.classList.remove("ego-playing");
    const motion = !this.hasAttribute("still") && !this.hasAttribute("rest") && !this.reduced.matches;
    const isReaper = this.dataset.guardian === "Reaper";
    const stage = this.querySelector(".ego-stage");
    stage.disabled = !motion;
    stage.title = motion ? "Replay attack" : "Motion off";
    // Never play the legacy vector fallback while WebGL Reaper is loading or active.
    if (isReaper && this.dataset.webgl !== "unavailable") {
      this.renderer?.play(motion);
      return;
    }
    this.renderer?.play(false);
    if (!motion) return;
    void stage.offsetWidth;
    this.classList.add("ego-playing");
  }
}
if (!customElements.get("sdes-ego")) customElements.define("sdes-ego", EgoScene);

class FocusClock extends HTMLElement {
  static get observedAttributes() { return ["until"]; }
  connectedCallback() {
    this.tick();
    this.timer = setInterval(() => this.tick(), 1000);
  }
  disconnectedCallback() { clearInterval(this.timer); }
  attributeChangedCallback() { this.tick(); }
  tick() {
    const end = Number(this.getAttribute("until"));
    if (!Number.isFinite(end) || end <= 0) { this.textContent = ""; return; }
    const total = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    const parts = [Math.floor(total / 60) % 60, total % 60];
    if (total >= 3600) parts.unshift(Math.floor(total / 3600));
    this.textContent = parts.map(n => String(n).padStart(2, "0")).join(":");
  }
}
if (!customElements.get("sdes-clock")) customElements.define("sdes-clock", FocusClock);
