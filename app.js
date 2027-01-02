const RELEASES = [
  {
    version: "RLengine 8.0",
    era: "8x",
    badge: "Release Only · Dev",
    badgeClass: "dev",
    desc: "Clean C++23 core, DX12 + DX11 + Vulkan 1.3 RHI, Obsidian Blue AAA editor, BVH Path Tracer, Gerstner Water, 500k GPU Compute Particles, Mesh Slicer, Boids 10k, Rust FFI, and Live MCP.",
    downloadUrl: null,
    downloadLabel: "Release Only",
    repoUrl: "https://github.com/idkhowtoname23/RLengine-8-status",
    repoLabel: "8.0 Status"
  },
  {
    version: "RLengine 7.2.1",
    era: "72",
    badge: "Latest Public",
    badgeClass: "latest",
    desc: "Modular Sub-Engine patch (ISubEngine / SubEngineManager) with 5 built-in sub-engines, 707 FPS at 50k entities, and Dual RHI (DX12 / DX11).",
    downloadUrl: "https://github.com/idkhowtoname23/RLengine-7.2.1/releases/download/v7.2.1/RLengine-7.2.1-Windows-x64.zip",
    downloadLabel: "Download · 12 MB",
    repoUrl: "https://github.com/idkhowtoname23/RLengine-7.2.1",
    repoLabel: "GitHub"
  },
  {
    version: "RLengine 7.2",
    era: "72",
    badge: "Stable 7.2",
    badgeClass: "latest",
    desc: "Full 7.2 release with 1M entity instancing, CI benchmarks, Dual RHI (DX12 / DX11), PBR rendering, and Lua 5.4 scripting.",
    downloadUrl: "https://github.com/idkhowtoname23/RLengine-7.2/releases/download/v7.2.0/RLengine-7.2-Windows-x64.zip",
    downloadLabel: "Download · 11.5 MB",
    repoUrl: "https://github.com/idkhowtoname23/RLengine-7.2",
    repoLabel: "GitHub"
  },
  {
    version: "RLengine 7.2 Alpha 4–5",
    era: "72",
    badge: "Pre-Release",
    badgeClass: "alpha",
    desc: "Async AssetManager, animation cross-fade, binary scene v3, and per-entity Lua ScriptComponent.",
    downloadUrl: "https://github.com/idkhowtoname23/RLengine-7.2-Alpha-4-5/releases/download/v7.2.0-alpha.4-5/RLengine-7.2-Alpha-4-5-Windows-x64.zip",
    downloadLabel: "Download · 11.4 MB",
    repoUrl: "https://github.com/idkhowtoname23/RLengine-7.2-Alpha-4-5",
    repoLabel: "GitHub"
  },
  {
    version: "RLengine 7.2 Alpha 3",
    era: "72",
    badge: "Pre-Release",
    badgeClass: "alpha",
    desc: "AssetManager, skeletal animation system, physics joints (Distance, Hinge, Fixed), and WorldEnvironment serialization.",
    downloadUrl: "https://github.com/idkhowtoname23/RLengine-7.2-Alpha-3/releases/download/v7.2.0-alpha.3/RLengine-7.2-Alpha-3-Windows-x64.zip",
    downloadLabel: "Download · 11.4 MB",
    repoUrl: "https://github.com/idkhowtoname23/RLengine-7.2-Alpha-3",
    repoLabel: "GitHub"
  },
  {
    version: "RLengine 7.2 Alpha 2",
    era: "72",
    badge: "Pre-Release",
    badgeClass: "alpha",
    desc: "Improved GPU detection and Winlator compatibility alongside early 7.2 DX12/DX11 pipeline upgrades.",
    downloadUrl: "https://github.com/idkhowtoname23/RLengine-7.2-Alpha-2/releases/download/v7.2.0-alpha.2/RLengine-7.2-Alpha-2-Windows-x64.zip",
    downloadLabel: "Download · 11.3 MB",
    repoUrl: "https://github.com/idkhowtoname23/RLengine-7.2-Alpha-2",
    repoLabel: "GitHub"
  },
  {
    version: "RLengine 7.2 Alpha 1",
    era: "72",
    badge: "Pre-Release",
    badgeClass: "alpha",
    desc: "First 7.2 alpha milestone laying the groundwork for next-gen rendering and editor tools.",
    downloadUrl: "https://github.com/idkhowtoname23/RLengine-7.2-Alpha-1/releases/download/v7.2.0-alpha.1/RLengine-7.2-Alpha-1-Windows-x64.zip",
    downloadLabel: "Download · 11.3 MB",
    repoUrl: "https://github.com/idkhowtoname23/RLengine-7.2-Alpha-1",
    repoLabel: "GitHub"
  },
  {
    version: "RLengine 7.1",
    era: "7x",
    badge: "Release",
    badgeClass: "",
    desc: "High-speed sparse-set ECS iteration achieving 782 FPS at 50k entities and 55.9 FPS at 1M entities.",
    downloadUrl: "https://github.com/idkhowtoname23/RLengine-7.1/releases/download/v7.1.0/RLengine-7.1.0-win64.zip",
    downloadLabel: "Download · 7.9 MB",
    repoUrl: "https://github.com/idkhowtoname23/RLengine-7.1",
    repoLabel: "GitHub"
  },
  {
    version: "RLengine 7.0",
    era: "7x",
    badge: "Release",
    badgeClass: "",
    desc: "Major 7th generation architecture milestone introducing modern C++23 engine subsystems.",
    downloadUrl: "https://github.com/idkhowtoname23/RLengine-7/releases/download/v7/RLengine.7.zip",
    downloadLabel: "Download · 55.3 MB",
    repoUrl: "https://github.com/idkhowtoname23/RLengine-7",
    repoLabel: "GitHub"
  },
  {
    version: "RLengine 6.5",
    era: "classic",
    badge: "Classic",
    badgeClass: "",
    desc: "Refined 6.x generation with expanded rendering and scene tooling.",
    downloadUrl: "https://github.com/idkhowtoname23/RLengine-6.5/releases/download/v6.5/RLengine.6.5.zip",
    downloadLabel: "Download · 66.2 MB",
    repoUrl: "https://github.com/idkhowtoname23/RLengine-6.5",
    repoLabel: "GitHub"
  },
  {
    version: "RLengine 6.0",
    era: "classic",
    badge: "Classic",
    badgeClass: "",
    desc: "Sixth generation milestone advancing 3D rendering and core engine structure.",
    downloadUrl: "https://github.com/idkhowtoname23/RLengine-6.0/releases/download/v6/RLengine.6.zip",
    downloadLabel: "Download · 49.8 MB",
    repoUrl: "https://github.com/idkhowtoname23/RLengine-6.0",
    repoLabel: "GitHub"
  },
  {
    version: "RLengine 5.0",
    era: "classic",
    badge: "Classic",
    badgeClass: "",
    desc: "Fifth generation release bridging early prototypes into structured 3D engine design.",
    downloadUrl: "https://github.com/idkhowtoname23/RLengine-5.0/archive/refs/heads/main.zip",
    downloadLabel: "Download .ZIP",
    repoUrl: "https://github.com/idkhowtoname23/RLengine-5.0",
    repoLabel: "GitHub"
  },
  {
    version: "RLengine 4.5",
    era: "classic",
    badge: "Classic",
    badgeClass: "",
    desc: "Mid-generation 4.x update with expanded features and stability improvements.",
    downloadUrl: "https://github.com/idkhowtoname23/RLengine-4.5/archive/refs/heads/main.zip",
    downloadLabel: "Download .ZIP",
    repoUrl: "https://github.com/idkhowtoname23/RLengine-4.5",
    repoLabel: "GitHub"
  },
  {
    version: "RLengine 4.0",
    era: "classic",
    badge: "Classic",
    badgeClass: "",
    desc: "Fourth generation RLengine milestone.",
    downloadUrl: "https://github.com/idkhowtoname23/RLengine-4/archive/refs/heads/main.zip",
    downloadLabel: "Download .ZIP",
    repoUrl: "https://github.com/idkhowtoname23/RLengine-4",
    repoLabel: "GitHub"
  },
  {
    version: "RLengine 3.0",
    era: "classic",
    badge: "Classic",
    badgeClass: "",
    desc: "Third generation RLengine milestone.",
    downloadUrl: "https://github.com/idkhowtoname23/RLengine-3/archive/refs/heads/main.zip",
    downloadLabel: "Download .ZIP",
    repoUrl: "https://github.com/idkhowtoname23/RLengine-3",
    repoLabel: "GitHub"
  },
  {
    version: "RLengine 2.5",
    era: "classic",
    badge: "Classic",
    badgeClass: "",
    desc: "Iterative 2.x release expanding on early 3D/2D capabilities.",
    downloadUrl: "https://github.com/idkhowtoname23/RLengine-2.5/archive/refs/heads/main.zip",
    downloadLabel: "Download .ZIP",
    repoUrl: "https://github.com/idkhowtoname23/RLengine-2.5",
    repoLabel: "GitHub"
  },
  {
    version: "RLengine 2.0",
    era: "classic",
    badge: "Classic",
    badgeClass: "",
    desc: "Second generation RLengine release.",
    downloadUrl: "https://github.com/idkhowtoname23/RLengine-2/archive/refs/heads/main.zip",
    downloadLabel: "Download .ZIP",
    repoUrl: "https://github.com/idkhowtoname23/RLengine-2",
    repoLabel: "GitHub"
  },
  {
    version: "RLengine 1.5",
    era: "classic",
    badge: "Classic",
    badgeClass: "",
    desc: "Early 1.x evolution of RLengine.",
    downloadUrl: "https://github.com/idkhowtoname23/RLengine-1.5/archive/refs/heads/main.zip",
    downloadLabel: "Download .ZIP",
    repoUrl: "https://github.com/idkhowtoname23/RLengine-1.5",
    repoLabel: "GitHub"
  },
  {
    version: "RLengine 1.0 (2D)",
    era: "classic",
    badge: "Origins",
    badgeClass: "",
    desc: "Where it all began: the original 2D RLengine release.",
    downloadUrl: "https://github.com/idkhowtoname23/RLengine-1.0-2D-/archive/refs/heads/main.zip",
    downloadLabel: "Download .ZIP",
    repoUrl: "https://github.com/idkhowtoname23/RLengine-1.0-2D-",
    repoLabel: "GitHub"
  }
];

