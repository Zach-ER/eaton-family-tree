// ============================================================================
// THE EATON WATERSHED — GUIDED CAMERA ENGINE, RIVER RENDERER & FREE EXPLORE
// ============================================================================

(function () {
  const DATA = window.EATON_WATERSHED;
  const SVG_NS = "http://www.w3.org/2000/svg";

  // DOM refs
  const viewport     = document.getElementById("canvasViewport");
  const worldGroup   = document.getElementById("worldGroup");
  const erasLayer    = document.getElementById("erasLayer");
  const streamsLayer = document.getElementById("streamsLayer");
  const nodesLayer   = document.getElementById("nodesLayer");

  const phasePill    = document.getElementById("phasePill");
  const storyCard    = document.getElementById("storyCard");
  const dirBadge     = document.getElementById("dirBadge");
  const eraTag       = document.getElementById("eraTag");
  const confBadge    = document.getElementById("confBadge");
  const storyTitle   = document.getElementById("storyTitle");
  const storySub     = document.getElementById("storySubtitle");
  const storyBody    = document.getElementById("storyBody");
  const stepReadout  = document.getElementById("stepReadout");
  const btnPrev      = document.getElementById("btnPrev");
  const btnNext      = document.getElementById("btnNext");
  const btnOverview  = document.getElementById("btnOverview");
  const btnAutoPlay  = document.getElementById("btnAutoPlay");
  const btnToggleCard= document.getElementById("btnToggleCard");
  const dockTrack    = document.getElementById("dockTrack");
  const zoomPct      = document.getElementById("zoomPct");

  const geoCard      = document.getElementById("geoCard");
  const geoLabel     = document.getElementById("geoLabel");
  const geoBeacon    = document.getElementById("geoBeaconLayer");
  const btnGeoExpand = document.getElementById("btnGeoExpand");
  const btnGeoCollapse = document.getElementById("btnGeoCollapse");

  const vaultModal   = document.getElementById("vaultModal");
  const vaultLegend  = document.getElementById("vaultLegend");
  const vaultSearch  = document.getElementById("vaultSearch");
  const vaultFilters = document.getElementById("vaultFilters");
  const vaultTable   = document.getElementById("vaultTableBody");
  const vaultGallery = document.getElementById("vaultGallery");

  const lightbox     = document.getElementById("lightbox");
  const lbImg        = document.getElementById("lbImg");
  const lbTitle      = document.getElementById("lbTitle");
  const lbCite       = document.getElementById("lbCite");
  const lbCaption    = document.getElementById("lbCaptionText");
  const lbConfBadge  = document.getElementById("lbConfBadge");
  const lbStage      = document.getElementById("lbStage");
  const lbZoom       = document.getElementById("lbZoom");
  const lbZoomIn     = document.getElementById("lbZoomIn");
  const lbZoomOut    = document.getElementById("lbZoomOut");

  // App state
  const state = {
    stopIdx: 0,
    camX: 1640,
    camY: 2875,
    zoom: 0.85,
    renderX: 1640,
    renderY: 2875,
    renderZoom: 0.85,
    rafId: null,
    cardHidden: false,
    autoTimer: null,
    pointerDown: false,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragCamX: 0,
    dragCamY: 0,
    vaultFilter: "all",
    // Focus state for directly clicked map medallions
    selectedNodeId: null,
    plateList: Object.values(DATA.plates),
    lbIndex: 0,
    lbScale: 1,
    lbPanX: 0,
    lbPanY: 0,
    lbDragging: false,
    lbDragStartX: 0,
    lbDragStartY: 0,
    lbDragMoved: false
  };

  // Smart per-node label placement to guarantee zero text overlaps
  const LABEL_POS = {
    n_white_eng:     "left",
    n_gawkroger:     "top",
    n_eaton_eng:     "bottom",
    n_somerset:      "top",
    n_london:        "bottom",
    n_kimball:       "bottom",
    n_ingersoll_eng: "top",
    n_elderwhite:    "top",
    n_prescott_sr:   "top",
    n_sheldon_me:    "right",
    n_dane_eng:      "top",
    n_johneaton:     "bottom",
    n_ri_founders:   "left",
    n_mayflower2:    "left",
    n_mackworth:     "right",
    n_jonas:         "right",
    n_payzant_caen:  "top",
    n_jabez:         "left",
    n_dane:          "left",
    n_ephraim:       "bottom",
    n_longley:       "right",
    n_deborah_e:     "left",
    n_payzant:       "right",
    n_ruth_origins:  "top",
    n_lurvey:        "right",
    n_salem_merge:   "left",
    n_ns_delta:      "left",
    n_joseph:        "left",
    n_civilwar:      "right",
    n_hoyt_brown:    "left",
    n_ruth_celtic:   "right",
    n_ruth_open:     "top",
    n_1925:          "left",
    n_wink_ruth:     "left",
    n_sisters:       "right",
    f_dickinson:     "right",
    f_arnold:        "right",
    f_prescott:      "bottom",
    f_greene:        "bottom",
    f_susannah:      "bottom",
    f_lydia:         "bottom",
    f_pugwash:       "right"
  };

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  // ==================== BUILD SVG WATERSHED ====================
  function renderWatershed() {
    // 1. Era horizontal strata bands
    DATA.eras.forEach((era) => {
      const g = svgEl("g", { class: "era-band" });
      g.appendChild(svgEl("line", {
        x1: 60, y1: era.y, x2: 2340, y2: era.y,
        class: "era-band-line"
      }));
      const yr = svgEl("text", { x: 86, y: era.y + 44, class: "era-band-year" });
      yr.textContent = era.label;
      g.appendChild(yr);

      const nm = svgEl("text", { x: 86, y: era.y + 66, class: "era-band-name" });
      nm.textContent = era.name;
      g.appendChild(nm);

      const sb = svgEl("text", { x: 86, y: era.y + 84, class: "era-band-sub" });
      sb.textContent = era.sub;
      g.appendChild(sb);

      erasLayer.appendChild(g);
    });

    // 2. River streams (hand-tinted watercolor wash + crisp engraved core — zero blur filters for 60fps!)
    DATA.streams.forEach((s) => {
      const g = svgEl("g", { class: "stream-group", "data-stream": s.id });

      g.appendChild(svgEl("path", {
        d: s.d,
        stroke: s.color,
        "stroke-width": s.width * 2.2,
        class: "stream-wash"
      }));

      const coreCls = "stream-core" + (s.kind === "fork" ? " is-fork" : s.kind === "open" ? " is-open" : "");
      g.appendChild(svgEl("path", {
        d: s.d,
        stroke: s.color,
        "stroke-width": s.width,
        class: coreCls
      }));

      streamsLayer.appendChild(g);
    });

    // 3. Interactive clickable engraved medallions + parchment labels
    DATA.nodes.forEach((n) => {
      const g = svgEl("g", {
        class: "node-group",
        "data-node": n.id,
        tabindex: "0",
        role: "button",
        "aria-label": `${n.label} (${n.year})`
      });

      // Crisp focus halo ring (static CSS scale — zero infinite GPU repaints!)
      g.appendChild(svgEl("circle", {
        cx: n.x, cy: n.y, r: n.r + 8,
        stroke: n.color,
        class: "node-focus-ring"
      }));

      // Outer engraved ring for special node kinds
      if (n.kind === "home" || n.kind === "delta" || n.kind === "fork" || n.kind === "war") {
        g.appendChild(svgEl("circle", {
          cx: n.x, cy: n.y, r: n.r + 5,
          fill: "none",
          stroke: n.color,
          "stroke-width": n.kind === "home" ? 2.2 : 1.5,
          "stroke-dasharray": n.kind === "fork" ? "4 3" : "none",
          opacity: 0.8
        }));
      }

      // Main wax-seal / engraved disc
      const disc = svgEl("circle", {
        cx: n.x, cy: n.y, r: n.r,
        fill: n.kind === "open" ? "#faf3e3" : n.color,
        stroke: n.kind === "open" ? n.color : "#faf3e3",
        "stroke-width": n.kind === "open" ? 2.6 : 2.2,
        "stroke-dasharray": n.kind === "open" ? "4 3" : "none",
        class: "node-disc"
      });
      g.appendChild(disc);

      // Inner emblem dot or icon
      const iconText =
        n.kind === "home" ? "★" :
        n.kind === "war"  ? "✦" :
        n.kind === "fork" ? "↗" :
        n.kind === "open" ? "?" :
        n.kind === "seed" ? "◆" : "";

      if (iconText) {
        const ic = svgEl("text", {
          x: n.x,
          y: n.y + (n.kind === "home" ? 6 : 4.5),
          "text-anchor": "middle",
          "font-size": n.kind === "home" ? 18 : 12.5,
          "font-weight": "700",
          fill: n.kind === "open" ? n.color : "#faf3e3",
          "pointer-events": "none"
        });
        ic.textContent = iconText;
        g.appendChild(ic);
      }

      // Compute clean frosted label card around the node (exact measured text width after mount!)
      const align = LABEL_POS[n.id] || "right";
      const approxW = Math.max(156, Math.max(n.year.length * 7.2, n.label.length * 8.6, n.sub.length * 6.3) + 26);
      const boxH = 52;
      const calcBox = (w) => {
        let bx = n.x + n.r + 14;
        let by = n.y - boxH / 2;
        if (align === "left") {
          bx = n.x - n.r - 14 - w;
        } else if (align === "top") {
          bx = n.x - w / 2;
          by = n.y - n.r - 14 - boxH;
        } else if (align === "bottom") {
          bx = n.x - w / 2;
          by = n.y + n.r + 14;
        }
        return { bx, by };
      };
      const initBox = calcBox(approxW);

      const bgRect = svgEl("rect", {
        x: initBox.bx, y: initBox.by, width: approxW, height: boxH,
        class: "node-label-bg"
      });
      g.appendChild(bgRect);

      const tYear = svgEl("text", { x: initBox.bx + 10, y: initBox.by + 15, fill: n.color, class: "node-year" });
      tYear.textContent = n.year;
      g.appendChild(tYear);

      const tName = svgEl("text", { x: initBox.bx + 10, y: initBox.by + 31, class: "node-title" });
      tName.textContent = n.label;
      g.appendChild(tName);

      const tSub = svgEl("text", { x: initBox.bx + 10, y: initBox.by + 44, class: "node-sub" });
      tSub.textContent = n.sub;
      g.appendChild(tSub);

      // Click or Enter inspects THIS specific medallion immediately & opens its spotlight!
      const onActivate = (e) => {
        e.stopPropagation();
        stopAutoPlay();
        inspectNode(n);
      };
      g.addEventListener("click", onActivate);
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onActivate(e);
        }
      });

      nodesLayer.appendChild(g);

      // Measure actual rendered SVG text widths so no pill ever clips or crowds its border
      try {
        const measured = Math.max(
          tYear.getComputedTextLength(),
          tName.getComputedTextLength(),
          tSub.getComputedTextLength()
        );
        if (measured > 0) {
          const finalW = Math.max(152, Math.ceil(measured + 24));
          const finalBox = calcBox(finalW);
          bgRect.setAttribute("x", String(finalBox.bx));
          bgRect.setAttribute("y", String(finalBox.by));
          bgRect.setAttribute("width", String(finalW));
          tYear.setAttribute("x", String(finalBox.bx + 11));
          tName.setAttribute("x", String(finalBox.bx + 11));
          tSub.setAttribute("x", String(finalBox.bx + 11));
        }
      } catch (_) {}
    });
  }

  // ==================== CAMERA ENGINE ====================
  function getVisibleCenter() {
    const availW = viewport.clientWidth || window.innerWidth;
    const availH = viewport.clientHeight || (window.innerHeight - 54);
    return {
      cx: availW / 2,
      cy: availH / 2,
      availW,
      availH
    };
  }

  function renderCameraTransform(x, y, z) {
    const { cx, cy } = getVisibleCenter();
    const tx = cx - x * z;
    const ty = cy - y * z;
    worldGroup.setAttribute("transform", `translate(${tx.toFixed(1)}, ${ty.toFixed(1)}) scale(${z.toFixed(4)})`);
    zoomPct.textContent = `${Math.round(z * 100)}%`;
  }

  function applyCamera(animate = true) {
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    if (!animate) {
      state.renderX = state.camX;
      state.renderY = state.camY;
      state.renderZoom = state.zoom;
      renderCameraTransform(state.renderX, state.renderY, state.renderZoom);
      return;
    }
    const sx = state.renderX, sy = state.renderY, sz = state.renderZoom;
    const ex = state.camX, ey = state.camY, ez = state.zoom;
    const start = performance.now();
    const dur = 460;

    function tick(now) {
      const t = Math.min(1, (now - start) / dur);
      const ease = 1 - Math.pow(1 - t, 3);
      state.renderX = sx + (ex - sx) * ease;
      state.renderY = sy + (ey - sy) * ease;
      state.renderZoom = sz + (ez - sz) * ease;
      renderCameraTransform(state.renderX, state.renderY, state.renderZoom);
      if (t < 1) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        state.rafId = null;
      }
    }
    state.rafId = requestAnimationFrame(tick);
  }

  function flyToStopCamera(stop, animate = true) {
    const { availW, availH } = getVisibleCenter();
    let targetZoom = stop.camera.zoom;

    // On Bird's-Eye Overview, fit the whole 2400x3200 chart cleanly in the open canvas
    if (stop.dir === "overview") {
      const fitW = (availW - 84) / DATA.world.width;
      const fitH = (availH - 96) / DATA.world.height;
      targetZoom = Math.max(0.15, Math.min(0.45, Math.min(fitW, fitH)));
    } else if (availW < 760) {
      // Slightly zoom out on narrower screens so nearby context stays visible
      targetZoom = Math.max(0.55, targetZoom * 0.82);
    }

    state.camX = stop.camera.x;
    state.camY = stop.camera.y;
    state.zoom = targetZoom;
    applyCamera(animate);
  }

  // ==================== SYNCED ANTIQUE MINI-MAP ====================
  function updateGeoMiniMap(geoKey) {
    const pin = DATA.geoPins[geoKey] || DATA.geoPins.atlantic;
    geoLabel.textContent = pin.label;
    geoBeacon.innerHTML = "";

    const ring  = svgEl("circle", { cx: pin.x, cy: pin.y, r: 22, fill: "rgba(158, 36, 49, 0.18)", stroke: "#9e2431", "stroke-width": 3, "stroke-dasharray": "5 4" });
    const outer = svgEl("circle", { cx: pin.x, cy: pin.y, r: 11, fill: "#9e2431", stroke: "#faf3e3", "stroke-width": 3.5 });
    const core  = svgEl("circle", { cx: pin.x, cy: pin.y, r: 4, fill: "#faf3e3" });

    geoBeacon.appendChild(ring);
    geoBeacon.appendChild(outer);
    geoBeacon.appendChild(core);
  }

  // ==================== STORY CARD & FOCUS RENDERING ====================
  const DIR_LABELS = {
    start:    "⌂ Start at Home",
    up:       "↑ Going Back in Time",
    summit:   "★ Oldest Documented Roots",
    overview: "✦ Full 500-Year View",
    down:     "↓ American History",
    fork:     "↘ History & Cousin Branch",
    home:     "⌂ Back Home"
  };

  function getNextButtonLabel(idx) {
    if (idx === 0) return "Go Back in Time ↑";
    if (idx >= 1 && idx <= 3) return "Further Back ↑";
    if (idx === 4) return "See Full Chart ✦";
    if (idx === 5) return "Start History Tour ↓";
    if (idx >= 6 && idx <= 14) return "Next Era ↓";
    if (idx === 15) return "Back Home ⌂";
    return "↺ Start Over";
  }

  function renderConfBadge(el, confKey) {
    const info = DATA.confidenceLevels[confKey] || DATA.confidenceLevels.verified;
    el.className = `conf-badge ${info.cls}`;
    el.textContent = info.label;
    el.title = info.tip;
  }

  function applyStopFocus(stop) {
    const showAll = !stop.focusStreams || stop.focusStreams.length === 0;
    const focusStreamSet = new Set(stop.focusStreams || []);
    const focusNodeSet = new Set(stop.focusNodes || []);

    streamsLayer.querySelectorAll(".stream-group").forEach((g) => {
      const id = g.getAttribute("data-stream");
      g.classList.toggle("is-focus", showAll || focusStreamSet.has(id));
      g.classList.toggle("is-dim", !showAll && !focusStreamSet.has(id));
    });

    nodesLayer.querySelectorAll(".node-group").forEach((g) => {
      const id = g.getAttribute("data-node");
      g.classList.toggle("is-focus", !showAll && focusNodeSet.has(id));
      g.classList.toggle("is-dim", !showAll && !focusNodeSet.has(id));
    });
  }

  function bindSpotlightControls() {
    const btnClear = document.getElementById("btnClearSpotlight");
    if (btnClear) {
      btnClear.addEventListener("click", () => {
        state.selectedNodeId = null;
        const box = document.getElementById("nodeSpotlight");
        if (box) box.remove();
        const curStop = DATA.stops[state.stopIdx];
        applyStopFocus(curStop);
        flyToStopCamera(curStop, true);
      });
    }
    const btnJump = document.getElementById("btnJumpChapter");
    if (btnJump) {
      btnJump.addEventListener("click", () => {
        const targetIdx = Number(btnJump.getAttribute("data-stop"));
        state.selectedNodeId = null;
        goToStop(targetIdx, true);
      });
    }
  }

  function inspectNode(n) {
    // 1. Reveal the story panel if hidden, WITHOUT losing the user's current tour chapter!
    if (state.cardHidden) {
      state.cardHidden = false;
      storyCard.classList.remove("is-hidden");
      btnToggleCard.textContent = "Hide Story";
    }
    state.selectedNodeId = n.id;

    // 2. Replace or insert just the clicked medallion's spotlight card at the top of the current story pane
    const existing = document.getElementById("nodeSpotlight");
    if (existing) existing.remove();
    const spotHtml = renderNodeSpotlightHtml(n.id);
    if (spotHtml) {
      storyBody.insertAdjacentHTML("afterbegin", spotHtml);
      storyBody.scrollTop = 0;
      bindSpotlightControls();
      const spotBox = document.getElementById("nodeSpotlight");
      if (spotBox) {
        spotBox.querySelectorAll("[data-plate]").forEach((btn) => {
          btn.addEventListener("click", () => openLightbox(btn.getAttribute("data-plate")));
        });
      }
    }

    // 3. Center the camera smoothly on the clicked medallion
    const targetZoom = Math.max(state.zoom, 0.96);
    state.camX = n.x;
    state.camY = n.y;
    state.zoom = Math.min(1.35, targetZoom);
    applyCamera(true);

    // 4. Keep current chapter context while highlighting the clicked medallion itself
    applyStopFocus(DATA.stops[state.stopIdx]);
    nodesLayer.querySelectorAll(".node-group").forEach((g) => {
      const id = g.getAttribute("data-node");
      if (id === n.id) {
        g.classList.add("is-focus");
        g.classList.remove("is-dim");
      }
    });
  }

  function renderNodeSpotlightHtml(nodeId) {
    if (!nodeId) return "";
    const n = DATA.nodes.find((x) => x.id === nodeId);
    const det = DATA.nodeDetails && DATA.nodeDetails[nodeId];
    if (!n || !det) return "";
    const info = DATA.confidenceLevels[det.conf] || DATA.confidenceLevels.verified;
    let spotPlatesHtml = "";
    if (det.plates && det.plates.length > 0) {
      spotPlatesHtml = `<div class="plate-strip" style="margin-top:0.65rem;">` + det.plates.map((pid) => {
        const pl = DATA.plates[pid];
        if (!pl) return "";
        return `<button class="plate-thumb" type="button" data-plate="${pl.id}"><img src="${pl.src}" alt="${pl.title}" loading="lazy" /><span>${pl.title}</span></button>`;
      }).join("") + `</div>`;
    }
    let jumpHtml = "";
    const targetStop = DATA.stops[n.stopIdx];
    if (targetStop && n.stopIdx !== state.stopIdx) {
      jumpHtml = `<button class="spotlight-jump" id="btnJumpChapter" type="button" data-stop="${n.stopIdx}">Go to Stop ${targetStop.num}: ${targetStop.title} →</button>`;
    }
    return `
      <div class="node-spotlight" id="nodeSpotlight">
        <div class="spotlight-top">
          <span class="spotlight-kicker">Selected Medallion · ${n.year}</span>
          <button class="spotlight-close" id="btnClearSpotlight" type="button" title="Dismiss spotlight">×</button>
        </div>
        <h2 class="spotlight-name">${n.label}</h2>
        <div class="spotlight-rel">
          <span>${det.relation}</span>
          <span class="conf-badge ${info.cls}" title="${info.tip}">${info.label}</span>
        </div>
        <p class="spotlight-text">${det.text}</p>
        ${spotPlatesHtml}
        ${jumpHtml}
      </div>
    `;
  }

  function goToStop(idx, animate = true) {
    const total = DATA.stops.length;
    state.stopIdx = ((idx % total) + total) % total;
    state.selectedNodeId = null;
    const stop = DATA.stops[state.stopIdx];

    // 1. Update top phase pill
    phasePill.textContent = stop.phase;
    phasePill.className = "phase-pill" +
      (stop.dir === "fork" ? " is-fork" : stop.dir === "overview" ? " is-overview" : "");

    // 2. Update Story Card content
    dirBadge.textContent = DIR_LABELS[stop.dir] || stop.phase;
    dirBadge.className = `dir-badge dir-${stop.dir}`;
    eraTag.textContent = stop.era;
    renderConfBadge(confBadge, stop.conf);
    storyTitle.textContent = stop.title;
    storySub.textContent = stop.subtitle;

    let bodyHtml = renderNodeSpotlightHtml(state.selectedNodeId);
    bodyHtml += stop.story.map((p) => `<p class="story-p">${p}</p>`).join("");

    if (stop.historyLesson) {
      bodyHtml += `
        <div class="history-beat">
          <div class="history-beat-title">${stop.historyLesson.title}</div>
          <p class="history-beat-text">${stop.historyLesson.text}</p>
        </div>
      `;
    }

    if (stop.plates && stop.plates.length > 0) {
      bodyHtml += `<div class="plate-strip-label">Primary Archival Scans (click to inspect)</div><div class="plate-strip">`;
      stop.plates.forEach((pid) => {
        const pl = DATA.plates[pid];
        if (!pl) return;
        bodyHtml += `
          <button class="plate-thumb" type="button" data-plate="${pl.id}">
            <img src="${pl.src}" alt="${pl.title}" loading="lazy" />
            <span>${pl.title}</span>
          </button>
        `;
      });
      bodyHtml += `</div>`;
    }

    storyBody.innerHTML = bodyHtml;
    storyBody.scrollTop = 0;
    bindSpotlightControls();

    // Bind inline archival plate buttons
    storyBody.querySelectorAll("[data-plate]").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(btn.getAttribute("data-plate")));
    });

    // 3. Footer buttons & readout
    stepReadout.textContent = `${stop.num} / ${String(total).padStart(2, "0")}`;
    btnPrev.disabled = state.stopIdx === 0;
    btnNext.textContent = getNextButtonLabel(state.stopIdx);

    // 4. Highlight active lines & medallions (all illuminated on overview)
    applyStopFocus(stop);

    // 5. Update bottom scrubber dots & synced antique mini-map
    dockTrack.querySelectorAll(".dock-dot").forEach((dot, i) => {
      dot.classList.toggle("is-active", i === state.stopIdx);
    });
    btnOverview.classList.toggle("is-active", stop.dir === "overview");
    updateGeoMiniMap(stop.geo);

    // 6. Fly the camera smoothly (unless inspectNode is handling the custom zoom!)
    if (animate) flyToStopCamera(stop, true);
    else if (!state.selectedNodeId) flyToStopCamera(stop, false);
  }

  // ==================== BUILD BOTTOM DOCK ====================
  function buildDock() {
    dockTrack.innerHTML = "";
    DATA.stops.forEach((s, i) => {
      if (i === 0) {
        const lbl = document.createElement("span");
        lbl.className = "dock-group-lbl";
        lbl.textContent = "Roots ↑";
        dockTrack.appendChild(lbl);
      } else if (i === 5) {
        const lbl = document.createElement("span");
        lbl.className = "dock-group-lbl";
        lbl.textContent = "✦";
        dockTrack.appendChild(lbl);
      } else if (i === 6) {
        const lbl = document.createElement("span");
        lbl.className = "dock-group-lbl";
        lbl.textContent = "History ↓";
        dockTrack.appendChild(lbl);
      }

      const dot = document.createElement("button");
      dot.type = "button";
      const kindCls =
        s.dir === "overview" ? "is-overview" :
        (s.dir === "fork" || s.dir === "down") ? "is-fork" :
        (s.dir === "start" || s.dir === "home") ? "is-home" : "is-up";
      dot.className = `dock-dot ${kindCls}`;
      dot.title = `${s.num}. ${s.title} (${s.era})`;
      dot.setAttribute("aria-label", `${s.num}. ${s.title}`);
      dot.addEventListener("click", () => {
        stopAutoPlay();
        state.selectedNodeId = null;
        goToStop(i);
      });
      dockTrack.appendChild(dot);
    });
  }

  // ==================== PAN & ZOOM INTERACTION ====================
  function bindPanZoom() {
    viewport.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      if (e.target.closest(".node-group, .geo-card, .dock")) return; // let clicks on medallions & controls fire directly
      stopAutoPlay();
      state.pointerDown = true;
      state.dragging = false;
      state.dragStartX = e.clientX;
      state.dragStartY = e.clientY;
      state.dragCamX = state.camX;
      state.dragCamY = state.camY;
    });

    window.addEventListener("pointermove", (e) => {
      if (!state.pointerDown) return;
      const dx = e.clientX - state.dragStartX;
      const dy = e.clientY - state.dragStartY;
      if (!state.dragging) {
        if (Math.hypot(dx, dy) < 5) return;
        state.dragging = true;
        viewport.classList.add("is-dragging");
      }
      state.camX = state.dragCamX - dx / state.zoom;
      state.camY = state.dragCamY - dy / state.zoom;
      applyCamera(false);
    });

    const endDrag = () => {
      if (!state.pointerDown) return;
      state.pointerDown = false;
      state.dragging = false;
      viewport.classList.remove("is-dragging");
    };
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    viewport.addEventListener("wheel", (e) => {
      e.preventDefault();
      stopAutoPlay();
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      const nextZoom = Math.max(0.15, Math.min(2.1, state.zoom * factor));
      state.zoom = nextZoom;
      applyCamera(false);
    }, { passive: false });

    document.getElementById("btnZoomIn").addEventListener("click", () => {
      stopAutoPlay();
      state.zoom = Math.min(2.1, state.zoom * 1.22);
      applyCamera(true);
    });
    document.getElementById("btnZoomOut").addEventListener("click", () => {
      stopAutoPlay();
      state.zoom = Math.max(0.15, state.zoom * 0.82);
      applyCamera(true);
    });
    document.getElementById("btnRefocus").addEventListener("click", () => {
      flyToStopCamera(DATA.stops[state.stopIdx], true);
    });
  }

  // ==================== AUTO-VOYAGE PLAYBACK ====================
  function stopAutoPlay() {
    if (state.autoTimer) {
      clearInterval(state.autoTimer);
      state.autoTimer = null;
      btnAutoPlay.classList.remove("is-active");
      btnAutoPlay.textContent = "▶ Auto-Play";
    }
  }

  function toggleAutoPlay() {
    if (state.autoTimer) {
      stopAutoPlay();
      return;
    }
    btnAutoPlay.classList.add("is-active");
    btnAutoPlay.textContent = "⏸ Pause";
    state.autoTimer = setInterval(() => {
      if (state.stopIdx >= DATA.stops.length - 1) {
        stopAutoPlay();
        return;
      }
      state.selectedNodeId = null;
      goToStop(state.stopIdx + 1);
    }, 6500);
  }

  // ==================== VAULT MODAL & LIGHTBOX ====================
  function buildVault() {
    // Plain-English legend
    vaultLegend.innerHTML = Object.entries(DATA.confidenceLevels).map(([, info]) => `
      <div class="legend-item">
        <span class="conf-badge ${info.cls}">${info.label}</span>
        <div>${info.tip}</div>
      </div>
    `).join("");

    // Filter pills
    const filters = [
      { id: "all", label: "All Lines" },
      { id: "primary", label: "Primary Scan" },
      { id: "verified", label: "Verified Colonial" },
      { id: "circumstantial", label: "Circumstantial" },
      { id: "open", label: "Open Mystery" }
    ];
    vaultFilters.innerHTML = "";
    filters.forEach((f) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "filter-btn" + (f.id === "all" ? " is-active" : "");
      b.textContent = f.label;
      b.addEventListener("click", () => {
        state.vaultFilter = f.id;
        vaultFilters.querySelectorAll(".filter-btn").forEach((x) => x.classList.remove("is-active"));
        b.classList.add("is-active");
        renderVaultTable();
      });
      vaultFilters.appendChild(b);
    });

    vaultSearch.addEventListener("input", renderVaultTable);
    renderVaultTable();

    // 32-Plate Gallery
    vaultGallery.innerHTML = state.plateList.map((pl) => `
      <button class="vault-plate-card" type="button" data-plate="${pl.id}">
        <img src="${pl.src}" alt="${pl.title}" loading="lazy" />
        <div class="vault-plate-meta">
          <div class="vault-plate-title">${pl.title}</div>
          <div class="vault-plate-year">${pl.year}</div>
        </div>
      </button>
    `).join("");

    vaultGallery.querySelectorAll("[data-plate]").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(btn.getAttribute("data-plate")));
    });
  }

  function renderVaultTable() {
    const q = vaultSearch.value.trim().toLowerCase();
    const rows = DATA.pedigree.filter((row) => {
      if (state.vaultFilter !== "all" && row.conf !== state.vaultFilter) return false;
      if (!q) return true;
      return `${row.ancestor} ${row.place} ${row.line} ${row.proof}`.toLowerCase().includes(q);
    });

    vaultTable.innerHTML = rows.map((r) => {
      const info = DATA.confidenceLevels[r.conf] || DATA.confidenceLevels.verified;
      return `
        <tr>
          <td>${r.ancestor}</td>
          <td>${r.place}</td>
          <td>${r.line}</td>
          <td><span class="conf-badge ${info.cls}" title="${info.tip}">${info.label}</span></td>
          <td>${r.proof}</td>
        </tr>
      `;
    }).join("") || `<tr><td colspan="5" style="text-align:center;color:var(--muted);">No matching records found.</td></tr>`;
  }

  function openLightbox(plateId) {
    stopAutoPlay();
    const idx = state.plateList.findIndex((p) => p.id === plateId);
    state.lbIndex = idx >= 0 ? idx : 0;
    showLightboxPlate();
    lightbox.classList.add("is-open");
  }

  function applyLightboxTransform() {
    lbImg.style.transform = `translate3d(${state.lbPanX.toFixed(1)}px, ${state.lbPanY.toFixed(1)}px, 0) scale(${state.lbScale.toFixed(3)})`;
    lbStage.classList.toggle("is-zoomed", state.lbScale > 1.02);
    lbZoom.textContent = state.lbScale <= 1.02 ? "Fit (100%)" : `${Math.round(state.lbScale * 100)}%`;
  }

  function resetLightboxView() {
    state.lbScale = 1;
    state.lbPanX = 0;
    state.lbPanY = 0;
    applyLightboxTransform();
  }

  function setLightboxScale(nextScale) {
    state.lbScale = Math.max(1, Math.min(4.5, nextScale));
    if (state.lbScale <= 1.02) {
      state.lbScale = 1;
      state.lbPanX = 0;
      state.lbPanY = 0;
    }
    applyLightboxTransform();
  }

  function showLightboxPlate() {
    const pl = state.plateList[state.lbIndex];
    lbImg.src = pl.src;
    lbImg.alt = pl.title;
    lbTitle.textContent = pl.title;
    lbCite.textContent = `${pl.year} · ${pl.citation}`;
    lbCaption.textContent = pl.caption;
    renderConfBadge(lbConfBadge, pl.conf);
    resetLightboxView();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
  }

  // ==================== GLOBAL CONTROLS & KEYBOARD ====================
  function bindControls() {
    btnPrev.addEventListener("click", () => { stopAutoPlay(); state.selectedNodeId = null; goToStop(state.stopIdx - 1); });
    btnNext.addEventListener("click", () => { stopAutoPlay(); state.selectedNodeId = null; goToStop(state.stopIdx + 1); });

    btnOverview.addEventListener("click", () => {
      stopAutoPlay();
      state.selectedNodeId = null;
      goToStop(5); // Stop 06: Full Bird's-Eye Watershed!
    });

    btnAutoPlay.addEventListener("click", toggleAutoPlay);

    btnToggleCard.addEventListener("click", () => {
      state.cardHidden = !state.cardHidden;
      storyCard.classList.toggle("is-hidden", state.cardHidden);
      btnToggleCard.textContent = state.cardHidden ? "Show Story" : "Hide Story";
      if (DATA.stops[state.stopIdx].dir === "overview") {
        flyToStopCamera(DATA.stops[state.stopIdx], true);
      } else {
        applyCamera(false);
      }
    });

    btnGeoExpand.addEventListener("click", () => {
      geoCard.classList.remove("is-collapsed");
      btnGeoCollapse.textContent = "−";
      geoCard.classList.toggle("is-expanded");
    });
    btnGeoCollapse.addEventListener("click", () => {
      geoCard.classList.remove("is-expanded");
      geoCard.classList.toggle("is-collapsed");
      btnGeoCollapse.textContent = geoCard.classList.contains("is-collapsed") ? "+" : "−";
    });

    document.getElementById("btnOpenVault").addEventListener("click", () => {
      stopAutoPlay();
      vaultModal.classList.add("is-open");
    });
    document.getElementById("btnCloseVault").addEventListener("click", () => {
      vaultModal.classList.remove("is-open");
    });
    vaultModal.addEventListener("click", (e) => {
      if (e.target === vaultModal) vaultModal.classList.remove("is-open");
    });

    document.getElementById("lbClose").addEventListener("click", closeLightbox);
    document.getElementById("lbPrev").addEventListener("click", () => {
      state.lbIndex = (state.lbIndex - 1 + state.plateList.length) % state.plateList.length;
      showLightboxPlate();
    });
    document.getElementById("lbNext").addEventListener("click", () => {
      state.lbIndex = (state.lbIndex + 1) % state.plateList.length;
      showLightboxPlate();
    });
    lbZoom.addEventListener("click", () => {
      if (state.lbScale > 1.05) resetLightboxView();
      else setLightboxScale(2.2);
    });
    lbZoomIn.addEventListener("click", () => setLightboxScale(state.lbScale * 1.35));
    lbZoomOut.addEventListener("click", () => setLightboxScale(state.lbScale / 1.35));

    // Smooth pinch-to-zoom & scroll-wheel zoom inside Lightbox (prevents Chrome page zoom!)
    lbStage.addEventListener("wheel", (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.14 : 0.88;
      setLightboxScale(state.lbScale * factor);
    }, { passive: false });

    lbStage.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      state.lbDragging = true;
      state.lbDragMoved = false;
      state.lbDragStartX = e.clientX - state.lbPanX;
      state.lbDragStartY = e.clientY - state.lbPanY;
      if (state.lbScale > 1.02) lbStage.classList.add("is-dragging");
    });

    window.addEventListener("pointermove", (e) => {
      if (!state.lbDragging) return;
      const nx = e.clientX - state.lbDragStartX;
      const ny = e.clientY - state.lbDragStartY;
      if (Math.hypot(nx - state.lbPanX, ny - state.lbPanY) > 4) state.lbDragMoved = true;
      if (state.lbScale > 1.02) {
        state.lbPanX = nx;
        state.lbPanY = ny;
        applyLightboxTransform();
      }
    });

    const endLbDrag = () => {
      if (!state.lbDragging) return;
      const wasClick = !state.lbDragMoved;
      state.lbDragging = false;
      lbStage.classList.remove("is-dragging");
      if (wasClick && lightbox.classList.contains("is-open")) {
        if (state.lbScale <= 1.02) setLightboxScale(2.2);
        else resetLightboxView();
      }
    };
    window.addEventListener("pointerup", endLbDrag);
    window.addEventListener("pointercancel", endLbDrag);

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (lightbox.classList.contains("is-open")) { closeLightbox(); return; }
        if (vaultModal.classList.contains("is-open")) { vaultModal.classList.remove("is-open"); return; }
      }
      if (document.activeElement === vaultSearch) return;
      if (lightbox.classList.contains("is-open")) {
        if (e.key === "ArrowLeft") { state.lbIndex = (state.lbIndex - 1 + state.plateList.length) % state.plateList.length; showLightboxPlate(); }
        if (e.key === "ArrowRight") { state.lbIndex = (state.lbIndex + 1) % state.plateList.length; showLightboxPlate(); }
        return;
      }
      if (vaultModal.classList.contains("is-open")) return;

      if (e.key === " " && e.target.closest("button, a, input, [role='button']")) return;

      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        stopAutoPlay();
        state.selectedNodeId = null;
        goToStop(state.stopIdx + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stopAutoPlay();
        state.selectedNodeId = null;
        if (state.stopIdx > 0) goToStop(state.stopIdx - 1);
      }
    });

    window.addEventListener("resize", () => applyCamera(false));
  }

  // Auto-fade canvas hint after 4.5s or first interaction
  const canvasHint = document.getElementById("canvasHint");
  const hideHint = () => { if (canvasHint) canvasHint.classList.add("is-faded"); };
  setTimeout(hideHint, 4500);
  window.addEventListener("pointerdown", hideHint, { once: true });
  window.addEventListener("keydown", hideHint, { once: true });

  // ==================== BOOTSTRAP ====================
  renderWatershed();
  buildDock();
  buildVault();
  bindPanZoom();
  bindControls();
  goToStop(0, false);
})();
