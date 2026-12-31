(() => {
  const cfg = window.NEW_YEAR_CONFIG;
  const canvas = document.getElementById("stage");
  const ctx = canvas.getContext("2d", { alpha: false });

  const introOverlay = document.getElementById("introOverlay");
  const introBadge = document.getElementById("introBadge");
  const introTitle = document.getElementById("introTitle");
  const introSubtitle = document.getElementById("introSubtitle");
  const startBtn = document.getElementById("startBtn");
  const startBtnText = document.getElementById("startBtnText");
  const rotateHint = document.getElementById("rotateHint");

  const controls = document.getElementById("controls");
  const skipToMonthsBtn = document.getElementById("skipToMonthsBtn");
  const muteBtn = document.getElementById("muteBtn");
  const replayBtn = document.getElementById("replayBtn");
  const endActions = document.getElementById("endActions");
  const endReplayBtn = document.getElementById("endReplayBtn");
  const bgAudio = document.getElementById("bgAudio");

  // Stage 2: Zig-zag snake stream elements
  const snakeView = document.getElementById("snakeView");
  const timelineHeading = document.getElementById("timelineHeading");
  const snakeTrail = document.getElementById("snakeTrail");
  const monthDots = document.getElementById("monthDots");

  // Lightbox elements
  const lightbox = document.getElementById("lightbox");
  const lbMonthTitle = document.getElementById("lbMonthTitle");
  const lbCounter = document.getElementById("lbCounter");
  const lbCloseBtn = document.getElementById("lbCloseBtn");
  const lbImage = document.getElementById("lbImage");
  const lbPrevBtn = document.getElementById("lbPrevBtn");
  const lbNextBtn = document.getElementById("lbNextBtn");
  const lbCaption = document.getElementById("lbCaption");
  const lbDate = document.getElementById("lbDate");

  introBadge.textContent = cfg.intro.badge;
  introTitle.textContent = cfg.intro.title;
  introSubtitle.textContent = cfg.intro.subtitle;
  startBtnText.textContent = cfg.intro.buttonText;
  rotateHint.textContent = cfg.intro.rotateHint;

  if (cfg.audio && cfg.audio.src) {
    bgAudio.src = cfg.audio.src;
    bgAudio.volume = cfg.audio.volume ?? 1.0;
  }

  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const textCanvas = document.createElement("canvas");
  const textCtx = textCanvas.getContext("2d", { willReadFrequently: true });

  const stars = [];
  let particles = [];
  const fireworks = [];

  // Mode: "intro" | "wishes" | "snake"
  let mode = "intro";
  let isMuted = false;
  let currentSlideIndex = -1;
  let dispersed = false;
  let sequenceEnded = false;
  let scatterUntilMs = 0;
  let startTimePerf = 0;
  let lastFramePerf = performance.now();
  let lastAmbientFwPerf = 0;
  let audioStarted = false;

  // Flatten all 115 photos in chronological Month 1 -> Month 12 order
  const months = (cfg.gallery && cfg.gallery.enabled && cfg.gallery.months) ? cfg.gallery.months : [];
  const allSlides = [];
  const monthStartSlideIdx = [];
  months.forEach((m, mIdx) => {
    monthStartSlideIdx.push(allSlides.length);
    m.photos.forEach((p, pIdx) => {
      allSlides.push({
        globalIdx: allSlides.length,
        monthIdx: mIdx,
        monthNum: m.month,
        photoIdx: pIdx,
        isMonthStart: pIdx === 0,
        title: m.title,
        caption: m.caption,
        src: p.src,
        date: p.date
      });
    });
  });

  // Snake stream state
  let currentCols = 0;
  let slotNodes = [];
  let turnNodes = [];
  let revealedCount = 0;
  let snakePlaying = true;
  let snakeTimer = null;
  const snakeStepMs = 260;
  let lbSlideIdx = 0;
  let fadeInterval = null;

  const starRgb = hexToRgb(cfg.visual.particleColor || "#ffffff");

  function hexToRgb(hex) {
    const clean = hex.replace("#", "").trim();
    if (clean.length === 3) {
      return `${parseInt(clean[0] + clean[0], 16)}, ${parseInt(clean[1] + clean[1], 16)}, ${parseInt(clean[2] + clean[2], 16)}`;
    }
    if (clean.length === 6) {
      return `${parseInt(clean.slice(0, 2), 16)}, ${parseInt(clean.slice(2, 4), 16)}, ${parseInt(clean.slice(4, 6), 16)}`;
    }
    return "255, 255, 255";
  }

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function getSnakeCols() {
    if (width >= 960) return 5;
    if (width >= 560) return 4;
    return 3;
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    initStars();

    if (mode === "wishes" && currentSlideIndex >= 0 && !dispersed) {
      morphToSlide(cfg.slides[currentSlideIndex], false);
    }

    if (months.length && getSnakeCols() !== currentCols) {
      buildSnakeGrid();
      applyRevealedState(false);
    }
  }

  function initStars() {
    stars.length = 0;
    const count = cfg.visual.starCount || 85;
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: rand(0.45, 1.35),
        baseAlpha: rand(0.15, 0.55),
        phase: rand(0, Math.PI * 2),
        speed: rand(0.8, 2.2),
        driftX: rand(-0.04, 0.04),
        driftY: rand(-0.03, 0.03)
      });
    }
  }

  function spawnFirework(x, y, scale = 1) {
    const cx = x ?? rand(width * 0.12, width * 0.88);
    const cy = y ?? rand(height * 0.12, height * 0.78);
    const ringCount = Math.floor(rand(24, 38));
    const baseSpeed = rand(1.6, 2.9) * scale;
    const bright = Math.random() > 0.35;

    for (let i = 0; i < ringCount; i++) {
      const angle = (Math.PI * 2 * i) / ringCount + rand(-0.07, 0.07);
      const speed = baseSpeed * rand(0.72, 1.15);
      fireworks.push({
        x: cx,
        y: cy,
        prevX: cx,
        prevY: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: rand(0.7, 1),
        decay: rand(0.015, 0.026),
        size: rand(0.9, 1.7),
        gravity: 0.02,
        drag: 0.945,
        color: bright ? "255, 255, 255" : "235, 238, 255"
      });
    }

    const innerCount = Math.floor(ringCount * 0.45);
    for (let i = 0; i < innerCount; i++) {
      const angle = rand(0, Math.PI * 2);
      const speed = baseSpeed * rand(0.2, 0.58);
      fireworks.push({
        x: cx,
        y: cy,
        prevX: cx,
        prevY: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: rand(0.55, 0.9),
        decay: rand(0.022, 0.036),
        size: rand(0.7, 1.2),
        gravity: 0.015,
        drag: 0.93,
        color: "255, 255, 255"
      });
    }
  }

  function spawnFireworksAroundCenter(count) {
    for (let i = 0; i < count; i++) {
      const side = Math.random();
      let x, y;
      if (side < 0.35) {
        x = rand(width * 0.08, width * 0.28);
        y = rand(height * 0.15, height * 0.85);
      } else if (side < 0.7) {
        x = rand(width * 0.72, width * 0.92);
        y = rand(height * 0.15, height * 0.85);
      } else {
        x = rand(width * 0.22, width * 0.78);
        y = Math.random() < 0.5 ? rand(height * 0.1, height * 0.24) : rand(height * 0.76, height * 0.9);
      }
      setTimeout(() => {
        if (mode === "wishes") spawnFirework(x, y, rand(0.85, 1.25));
      }, i * 160);
    }
  }

  function sampleTextPoints(slide) {
    const lines = slide.text.split("\n");
    const isPortrait = height > width;
    const maxBoxW = width * (isPortrait ? 0.84 : 0.70);
    const maxBoxH = height * (isPortrait ? 0.54 : 0.66);

    textCanvas.width = Math.max(1, Math.floor(width));
    textCanvas.height = Math.max(1, Math.floor(height));
    textCtx.clearRect(0, 0, textCanvas.width, textCanvas.height);

    let fontSize = Math.min(width * 0.12, height * 0.2) * (slide.fontScale || 1);
    if (slide.type === "countdown") {
      fontSize = Math.min(width, height) * 0.32;
    }

    const weight = slide.type === "countdown" ? 700 : 600;
    const fontFamily = '"Be Vietnam Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

    while (fontSize > 18) {
      textCtx.font = `${weight} ${fontSize}px ${fontFamily}`;
      const lineHeight = fontSize * 1.24;
      const totalH = lines.length * lineHeight;
      let widest = 0;
      for (const line of lines) {
        const w = textCtx.measureText(line).width;
        if (w > widest) widest = w;
      }
      if (widest <= maxBoxW && totalH <= maxBoxH) break;
      fontSize *= 0.92;
    }

    textCtx.font = `${weight} ${fontSize}px ${fontFamily}`;
    textCtx.fillStyle = "#ffffff";
    textCtx.textAlign = "center";
    textCtx.textBaseline = "middle";

    const lineHeight = fontSize * 1.24;
    const startY = height / 2 - ((lines.length - 1) * lineHeight) / 2;

    lines.forEach((line, idx) => {
      textCtx.fillText(line, width / 2, startY + idx * lineHeight);
    });

    const imgData = textCtx.getImageData(0, 0, textCanvas.width, textCanvas.height).data;
    const points = [];

    let gap = cfg.visual.sampleGap || 2.6;
    if (slide.type === "countdown") {
      gap = Math.max(2.0, gap * 0.85);
    }
    const areaFactor = Math.sqrt((width * height) / (844 * 390));
    const step = Math.max(2, Math.round(gap * Math.max(0.85, Math.min(1.2, areaFactor))));

    for (let y = 0; y < textCanvas.height; y += step) {
      for (let x = 0; x < textCanvas.width; x += step) {
        const alpha = imgData[(y * textCanvas.width + x) * 4 + 3];
        if (alpha > 110) {
          points.push({
            x: x + rand(-0.9, 0.9),
            y: y + rand(-0.9, 0.9)
          });
        }
      }
    }

    for (let i = points.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = points[i];
      points[i] = points[j];
      points[j] = tmp;
    }

    return points;
  }

  function morphToSlide(slide, withScatter = true) {
    const targets = sampleTextPoints(slide);
    const scatterMs = withScatter ? (slide.scatterMs ?? 280) : 0;
    scatterUntilMs = performance.now() + scatterMs;

    const needed = targets.length;
    const existingCount = particles.length;

    if (withScatter && existingCount > 0) {
      for (let i = 0; i < existingCount; i++) {
        const p = particles[i];
        const dx = p.x - width / 2;
        const dy = p.y - height / 2;
        const dist = Math.hypot(dx, dy) || 1;
        const burst = slide.type === "countdown" ? rand(1.5, 4.5) : rand(2.5, 8.5);
        p.vx += (dx / dist) * burst * 0.45 + rand(-burst, burst);
        p.vy += (dy / dist) * burst * 0.3 + rand(-burst * 0.55, burst * 0.55);
      }
    }

    for (let i = 0; i < needed; i++) {
      const target = targets[i];
      if (i < existingCount) {
        const p = particles[i];
        p.tx = target.x;
        p.ty = target.y;
        p.exiting = false;
        p.targetAlpha = rand(0.75, 1.0);
      } else {
        const anchor = existingCount > 0 ? particles[i % existingCount] : null;
        const sx = anchor ? anchor.x + rand(-18, 18) : width / 2 + rand(-width * 0.25, width * 0.25);
        const sy = anchor ? anchor.y + rand(-12, 12) : height / 2 + rand(-height * 0.15, height * 0.15);
        particles.push({
          x: sx,
          y: sy,
          vx: rand(-3.5, 3.5),
          vy: rand(-2.2, 2.2),
          tx: target.x,
          ty: target.y,
          size: rand(0.85, (cfg.visual.particleRadius || 1.25) * 1.3),
          alpha: 0,
          targetAlpha: rand(0.75, 1.0),
          twinklePhase: rand(0, Math.PI * 2),
          twinkleSpeed: rand(2.0, 5.2),
          exiting: false
        });
      }
    }

    for (let i = needed; i < particles.length; i++) {
      const p = particles[i];
      p.exiting = true;
      p.vx += rand(-3, 3);
      p.vy += rand(-2, 2);
    }

    if (slide.fireworks) {
      spawnFireworksAroundCenter(slide.fireworks);
    }
  }

  function disperseAllParticles() {
    dispersed = true;
    scatterUntilMs = performance.now() + 5000;
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.exiting = true;
      p.vx += rand(-5.5, 5.5);
      p.vy += rand(-3.2, 3.2);
    }
    spawnFireworksAroundCenter(4);
  }

  function getElapsedSeconds() {
    if (audioStarted && bgAudio && !bgAudio.paused && !bgAudio.ended && bgAudio.currentTime > 0) {
      return bgAudio.currentTime;
    }
    return (performance.now() - startTimePerf) / 1000;
  }

  function updateTimeline(now) {
    if (mode !== "wishes") return;

    const elapsed = getElapsedSeconds();
    let targetIdx = -1;
    for (let i = 0; i < cfg.slides.length; i++) {
      if (elapsed >= cfg.slides[i].at) {
        targetIdx = i;
      }
    }

    if (targetIdx > currentSlideIndex && !dispersed) {
      currentSlideIndex = targetIdx;
      morphToSlide(cfg.slides[currentSlideIndex], currentSlideIndex > 0);
    }

    if (cfg.disperseAt !== null && !dispersed && elapsed >= cfg.disperseAt) {
      disperseAllParticles();
    }

    if (!sequenceEnded && elapsed >= (cfg.endAt || 18.7)) {
      sequenceEnded = true;
      if (allSlides.length > 0) {
        enterSnakeMode(true);
      } else {
        endActions.classList.add("is-visible");
      }
    }

    const fwInterval = cfg.visual.ambientFireworkIntervalMs || 1500;
    if (currentSlideIndex >= 3 && now - lastAmbientFwPerf > fwInterval) {
      lastAmbientFwPerf = now;
      spawnFirework(undefined, undefined, rand(0.75, 1.15));
    }
  }

  function render(now) {
    const dt = Math.min((now - lastFramePerf) / 16.6667, 2.5);
    lastFramePerf = now;

    updateTimeline(now);

    ctx.fillStyle = cfg.visual.backgroundColor || "#000000";
    ctx.fillRect(0, 0, width, height);

    const tSec = now * 0.001;
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.x += s.driftX * dt;
      s.y += s.driftY * dt;
      if (s.x < 0) s.x = width;
      if (s.x > width) s.x = 0;
      if (s.y < 0) s.y = height;
      if (s.y > height) s.y = 0;

      const alpha = s.baseAlpha * (0.65 + 0.35 * Math.sin(tSec * s.speed + s.phase));
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (mode === "snake" && now - lastAmbientFwPerf > 2600) {
      lastAmbientFwPerf = now;
      spawnFirework(undefined, undefined, rand(0.65, 1.0));
    }

    for (let i = fireworks.length - 1; i >= 0; i--) {
      const fw = fireworks[i];
      fw.prevX = fw.x;
      fw.prevY = fw.y;
      fw.vx *= Math.pow(fw.drag, dt);
      fw.vy *= Math.pow(fw.drag, dt);
      fw.vy += fw.gravity * dt;
      fw.x += fw.vx * dt;
      fw.y += fw.vy * dt;
      fw.alpha -= fw.decay * dt;

      if (fw.alpha <= 0.02) {
        fireworks.splice(i, 1);
        continue;
      }

      ctx.strokeStyle = `rgba(${fw.color}, ${(fw.alpha * 0.75).toFixed(3)})`;
      ctx.lineWidth = fw.size;
      ctx.beginPath();
      ctx.moveTo(fw.prevX, fw.prevY);
      ctx.lineTo(fw.x, fw.y);
      ctx.stroke();

      ctx.fillStyle = `rgba(${fw.color}, ${fw.alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(fw.x, fw.y, fw.size * 0.65, 0, Math.PI * 2);
      ctx.fill();
    }

    const isScattering = now < scatterUntilMs;
    const pull = isScattering ? 0.012 : 0.095;
    const damping = isScattering ? 0.945 : 0.79;

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];

      if (p.exiting) {
        p.vx *= Math.pow(0.965, dt);
        p.vy *= Math.pow(0.965, dt);
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.alpha -= 0.018 * dt;
        if (p.alpha <= 0.01) {
          particles.splice(i, 1);
          continue;
        }
      } else {
        const dx = p.tx - p.x;
        const dy = p.ty - p.y;
        p.vx += dx * pull * dt;
        p.vy += dy * pull * dt;

        if (isScattering) {
          p.vx += rand(-0.22, 0.22) * dt;
          p.vy += rand(-0.16, 0.16) * dt;
        }

        p.vx *= Math.pow(damping, dt);
        p.vy *= Math.pow(damping, dt);
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.alpha += (p.targetAlpha - p.alpha) * 0.12 * dt;
      }

      const twinkle = 0.78 + 0.22 * Math.sin(tSec * p.twinkleSpeed + p.twinklePhase);
      const finalAlpha = Math.max(0, Math.min(1, p.alpha * twinkle));
      const distSq = (p.tx - p.x) ** 2 + (p.ty - p.y) ** 2;
      const jitter = !p.exiting && distSq < 4 ? Math.sin(tSec * 7 + p.twinklePhase) * 0.22 : 0;

      ctx.fillStyle = `rgba(${starRgb}, ${finalAlpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(p.x + jitter, p.y - jitter, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(render);
  }

  /* ================= ZIG-ZAG SNAKE STREAM LOGIC ================= */

  function buildMonthDots() {
    monthDots.innerHTML = "";
    months.forEach((m, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "month-dot";
      btn.textContent = `T${m.month}`;
      btn.title = `${m.title} (${m.photos.length} ảnh)`;
      btn.addEventListener("click", () => jumpToMonth(idx));
      monthDots.appendChild(btn);
    });
  }

  function buildSnakeGrid() {
    currentCols = getSnakeCols();
    timelineHeading.textContent = (cfg.gallery && cfg.gallery.heading) || "12 Tháng Trọn Vẹn 2026";
    snakeTrail.innerHTML = "";
    slotNodes = new Array(allSlides.length);
    turnNodes = [];

    const totalRows = Math.ceil(allSlides.length / currentCols);

    for (let r = 0; r < totalRows; r++) {
      const isRtl = r % 2 === 1;
      const start = r * currentCols;
      const rowItems = allSlides.slice(start, start + currentCols);

      const block = document.createElement("div");
      block.className = "snake-row-block";

      const rowEl = document.createElement("div");
      rowEl.className = "snake-row";
      rowEl.style.gridTemplateColumns = `repeat(${currentCols}, minmax(0, 1fr))`;

      // Fill columns left-to-right; for odd rows reverse placement so sequential order goes Right -> Left
      const placed = new Array(currentCols).fill(null);
      rowItems.forEach((item, offset) => {
        const col = isRtl ? currentCols - 1 - offset : offset;
        placed[col] = { item, hasNextInRow: offset < rowItems.length - 1 && start + offset < allSlides.length - 1 };
      });

      for (let col = 0; col < currentCols; col++) {
        const cell = placed[col];
        if (!cell) {
          const spacer = document.createElement("div");
          rowEl.appendChild(spacer);
          continue;
        }

        const { item, hasNextInRow } = cell;
        const slot = document.createElement("div");
        slot.className = `snake-slot ${isRtl ? "dir-rtl" : "dir-ltr"}`;

        const card = document.createElement("button");
        card.type = "button";
        card.className = "snake-card";
        card.innerHTML = `
          <img src="${item.src}" alt="${item.title}" loading="lazy" />
          <span class="snake-seq">#${item.globalIdx + 1}</span>
          <div class="snake-card-overlay">
            <span class="snake-month-tag ${item.isMonthStart ? "is-month-start" : ""}">T${item.monthNum}</span>
            <span class="snake-date-mini">${item.date}</span>
          </div>
        `;
        card.addEventListener("click", () => openLightbox(item.globalIdx));
        slot.appendChild(card);

        if (hasNextInRow) {
          const arrow = document.createElement("span");
          arrow.className = "snake-arrow";
          arrow.textContent = isRtl ? "◀" : "▶";
          slot.appendChild(arrow);
        }

        rowEl.appendChild(slot);
        slotNodes[item.globalIdx] = slot;
      }

      block.appendChild(rowEl);

      // Turn-down connector between row r and row r+1
      if (r < totalRows - 1) {
        const turn = document.createElement("div");
        turn.className = `snake-turn ${isRtl ? "turn-left" : "turn-right"}`;
        turn.innerHTML = `<span class="turn-badge">↓</span>`;
        turn.dataset.afterIdx = String(start + rowItems.length - 1);
        block.appendChild(turn);
        turnNodes.push(turn);
      }

      snakeTrail.appendChild(block);
    }
  }

  function applyRevealedState(scrollToHead = false) {
    for (let i = 0; i < slotNodes.length; i++) {
      const slot = slotNodes[i];
      if (!slot) continue;
      slot.classList.toggle("is-revealed", i < revealedCount);
      slot.classList.toggle("is-head", i === revealedCount - 1 && revealedCount < allSlides.length);
    }

    for (const turn of turnNodes) {
      const idx = parseInt(turn.dataset.afterIdx, 10);
      turn.classList.toggle("is-active", revealedCount > idx + 1);
    }

    const headIdx = Math.max(0, Math.min(allSlides.length - 1, revealedCount - 1));
    const currentSlide = allSlides[headIdx];
    if (currentSlide) {
      Array.from(monthDots.children).forEach((dot, mIdx) => {
        dot.classList.toggle("is-current", mIdx === currentSlide.monthIdx);
      });
    }

    if (scrollToHead && revealedCount > 0 && slotNodes[headIdx]) {
      const el = slotNodes[headIdx];
      const rect = el.getBoundingClientRect();
      const headerH = 128;
      if (rect.bottom > window.innerHeight - 24 || rect.top < headerH) {
        const targetTop = snakeView.scrollTop + rect.top - headerH - 24;
        snakeView.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
      }
    }
  }

  function stopSnakeTimer() {
    if (snakeTimer) {
      clearInterval(snakeTimer);
      snakeTimer = null;
    }
  }

  function fadeOutAudio() {
    if (!bgAudio || bgAudio.paused) return;
    if (fadeInterval) clearInterval(fadeInterval);
    const startVol = bgAudio.volume;
    const steps = 18;
    let step = 0;
    fadeInterval = setInterval(() => {
      step++;
      bgAudio.volume = Math.max(0, startVol * (1 - step / steps));
      if (step >= steps) {
        clearInterval(fadeInterval);
        fadeInterval = null;
        bgAudio.pause();
        bgAudio.volume = cfg.audio?.volume ?? 1.0;
      }
    }, 85);
  }

  function startSnakeTimer() {
    stopSnakeTimer();
    if (!snakePlaying || mode !== "snake") return;
    snakeTimer = setInterval(() => {
      if (revealedCount >= allSlides.length) {
        stopSnakeTimer();
        snakePlaying = false;
        applyRevealedState(false);
        fadeOutAudio();
        return;
      }
      revealedCount++;
      applyRevealedState(true);
    }, snakeStepMs);
  }

  function enterSnakeMode(restartAnimation = true) {
    mode = "snake";
    introOverlay.classList.add("is-hidden");
    endActions.classList.remove("is-visible");
    controls.classList.add("is-visible");
    skipToMonthsBtn.style.display = "none";
    snakeView.classList.add("is-active");
    snakeView.setAttribute("aria-hidden", "false");

    if (fadeInterval) {
      clearInterval(fadeInterval);
      fadeInterval = null;
    }

    if (bgAudio && cfg.audio) {
      bgAudio.volume = cfg.audio.volume ?? 1.0;
      if (cfg.audio.gallerySrc && !bgAudio.src.endsWith(cfg.audio.gallerySrc)) {
        bgAudio.src = cfg.audio.gallerySrc;
        bgAudio.loop = true;
        bgAudio.muted = isMuted;
        bgAudio.play().catch(() => {});
      } else if (bgAudio.src) {
        bgAudio.loop = false;
        bgAudio.muted = isMuted;
        if (bgAudio.ended || bgAudio.paused || bgAudio.currentTime < 6.6) {
          bgAudio.currentTime = 6.6;
        }
        bgAudio.play().catch(() => {});
      }
    }

    if (restartAnimation) {
      revealedCount = 1;
      snakePlaying = true;
      snakeView.scrollTop = 0;
      applyRevealedState(false);
      startSnakeTimer();
    }
  }

  function jumpToMonth(monthIdx) {
    const startIdx = monthStartSlideIdx[monthIdx] || 0;
    if (revealedCount <= startIdx) {
      revealedCount = startIdx + 1;
    }
    applyRevealedState(false);
    const target = slotNodes[startIdx];
    if (target) {
      const rect = target.getBoundingClientRect();
      const targetTop = snakeView.scrollTop + rect.top - 140;
      snakeView.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
    }
    Array.from(monthDots.children).forEach((dot, i) => {
      dot.classList.toggle("is-current", i === monthIdx);
    });
  }

  function openLightbox(idx) {
    lbSlideIdx = (idx + allSlides.length) % allSlides.length;
    const s = allSlides[lbSlideIdx];
    lbMonthTitle.textContent = s.title;
    lbCounter.textContent = `${lbSlideIdx + 1} / ${allSlides.length}`;
    lbImage.src = s.src;
    lbCaption.textContent = s.caption;
    lbDate.textContent = s.date;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  /* ================= START / REPLAY ================= */

  function startExperience() {
    stopSnakeTimer();
    if (fadeInterval) {
      clearInterval(fadeInterval);
      fadeInterval = null;
    }
    closeLightbox();
    snakeView.classList.remove("is-active");
    snakeView.setAttribute("aria-hidden", "true");
    introOverlay.classList.add("is-hidden");
    controls.classList.add("is-visible");
    endActions.classList.remove("is-visible");
    if (allSlides.length > 0) skipToMonthsBtn.style.display = "";

    particles = [];
    fireworks.length = 0;
    currentSlideIndex = -1;
    dispersed = false;
    sequenceEnded = false;
    mode = "wishes";
    startTimePerf = performance.now();
    lastAmbientFwPerf = startTimePerf;

    if (bgAudio && cfg.audio && cfg.audio.src) {
      if (!bgAudio.src.endsWith(cfg.audio.src)) {
        bgAudio.src = cfg.audio.src;
      }
      bgAudio.loop = false;
      bgAudio.volume = cfg.audio.volume ?? 1.0;
      bgAudio.currentTime = 0;
      bgAudio.muted = isMuted;
      const playPromise = bgAudio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            audioStarted = true;
          })
          .catch(() => {
            audioStarted = false;
          });
      }
    }
  }

  function updateMuteIcon() {
    muteBtn.innerHTML = isMuted
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
  }

  startBtn.addEventListener("click", startExperience);
  replayBtn.addEventListener("click", startExperience);
  endReplayBtn.addEventListener("click", startExperience);

  skipToMonthsBtn.addEventListener("click", () => {
    disperseAllParticles();
    enterSnakeMode(true);
  });

  lbCloseBtn.addEventListener("click", closeLightbox);
  lbPrevBtn.addEventListener("click", () => openLightbox(lbSlideIdx - 1));
  lbNextBtn.addEventListener("click", () => openLightbox(lbSlideIdx + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  window.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(lbSlideIdx - 1);
    if (e.key === "ArrowRight") openLightbox(lbSlideIdx + 1);
  });

  muteBtn.addEventListener("click", () => {
    isMuted = !isMuted;
    if (bgAudio) bgAudio.muted = isMuted;
    updateMuteIcon();
  });

  canvas.addEventListener("pointerdown", (e) => {
    if (mode === "wishes") {
      spawnFirework(e.clientX, e.clientY, rand(0.95, 1.3));
    }
  });

  // Keep festive song segment (6.6s -> 18.2s) looping seamlessly until the last photo is revealed
  bgAudio.addEventListener("timeupdate", () => {
    if (mode !== "snake" || !snakePlaying || revealedCount >= allSlides.length) return;
    if (cfg.audio && cfg.audio.gallerySrc) return;
    if (bgAudio.currentTime >= 18.25) {
      bgAudio.currentTime = 6.6;
    }
  });

  bgAudio.addEventListener("ended", () => {
    if (mode === "snake" && snakePlaying && revealedCount < allSlides.length) {
      bgAudio.currentTime = cfg.audio && cfg.audio.gallerySrc ? 0 : 6.6;
      bgAudio.play().catch(() => {});
    }
  });

  window.addEventListener("resize", resize);
  if (months.length) {
    buildMonthDots();
    buildSnakeGrid();
  }
  updateMuteIcon();
  resize();
  requestAnimationFrame(render);
})();