const BENCHMARK_DATA = {
  "50k": [
    { ver: "RLengine 7.0", method: "Live Window", fps: 79.67, ms: "12.525 ms", cls: "" },
    { ver: "RLengine 7.1", method: "Live Window", fps: 782.53, ms: "1.283 ms", cls: "" },
    { ver: "RLengine 7.2", method: "Smoke Bench", fps: 506.86, ms: "1.973 ms", cls: "" },
    { ver: "RLengine 7.2.1", method: "Live + 5 Sub-Engines", fps: 707.33, ms: "1.415 ms", cls: "current" },
    { ver: "RLengine 8.0 Pre-HDR/IBL", method: "Median · 1,314 drawn (9 Sub-Engines)", fps: 838.18, ms: "1.193 ms", cls: "nextgen" },
    { ver: "RLengine 8.0 Full", method: "3-Run Median · Linear HDR + Skybox", fps: 412.26, ms: "2.426 ms", cls: "top" }
  ],
  "100k": [
    { ver: "RLengine 7.0", method: "Live Window", fps: 40.79, ms: "24.566 ms", cls: "" },
    { ver: "RLengine 7.1", method: "Live Window", fps: 475.27, ms: "2.107 ms", cls: "" },
    { ver: "RLengine 7.2", method: "Smoke Bench", fps: 325.46, ms: "3.073 ms", cls: "" },
    { ver: "RLengine 7.2.1", method: "Live + 5 Sub-Engines", fps: 416.64, ms: "2.406 ms", cls: "current" },
    { ver: "RLengine 8.0 Pre-HDR/IBL", method: "Median · 1,080 drawn (9 Sub-Engines)", fps: 788.09, ms: "1.269 ms", cls: "nextgen" },
    { ver: "RLengine 8.0 Full", method: "3-Run Median · Linear HDR + Skybox", fps: 394.97, ms: "2.532 ms", cls: "top" }
  ],
  "1m": [
    { ver: "RLengine 7.0", method: "Live Window", fps: 4.55, ms: "221.278 ms", cls: "" },
    { ver: "RLengine 7.1", method: "Live Window", fps: 55.92, ms: "18.007 ms", cls: "" },
    { ver: "RLengine 7.2", method: "Smoke Bench", fps: 46.80, ms: "21.367 ms", cls: "" },
    { ver: "RLengine 7.2.1", method: "Live + 5 Sub-Engines", fps: 41.70, ms: "24.212 ms", cls: "current" },
    { ver: "RLengine 8.0 Pre-HDR/IBL", method: "Median · 2,295 drawn (9 Sub-Engines)", fps: 509.84, ms: "1.961 ms", cls: "nextgen" },
    { ver: "RLengine 8.0 Full", method: "3-Run Median · Linear HDR + Skybox", fps: 276.74, ms: "3.613 ms", cls: "top" }
  ]
};

