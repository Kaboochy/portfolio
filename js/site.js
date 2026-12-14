//shared shell for every page: header, footer, game cards, dino, page transitions, sound
(() => {
  const body = document.body;
  const ROOT = body.dataset.root || "";
  const PAGE = body.dataset.page || "";
  const L = window.LINKS || {};
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const NAV = [
    ["games",    "Games",            "games/index.html"],
    ["projects", "Other Projects",   "projects/index.html"],
    ["about",    "About",            "about/index.html"],
    ["contact",  "Resume & Contact", "contact/index.html"],
  ];

  /* ================= HEADER + FOOTER ================= */
  const header = document.getElementById("siteHeader");
  if (header) {
    header.className = "topbar";
    header.innerHTML = `
      <div class="topbarInner">
        <a class="brand" href="${ROOT}index.html" aria-label="Kaboochy, home">
          <span class="dot"></span>
          <span><span class="brandName">KABOOCHY</span><span class="brandTag">Game Developer</span></span>
        </a>
        <button class="navToggle" type="button" aria-expanded="false" aria-controls="siteNav">MENU</button>
        <nav class="nav" id="siteNav" aria-label="Main">
          ${NAV.map(([id, label, href]) =>
            `<a class="navlink" href="${ROOT}${href}"${id === PAGE ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
          <button class="sfxToggle" type="button" aria-pressed="false" title="Toggle 8-bit sound effects">SFX OFF</button>
        </nav>
      </div>`;
    const toggle = header.querySelector(".navToggle");
    const nav = header.querySelector(".nav");
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
  }

  const footer = document.getElementById("siteFooter");
  if (footer) {
    footer.className = "footer";
    footer.innerHTML = `
      <div class="wrap footerInner">
        <p>&copy; ${new Date().getFullYear()} Victor de Souza · Kaboochy · made by hand, with love</p>
        <div class="footerLinks">
          <a href="mailto:${L.email}">Email</a>
          <a href="${L.github}" target="_blank" rel="noreferrer">GitHub</a>
          <a href="${L.linkedin}" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="${L.itch}" target="_blank" rel="noreferrer">itch.io</a>
        </div>
      </div>`;
  }

  //fills any [data-link] anchor from LINKS
  document.querySelectorAll("[data-link]").forEach((a) => {
    const key = a.dataset.link;
    if (key === "email") a.href = "mailto:" + L.email;
    else if (L[key]) a.href = L[key];
  });

  //data-copy-email: copies the address and says so
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(L.email);
        btn.textContent = "Copied!";
      } catch {
        btn.textContent = "Couldn't copy";
      }
      setTimeout(() => { btn.textContent = "Copy email"; }, 1600);
    });
  });
  document.querySelectorAll("[data-email-text]").forEach((el) => { el.textContent = L.email; });

  /* ================= GAME CARDS ================= */
  const placeholder = (label, cls = "") =>
    `<div class="ph ${cls}"><span>${label}</span></div>`;

  function gameCard(g, big) {
    const art = g.media
      ? `<img class="media${g.pixelArt ? " pixelArt" : ""}" src="${ROOT}${g.media}" alt="${g.title} screenshot" loading="lazy">`
      : placeholder("SCREENSHOT<br>COMING SOON");
    return `
      <a class="gameCard ${big ? "gameCardBig" : ""} tint-${g.tint}" href="${ROOT}games/${g.slug}.html">
        ${art}
        <div class="gameCardBody">
          <div class="gameKicker">${g.engine} · ${g.year}</div>
          <h3 class="gameTitle">${g.title}</h3>
          <p class="gameHook">${g.hook}</p>
          <div class="gameTags"><span>${g.role}</span><span>${g.team}</span><span>${g.status}</span></div>
          <span class="gameGo">See the game →</span>
        </div>
      </a>`;
  }

  const itchCard = () => `
    <a class="gameCard itchCard" href="${L.itch}" target="_blank" rel="noreferrer">
      <img class="media itchShot" src="${ROOT}assets/itch-games.png" alt="My itch.io page: Figure 8, Igloo Builder, Vee the Dino, Blue Car and Whisker &amp; Wands Cafe" loading="lazy">
      <div class="gameCardBody">
        <div class="gameKicker">GameMaker · Unity · Prototypes</div>
        <h3 class="gameTitle">See more on itch.io</h3>
        <p class="gameHook">Blue Car, Whisker &amp; Wands Cafe, Igloo Builder, Vee the Dino, Chimitan's Adventure, and more. Most of them play right in your browser.</p>
        <span class="gameGo">Open my itch.io page ↗</span>
      </div>
    </a>`;

  //data-games="featured" | "rest" | "all", data-itch adds the itch card
  document.querySelectorAll("[data-games]").forEach((el) => {
    const which = el.dataset.games;
    const list = (window.GAMES || []).filter((g) =>
      which === "featured" ? g.featured : which === "rest" ? !g.featured : true);
    el.innerHTML = list.map((g) => gameCard(g, which === "featured")).join("") +
                   (el.hasAttribute("data-itch") ? itchCard() : "");
  });

  //data-projects: every entry in PROJECTS
  document.querySelectorAll("[data-projects]").forEach((el) => {
    el.innerHTML = (window.PROJECTS || []).map((p) => `
      <a class="gameCard gameCardBig tint-${p.tint}" href="${ROOT}projects/${p.slug}.html">
        ${p.media ? `<img class="media" src="${ROOT}${p.media}" alt="${p.title} screenshot" loading="lazy">`
                  : placeholder("SCREENSHOT<br>COMING SOON")}
        <div class="gameCardBody">
          <div class="gameKicker">${p.kicker}</div>
          <h3 class="gameTitle">${p.title}</h3>
          <p class="gameHook">${p.hook}</p>
          <div class="gameTags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
          <span class="gameGo">Read the case study →</span>
        </div>
      </a>`).join("");
  });

  /* ================= GAME PAGE: HEADER + PREV/NEXT ================= */
  const GAMES = window.GAMES || [];
  const findGame = (slug) => GAMES.find((g) => g.slug === slug);

  document.querySelectorAll("[data-game-hero]").forEach((el) => {
    const g = findGame(el.dataset.gameHero);
    if (!g) return;
    const facts = [["Role", g.role], ["Team", g.team], ["Engine", g.engine], ["Year", g.year], ["Status", g.status]];
    const links = (g.links || []).map((l) =>
      `<a class="btn btnAccent" href="${l.href}" target="_blank" rel="noreferrer">${l.label} ↗</a>`);
    const soon = (g.soon || []).map((s) => `<span class="btn btnSoon" aria-disabled="true">${s}</span>`);
    el.className = `gameHero tint-${g.tint}`;
    el.innerHTML = `
      <div class="wrap">
        <a class="backLink" href="${ROOT}games/index.html">← All games</a>
        <h1 class="gameHeroTitle">${g.title}</h1>
        <p class="gameHeroHook">${g.hook}</p>
        <dl class="factStrip">
          ${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}
        </dl>
        ${links.length || soon.length ? `<div class="btnRow">${links.join("")}${soon.join("")}</div>` : ""}
      </div>`;
    document.title = `${g.title} · Kaboochy`;
  });

  document.querySelectorAll("[data-game-nav]").forEach((el) => {
    const i = GAMES.findIndex((g) => g.slug === el.dataset.gameNav);
    if (i < 0) return;
    const prev = GAMES[(i - 1 + GAMES.length) % GAMES.length];
    const next = GAMES[(i + 1) % GAMES.length];
    el.className = "gameNav";
    el.innerHTML = `
      <div class="wrap gameNavInner">
        <a class="btn btnGhost" href="${ROOT}games/${prev.slug}.html">← ${prev.title}</a>
        <a class="btn btnGhost" href="${ROOT}games/index.html">All games</a>
        <a class="btn btnGhost" href="${ROOT}games/${next.slug}.html">${next.title} →</a>
      </div>`;
  });

  /* ================= SOUND (8-bit blips, off by default) ================= */
  let sfxOn = localStorage.getItem("sfx") === "on";
  let audio = null;

  function blip(freq, len = 0.05, vol = 0.035, slide = 1.5, delay = 0) {
    if (!sfxOn) return;
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const t = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(freq * slide, t + len);
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + len);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + len + 0.02);
  }

  const sfxBtn = document.querySelector(".sfxToggle");
  function showSfx() {
    if (!sfxBtn) return;
    sfxBtn.textContent = sfxOn ? "SFX ON" : "SFX OFF";
    sfxBtn.setAttribute("aria-pressed", sfxOn);
  }
  showSfx();
  if (sfxBtn) sfxBtn.addEventListener("click", () => {
    sfxOn = !sfxOn;
    localStorage.setItem("sfx", sfxOn ? "on" : "off");
    showSfx();
    //little rising jingle when it turns on
    [523, 659, 784].forEach((f, i) => blip(f, 0.07, 0.035, 1, i * 0.07));
  });

  const HOVERABLE = "a, button, .gameCard";
  let lastHover = null;
  document.addEventListener("mouseover", (e) => {
    const el = e.target.closest(HOVERABLE);
    if (el === lastHover) return;
    lastHover = el;
    if (el && el !== sfxBtn) blip(880, 0.03, 0.02, 1.2);
  });
  document.addEventListener("click", (e) => {
    const el = e.target.closest(HOVERABLE);
    if (el && el !== sfxBtn) blip(440, 0.08, 0.04, 2);
  });

  /* ================= PIXEL PAGE TRANSITIONS ================= */
  const BLOCK = 40;
  const WIPE_MS = 380;

  function makeCanvas() {
    const c = document.createElement("canvas");
    c.className = "ptCanvas";
    c.width = Math.ceil(innerWidth / BLOCK);
    c.height = Math.ceil(innerHeight / BLOCK);
    document.body.appendChild(c);
    return c;
  }

  //diagonal sweep with a little noise so it reads as pixels, not a line
  function blockOrder(cols, rows) {
    const cells = [];
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++)
        cells.push({ x, y, k: (x + y) / (cols + rows) + Math.random() * 0.35 });
    return cells.sort((a, b) => a.k - b.k);
  }

  function wipe(cover, done) {
    const c = makeCanvas();
    const g = c.getContext("2d");
    const ink = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#262420";
    const cells = blockOrder(c.width, c.height);
    g.fillStyle = ink;
    if (!cover) g.fillRect(0, 0, c.width, c.height);
    const start = performance.now();
    let drawn = 0, finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      done && done(c);
    };
    //frames can stall (hidden tab, power saving), so a timer always finishes it
    const safety = setTimeout(finish, WIPE_MS + 250);
    (function step(now) {
      if (finished) return;
      const p = Math.min(1, (now - start) / WIPE_MS);
      const target = Math.floor(p * cells.length);
      for (; drawn < target; drawn++) {
        const { x, y } = cells[drawn];
        if (cover) g.fillRect(x, y, 1, 1);
        else g.clearRect(x, y, 1, 1);
      }
      if (p < 1) requestAnimationFrame(step);
      else { clearTimeout(safety); finish(); }
    })(start);
    return c;
  }

  //entering: html.pt-in hides the page until the reveal starts
  const root = document.documentElement;
  if (root.classList.contains("pt-in")) {
    sessionStorage.removeItem("pt");
    if (reduceMotion) root.classList.remove("pt-in");
    else {
      wipe(false, (c) => c.remove());
      root.classList.remove("pt-in");
    }
  }

  //leaving: cover the screen, then go
  document.addEventListener("click", (e) => {
    if (reduceMotion || e.defaultPrevented || e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest("a[href]");
    if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
    if (a.protocol !== location.protocol || a.host !== location.host) return;
    if (a.pathname === location.pathname && a.hash) return;
    if (a.href.startsWith("mailto:")) return;
    e.preventDefault();
    sessionStorage.setItem("pt", "1");
    wipe(true, () => { location.href = a.href; });
  });

  //coming back with the browser's back button: drop any leftover cover
  addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    document.querySelectorAll(".ptCanvas").forEach((c) => c.remove());
    root.classList.remove("pt-in");
    sessionStorage.removeItem("pt");
  });

  /* ================= DINO MASCOT (follows the mouse) ================= */
  //idle: 16 frames, run: 8 frames, 32x32 each
  const dinoEl = document.createElement("div");
  dinoEl.className = "dino";
  dinoEl.setAttribute("aria-hidden", "true");
  document.body.appendChild(dinoEl);

  const SPRITES = {
    idle: { url: ROOT + "assets/greenDinoIdle1.png", frames: 16, fps: 12 },
    run:  { url: ROOT + "assets/greenDinoRun1.png",  frames: 8,  fps: 14 },
  };
  const OFFSET_X = -46; //sits left of the cursor
  const OFFSET_Y = 40;  //and below it
  const FOLLOW_SPEED = 90;
  const ARRIVE_DIST = 2;

  const dino = { x: innerWidth / 2, y: innerHeight / 2, facing: 1, state: "idle" };
  let targetX = dino.x, targetY = dino.y, hasMouse = false;
  let animTime = 0, frame = 0, last = performance.now();

  addEventListener("mousemove", (e) => {
    targetX = e.clientX + OFFSET_X;
    targetY = e.clientY + OFFSET_Y;
    hasMouse = true;
  });

  function drawDino(dt) {
    const s = SPRITES[dino.state];
    if (dinoEl.dataset.sprite !== dino.state) {
      dinoEl.dataset.sprite = dino.state;
      animTime = 0;
      frame = 0;
      dinoEl.style.backgroundImage = `url("${s.url}")`;
    }
    animTime += dt;
    while (animTime >= 1 / s.fps) {
      animTime -= 1 / s.fps;
      frame = (frame + 1) % s.frames;
    }
    const w = dinoEl.offsetWidth;
    dinoEl.style.transform = `translate(-50%, -50%) scaleX(${dino.facing})`;
    dinoEl.style.backgroundSize = `${w * s.frames}px 100%`;
    dinoEl.style.backgroundPosition = `-${frame * w}px 0`;
  }

  function tick(now) {
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    if (hasMouse) {
      const dx = targetX - dino.x, dy = targetY - dino.y;
      const dist = Math.hypot(dx, dy);
      if (dist > ARRIVE_DIST) {
        const stepLen = Math.min(dist, FOLLOW_SPEED * dt);
        dino.x += (dx / dist) * stepLen;
        dino.y += (dy / dist) * stepLen;
        dino.state = "run";
        if (Math.abs(dx) > 2) dino.facing = dx > 0 ? 1 : -1;
      } else dino.state = "idle";
      dinoEl.style.left = dino.x + "px";
      dinoEl.style.top = dino.y + "px";
      dinoEl.style.opacity = 1;
    }
    drawDino(dt);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
