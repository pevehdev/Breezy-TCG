(function () {
  const { CARDS, FUSIONS, EL_ICON } = window.GRIMORIO_DATA;
  const FILTERS = ["Todos", "Lendária", "Épica", "Escada", "Fogo", "Água", "Pedra", "Planta", "Raio", "Vento", "Luz", "Sombra"];

  let activeFilter = "Todos";
  let searchQuery = "";
  let mode = "book";
  let currentSpread = 0;

  window.openZoom = function (img, caption) {
    document.getElementById("lbImg").src = img;
    document.getElementById("lbCaption").textContent = caption;
    document.getElementById("lightbox").classList.add("open");
  };

  function norm(s) {
    return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function getFiltered() {
    const q = norm(searchQuery.trim());
    return FUSIONS.filter(f => {
      if (activeFilter === "Lendária" && f.tier !== "legendary") return false;
      if (activeFilter === "Épica" && f.tier !== "epic") return false;
      if (activeFilter === "Escada" && f.tier !== "ladder") return false;
      if (!["Todos", "Lendária", "Épica", "Escada"].includes(activeFilter) && f.el !== activeFilter) return false;

      if (q) {
        const resName = norm(CARDS[f.result].name);
        const inPairs = f.pairs.some(([a, b]) => norm(CARDS[a].name).includes(q) || norm(CARDS[b].name).includes(q));
        if (!resName.includes(q) && !inPairs && !norm(f.el).includes(q)) return false;
      }
      return true;
    });
  }

  function renderEntryHTML(f) {
    const res = CARDS[f.result];
    const rows = f.pairs.map(([aId, bId]) => {
      const a = CARDS[aId];
      const b = CARDS[bId];
      return `
        <div class="recipe-row">
          <div class="card-mini" onclick="openZoom('${a.img}', '${a.name} (${a.el})')">
            <img src="${a.img}" alt="${a.name}" loading="lazy">
            <div class="cname">${a.name}</div>
          </div>
          <div class="op-symbol">+</div>
          <div class="card-mini" onclick="openZoom('${b.img}', '${b.name} (${b.el})')">
            <img src="${b.img}" alt="${b.name}" loading="lazy">
            <div class="cname">${b.name}</div>
          </div>
          <div class="op-symbol arrow">➔</div>
          <div class="card-mini result" onclick="openZoom('${res.img}', '${res.name} — ${f.stats}')">
            <img src="${res.img}" alt="${res.name}" loading="lazy">
            <div class="cname">${res.name}</div>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="fusion-entry">
        <div class="entry-head">
          <div class="entry-title">${EL_ICON[f.el] || "✨"} ${res.name}</div>
          <div class="badges">
            <span class="badge ${f.tier}">${f.tierLabel}</span>
            <span class="badge stats">${f.stats}</span>
          </div>
        </div>
        <div class="recipes-list">${rows}</div>
      </div>
    `;
  }

  function render() {
    const list = getFiltered();
    const bookContainer = document.getElementById("bookContainer");
    const gridContainer = document.getElementById("gridContainer");

    gridContainer.innerHTML = list.length
      ? list.map(renderEntryHTML).join("")
      : `<div class="empty-state">Nenhuma fusão encontrada para esse filtro.</div>`;

    if (mode === "grid") {
      bookContainer.style.display = "none";
      gridContainer.style.display = "grid";
      return;
    }

    bookContainer.style.display = "block";
    gridContainer.style.display = "none";

    const totalSpreads = Math.max(1, Math.ceil(list.length / 2));
    if (currentSpread >= totalSpreads) currentSpread = totalSpreads - 1;
    if (currentSpread < 0) currentSpread = 0;

    const leftEntry = list[currentSpread * 2];
    const rightEntry = list[currentSpread * 2 + 1];
    const pLeftNum = currentSpread * 2 + 1;
    const pRightNum = currentSpread * 2 + 2;

    const spreadEl = document.getElementById("bookSpread");
    if (!list.length) {
      spreadEl.innerHTML = `<div class="empty-state">Nenhuma fusão encontrada para "${searchQuery}".</div>`;
    } else {
      spreadEl.innerHTML = `
        <div class="book-page">
          <div>
            <div class="page-header">
              <span>GRIMÓRIO DE FUSÕES</span>
              <span>${leftEntry ? (EL_ICON[leftEntry.el] + " " + leftEntry.el) : ""}</span>
            </div>
            <div class="page-entries">
              ${leftEntry ? renderEntryHTML(leftEntry) : ""}
            </div>
          </div>
          <div class="page-footer">— Página ${pLeftNum} —</div>
        </div>
        <div class="book-page">
          <div>
            <div class="page-header">
              <span>${rightEntry ? (EL_ICON[rightEntry.el] + " " + rightEntry.el) : "FIM DO CAPÍTULO"}</span>
              <span>BREEZY TCG</span>
            </div>
            <div class="page-entries">
              ${rightEntry ? renderEntryHTML(rightEntry) : '<div class="empty-state" style="padding:120px 20px;">✨ Fim das fusões deste filtro!</div>'}
            </div>
          </div>
          <div class="page-footer">— Página ${pRightNum} —</div>
        </div>
      `;
    }

    document.getElementById("pageIndicator").textContent = `Folha ${currentSpread + 1} / ${totalSpreads} (${list.length} fusões)`;
    document.getElementById("prevSpread").disabled = currentSpread <= 0;
    document.getElementById("nextSpread").disabled = currentSpread >= totalSpreads - 1;
  }

  function renderFilters() {
    const bar = document.getElementById("filterBar");
    bar.innerHTML = FILTERS.map(f => {
      const icon = EL_ICON[f] ? EL_ICON[f] + " " : (f === "Lendária" ? "⭐ " : f === "Épica" ? "💜 " : f === "Escada" ? "🪜 " : "📖 ");
      return `<button class="pill ${activeFilter === f ? 'active' : ''}" onclick="setFilter('${f}')">${icon}${f}</button>`;
    }).join("");
  }

  window.setFilter = function (f) {
    activeFilter = f;
    currentSpread = 0;
    renderFilters();
    render();
  };

  document.getElementById("searchInput").addEventListener("input", e => {
    searchQuery = e.target.value;
    currentSpread = 0;
    render();
  });

  document.getElementById("prevSpread").addEventListener("click", () => { currentSpread--; render(); });
  document.getElementById("nextSpread").addEventListener("click", () => { currentSpread++; render(); });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") document.getElementById("lightbox").classList.remove("open");
    if (mode !== "book") return;
    if (e.key === "ArrowLeft") { currentSpread--; render(); }
    if (e.key === "ArrowRight") { currentSpread++; render(); }
  });

  document.getElementById("btnBookMode").addEventListener("click", () => {
    mode = "book";
    document.getElementById("btnBookMode").classList.add("active");
    document.getElementById("btnGridMode").classList.remove("active");
    render();
  });

  document.getElementById("btnGridMode").addEventListener("click", () => {
    mode = "grid";
    document.getElementById("btnGridMode").classList.add("active");
    document.getElementById("btnBookMode").classList.remove("active");
    render();
  });

  document.getElementById("btnPrint").addEventListener("click", () => window.print());

  renderFilters();
  render();
})();