const QUICKSTART_SNIPPETS = {
  build: `git clone https://github.com/idkhowtoname23/RLengine-7.2.1.git
cd RLengine-7.2.1
cmake -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build --config Release --parallel`,
  bench: `.\\build\\bin\\Release\\RLengine7.2.exe --stress-test 50000 --smoke-test 120
.\\build\\bin\\Release\\RLengine7.2.exe --stress-test 100000 --smoke-test 120
.\\build\\bin\\Release\\RLengine7.2.exe --stress-test 1000000 --smoke-test 30`,
  mcp: `python tools/rlengine_mcp.py
# Connects to RLengine 8.0 embedded bridge on 127.0.0.1:7842
# Exposes 17 live editor tools (scene, world gen, boids, raytrace, lua)`
};

const liveRepoMeta = new Map();

function extractRepoName(url) {
  if (!url) return null;
  const parts = url.split("github.com/idkhowtoname23/");
  if (parts.length < 2) return null;
  return parts[1].replace(/\/.*$/, "").toLowerCase();
}

function renderReleases(filter = "all", query = "") {
  const grid = document.getElementById("releases-grid");
  const q = query.trim().toLowerCase();
  const filtered = RELEASES.filter((item) => {
    const matchEra = filter === "all" || item.era === filter;
    const matchQuery =
      !q ||
      item.version.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.badge.toLowerCase().includes(q);
    return matchEra && matchQuery;
  });

  grid.innerHTML = filtered
    .map((item) => {
      const dlBtn = item.downloadUrl
        ? `<a href="${item.downloadUrl}" class="btn btn-accent">${item.downloadLabel}</a>`
        : `<span class="btn btn-outline" style="opacity:0.65;cursor:default;">${item.downloadLabel}</span>`;
      const repoKey = extractRepoName(item.repoUrl);
      const meta = repoKey ? liveRepoMeta.get(repoKey) : null;
      const metaHtml = meta && meta.stars > 0
        ? `<div class="release-meta">${meta.stars} stars</div>`
        : "";
      return `
        <article class="release-card">
          <div>
            <div class="release-top">
              <span class="release-ver">${item.version}</span>
              <span class="tag ${item.badgeClass}">${item.badge}</span>
            </div>
            <p class="release-desc">${item.desc}</p>
            ${metaHtml}
          </div>
          <div class="release-actions">
            ${dlBtn}
            <a href="${item.repoUrl}" target="_blank" rel="noopener" class="btn btn-outline">${item.repoLabel}</a>
          </div>
        </article>
      `;
    })
    .join("");
}

function initBenchmarks() {
  const container = document.getElementById("bench-bars");
  if (!container) return;

  function draw(key) {
    const rows = BENCHMARK_DATA[key] || [];
    const maxFps = Math.max(...rows.map((r) => r.fps), 1);
    container.innerHTML = rows
      .map(
        (r) => `
          <div class="bench-row">
            <div class="bench-ver">
              <strong>${r.ver}</strong>
              <span>${r.method}</span>
            </div>
            <div class="bench-track">
              <div class="bench-fill ${r.cls}" data-width="${((r.fps / maxFps) * 100).toFixed(1)}%"></div>
            </div>
            <div class="bench-metric">
              ${r.fps.toFixed(2)} FPS
              <span>${r.ms} / frame</span>
            </div>
          </div>
        `
      )
      .join("");

    requestAnimationFrame(() => {
      container.querySelectorAll(".bench-fill").forEach((bar) => {
        bar.style.width = bar.dataset.width || "0%";
      });
    });
  }

  document.querySelectorAll(".bench-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".bench-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      draw(btn.dataset.bench);
    });
  });

  draw("50k");
}

function initQuickStart() {
  const codeEl = document.getElementById("qs-code");
  const copyBtn = document.getElementById("qs-copy");
  if (!codeEl || !copyBtn) return;

  let activeKey = "build";
  codeEl.textContent = QUICKSTART_SNIPPETS[activeKey];

  document.querySelectorAll(".qs-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".qs-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      activeKey = tab.dataset.qs || "build";
      codeEl.textContent = QUICKSTART_SNIPPETS[activeKey] || "";
      copyBtn.textContent = "Copy";
    });
  });

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(QUICKSTART_SNIPPETS[activeKey] || "");
      copyBtn.textContent = "Copied!";
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 1600);
    } catch {
      copyBtn.textContent = "Select & Ctrl+C";
    }
  });
}

function initMobileMenu() {
  const btn = document.getElementById("menu-toggle");
  const nav = document.getElementById("mobile-nav");
  if (!btn || !nav) return;

  btn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    btn.classList.toggle("open", isOpen);
    btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      btn.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    });
  });
}

async function fetchGitHubStats() {
  try {
    const res = await fetch("https://api.github.com/users/idkhowtoname23/repos?per_page=100");
    if (!res.ok) return;
    const repos = await res.json();
    if (!Array.isArray(repos)) return;

    let rlRepos = 0;
    let totalStars = 0;
    repos.forEach((r) => {
      if (!r || !r.name) return;
      const lower = String(r.name).toLowerCase();
      if (lower.startsWith("rlengine")) {
        rlRepos++;
        totalStars += Number(r.stargazers_count || 0);
      }
      liveRepoMeta.set(lower, {
        stars: Number(r.stargazers_count || 0)
      });
    });

    const statsEl = document.getElementById("repo-live-stats");
    if (statsEl && rlRepos > 0) {
      const starsPart = totalStars > 0 ? ` · ${totalStars} stars` : "";
      statsEl.textContent = `Live GitHub: ${rlRepos} RLengine repos${starsPart}`;
    }

    const activeFilter = document.querySelector(".pill-filter.active")?.dataset.filter || "all";
    const searchVal = document.getElementById("version-search")?.value || "";
    renderReleases(activeFilter, searchVal);
  } catch {
  }
}

function initFilters() {
  let activeFilter = "all";
  const searchEl = document.getElementById("version-search");

  document.querySelectorAll(".pill-filter").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".pill-filter").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeFilter = chip.dataset.filter;
      renderReleases(activeFilter, searchEl.value);
    });
  });

  searchEl.addEventListener("input", () => {
    renderReleases(activeFilter, searchEl.value);
  });

  renderReleases();
}

function initTabs() {
  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-pane").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    });
  });
}

function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = Number(entry.target.dataset.delay || 0);
          setTimeout(() => entry.target.classList.add("visible"), delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function initCounters() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.target || 0);
        const suffix = el.dataset.suffix || "";
        const duration = 1200;
        const start = performance.now();

        function tick(now) {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          const current = Math.round(target * eased);
          el.textContent = current.toLocaleString("en-US") + suffix;
          if (t < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
        observer.unobserve(el);
      });
    },
    { threshold: 0.35 }
  );

  document.querySelectorAll(".stat-val").forEach((el) => observer.observe(el));
}

function initShowcaseTilt() {
  const card = document.getElementById("tilt-card");
  if (!card) return;
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `rotateY(${nx * 5}deg) rotateX(${-ny * 4}deg)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}

function initOrganicCanvas() {
  const canvas = document.getElementById("bg-canvas");
  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  let t = 0;
  function frame() {
    t += 0.005;
    ctx.clearRect(0, 0, w, h);

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.strokeStyle = i === 0
        ? (isDark ? "rgba(239, 100, 60, 0.13)" : "rgba(224, 79, 38, 0.08)")
        : (isDark ? "rgba(243, 241, 236, 0.06)" : "rgba(21, 21, 19, 0.05)");
      ctx.lineWidth = 1.4;
      const baseY = h * (0.22 + i * 0.2);
      for (let x = 0; x <= w; x += 28) {
        const y = baseY + Math.sin(x * 0.003 + t + i * 1.4) * 32 + Math.cos(x * 0.0015 - t * 0.7) * 18;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    requestAnimationFrame(frame);
  }
  frame();
}

function initThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  const iconEl = btn.querySelector(".theme-icon");
  const labelEl = btn.querySelector(".theme-label");

  function syncButton(theme) {
    if (theme === "dark") {
      if (iconEl) iconEl.innerHTML = "&#9728;";
      if (labelEl) labelEl.textContent = "Light";
      btn.setAttribute("aria-pressed", "true");
    } else {
      if (iconEl) iconEl.innerHTML = "&#9790;";
      if (labelEl) labelEl.textContent = "Dark";
      btn.setAttribute("aria-pressed", "false");
    }
  }

  const current = document.documentElement.getAttribute("data-theme") || "light";
  syncButton(current);

  btn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("rlengine-theme", next);
    syncButton(next);
  });
}

function initNewYearCountdown() {
  const el = document.getElementById("ny-timer");
  const dlBtn = document.getElementById("ny-download-btn");
  if (!el) return;
  const targetMs = Date.parse("2026-12-31T00:00:00-08:00");
  const downloadUrl = "https://github.com/idkhowtoname23/RLengine-8-Demo-Release/releases/download/v8.0-demo-alpha/RLengine-8.0-Demo-Alpha-Windows-x64.zip";
  let unlocked = false;
  function unlockDownload() {
    if (unlocked || !dlBtn) return;
    unlocked = true;
    dlBtn.href = downloadUrl;
    dlBtn.textContent = "Download Demo Alpha · 13.08 MB";
    dlBtn.classList.remove("is-locked", "btn-dark");
    dlBtn.classList.add("btn-accent");
    dlBtn.removeAttribute("aria-disabled");
    dlBtn.removeAttribute("tabindex");
  }
  function tick() {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      el.textContent = "Demo Alpha Released — Dec 31, 2026 (00:00 PST)";
      unlockDownload();
      return;
    }
    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hrs = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const pad = (n) => String(n).padStart(2, "0");
    el.textContent = `Drops in ${days}d ${pad(hrs)}h ${pad(mins)}m ${pad(secs)}s · Dec 31, 00:00 PST`;
  }
  tick();
  setInterval(tick, 1000);
}

function initSnowEffect() {
  const canvas = document.getElementById("snow-canvas");
  const toggleBtn = document.getElementById("snow-toggle");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let enabled = localStorage.getItem("rlengine-snow") !== "off" && !prefersReduced;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let targetWind = 0;
  let currentWind = 0;
  let flakes = [];
  let rafId = 0;
  let lastTime = performance.now();

  function syncToggle() {
    document.body.classList.toggle("snow-off", !enabled);
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", enabled ? "true" : "false");
    }
  }

  function createFlake(randomY) {
    const layerRoll = Math.random();
    const layer = layerRoll < 0.55 ? 0 : (layerRoll < 0.88 ? 1 : 2);
    const radius = layer === 0 ? (0.9 + Math.random() * 1.1) : (layer === 1 ? (1.8 + Math.random() * 1.6) : (3.2 + Math.random() * 2.6));
    const speedY = layer === 0 ? (18 + Math.random() * 16) : (layer === 1 ? (36 + Math.random() * 24) : (58 + Math.random() * 34));
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -12 - Math.random() * 40,
      r: radius,
      vy: speedY,
      drift: (Math.random() - 0.5) * (layer === 2 ? 22 : 12),
      swayAmp: layer === 0 ? 10 : (layer === 1 ? 18 : 26),
      swayFreq: 0.45 + Math.random() * 0.75,
      phase: Math.random() * Math.PI * 2,
      alpha: layer === 0 ? (0.28 + Math.random() * 0.25) : (layer === 1 ? (0.48 + Math.random() * 0.28) : (0.34 + Math.random() * 0.26)),
      layer
    };
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = Math.max(55, Math.min(130, Math.round(width * 0.075)));
    if (flakes.length === 0) {
      flakes = Array.from({ length: targetCount }, () => createFlake(true));
    } else if (flakes.length < targetCount) {
      while (flakes.length < targetCount) flakes.push(createFlake(true));
    } else if (flakes.length > targetCount) {
      flakes.length = targetCount;
    }
  }

  function drawFrame(now) {
    rafId = 0;
    if (!enabled) {
      ctx.clearRect(0, 0, width, height);
      return;
    }
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    const t = now * 0.001;

    currentWind += (targetWind - currentWind) * Math.min(1, dt * 3.0);
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";

    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      const sway = Math.sin(t * f.swayFreq + f.phase) * f.swayAmp;
      const windFactor = f.layer === 0 ? 0.35 : (f.layer === 1 ? 0.7 : 1.15);
      f.y += f.vy * dt;
      f.x += (f.drift + currentWind * windFactor + sway * 0.32) * dt;

      if (f.y > height + 16) {
        flakes[i] = createFlake(false);
        continue;
      }
      if (f.x < -20) f.x = width + 18;
      else if (f.x > width + 20) f.x = -18;

      if (f.layer === 2) {
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 1.9);
        if (isDark) {
          grad.addColorStop(0, `rgba(235, 244, 255, ${(f.alpha * 0.95).toFixed(3)})`);
          grad.addColorStop(0.45, `rgba(205, 226, 255, ${(f.alpha * 0.38).toFixed(3)})`);
          grad.addColorStop(1, "rgba(205, 226, 255, 0)");
        } else {
          grad.addColorStop(0, `rgba(120, 158, 208, ${(f.alpha * 0.78).toFixed(3)})`);
          grad.addColorStop(0.5, `rgba(155, 188, 226, ${(f.alpha * 0.25).toFixed(3)})`);
          grad.addColorStop(1, "rgba(155, 188, 226, 0)");
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 1.9, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = isDark
          ? `rgba(232, 242, 255, ${f.alpha.toFixed(3)})`
          : `rgba(116, 154, 204, ${(f.alpha * 0.65).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    rafId = requestAnimationFrame(drawFrame);
  }

  function startLoop() {
    if (!enabled || rafId) return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(drawFrame);
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      enabled = !enabled;
      localStorage.setItem("rlengine-snow", enabled ? "on" : "off");
      syncToggle();
      if (enabled) {
        startLoop();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
        ctx.clearRect(0, 0, width, height);
      }
    });
  }

  window.addEventListener("mousemove", (e) => {
    const norm = (e.clientX / Math.max(1, width)) - 0.5;
    targetWind = norm * 42;
  }, { passive: true });

  window.addEventListener("resize", resize);
  resize();
  syncToggle();
  startLoop();
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileMenu();
  initOrganicCanvas();
  initSnowEffect();
  initShowcaseTilt();
  initBenchmarks();
  initQuickStart();
  initTabs();
  initFilters();
  initScrollReveal();
  initCounters();
  initNewYearCountdown();
  fetchGitHubStats();
});
