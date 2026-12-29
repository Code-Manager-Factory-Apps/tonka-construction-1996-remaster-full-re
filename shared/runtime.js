const LOGICAL_W = 640;
const LOGICAL_H = 480;
const FADE_SEC = 0.12;
const MAX_IMAGE_CACHE = 240;
const MAX_AUDIO_CACHE = 64;
const TOUCH_PAD = 10;

const PARENTS = {
  1: 10, 2: 10, 3: 10, 11: 10, 12: 10,
  4: 11, 5: 11, 6: 11, 16: 11,
  7: 12, 8: 12, 9: 12,
  71: 7, 81: 8, 91: 9,
  61: 1, 62: 2, 63: 3, 64: 4, 65: 5, 66: 6, 67: 12, 68: 10,
  10: 13, 13: 15, 15: 0,
};

function isBoardScene(id) {
  return id === 14 || (id >= 51 && id <= 59);
}

export function getParentScene(id) {
  return PARENTS[id] ?? 10;
}

export async function boot(canvas, registry, store, onChange) {
  const ctx = canvas.getContext('2d');
  const catRes = await fetch('/assets/catalog.json');
  if (!catRes.ok) {
    throw new Error(`Failed to load /assets/catalog.json: ${catRes.status}`);
  }
  const cat = await catRes.json();

  let stopped = false;
  let transitionGen = 0;
  let currentId = null;
  let originId = null;
  let currentScene = null;
  let entryTime = 0;
  let lastFrameTime = 0;
  let hitsDisabled = true;
  let firstDrawDone = false;
  let frameHits = [];
  let lastHitsJson = '';
  let rafId = 0;

  let isMuted = Boolean(store.read().muted);
  let isClassic = Boolean(store.read().classic);

  const returnStack = [];
  let pointerPos = null;
  let pointerType = 'mouse';

  // Offscreen snapshot for 120ms crossfade
  let fadeSnapshot = null;
  if (typeof document !== 'undefined') {
    fadeSnapshot = document.createElement('canvas');
    fadeSnapshot.width = LOGICAL_W;
    fadeSnapshot.height = LOGICAL_H;
  }
  let hasFadeSnapshot = false;

  // Bounded LRU image cache
  const imageCache = new Map();
  const pinnedUrls = new Set();

  function touchImageCache(url, entry) {
    imageCache.delete(url);
    imageCache.set(url, entry);
    if (imageCache.size > MAX_IMAGE_CACHE) {
      for (const key of imageCache.keys()) {
        if (!pinnedUrls.has(key) && key !== url) {
          imageCache.delete(key);
          if (imageCache.size <= MAX_IMAGE_CACHE) break;
        }
      }
    }
  }

  function loadImage(url) {
    if (!url) return Promise.resolve(null);
    const existing = imageCache.get(url);
    if (existing) {
      touchImageCache(url, existing);
      return existing.promise;
    }

    const img = new Image();
    img.decoding = 'async';
    const entry = { img, ready: false, promise: null };

    entry.promise = new Promise((resolve) => {
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        entry.ready = img.complete && img.naturalWidth > 0;
        resolve(entry.ready ? img : null);
      };
      img.onload = () => {
        if (typeof img.decode === 'function') {
          img.decode().then(done, done);
        } else {
          done();
        }
      };
      img.onerror = done;
      img.src = url;
      if (img.complete) done();
    });

    touchImageCache(url, entry);
    return entry.promise;
  }

  function getCachedImage(url) {
    if (!url) return null;
    const entry = imageCache.get(url);
    if (entry) {
      touchImageCache(url, entry);
      return entry.ready ? entry.img : null;
    }
    // Borrowed or on-demand sprite decode
    loadImage(url);
    return null;
  }

  // Web Audio
  let audioCtx = null;
  let masterGain = null;
  let ambntGain = null;
  let activeAmbntSource = null;
  let activeAmbntStem = null;
  const audioCache = new Map();

  function ensureAudio() {
    if (audioCtx) return audioCtx;
    const Ctor = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!Ctor) return null;
    audioCtx = new Ctor();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = isMuted ? 0 : 1;
    masterGain.connect(audioCtx.destination);
    ambntGain = audioCtx.createGain();
    ambntGain.gain.value = 0.55;
    ambntGain.connect(masterGain);
    return audioCtx;
  }

  function unlockAudio() {
    const ac = ensureAudio();
    if (!ac) return;
    if (ac.state === 'suspended') {
      ac.resume().catch(() => {});
    }
  }

  async function loadAudioBuffer(stem) {
    const key = String(stem).toUpperCase();
    const url = cat.wav?.[key];
    if (!url) return null;
    const cached = audioCache.get(key);
    if (cached) {
      audioCache.delete(key);
      audioCache.set(key, cached);
      return cached;
    }
    const ac = ensureAudio();
    if (!ac) return null;

    const promise = (async () => {
      try {
        const res = await fetch(url);
        if (!res.ok) return null;
        const buf = await res.arrayBuffer();
        return await ac.decodeAudioData(buf);
      } catch {
        return null;
      }
    })();

    audioCache.set(key, promise);
    if (audioCache.size > MAX_AUDIO_CACHE) {
      const oldest = audioCache.keys().next().value;
      if (oldest !== key) audioCache.delete(oldest);
    }
    return promise;
  }

  function stopAmbient() {
    if (activeAmbntSource) {
      try {
        activeAmbntSource.stop();
        activeAmbntSource.disconnect();
      } catch {
        // Ignore already-stopped source
      }
      activeAmbntSource = null;
    }
    activeAmbntStem = null;
  }

  async function switchAmbient(id, gen) {
    const stem = `AMBNT${id}`;
    const url = cat.wav?.[stem];
    stopAmbient();
    if (!url) return;

    const buffer = await loadAudioBuffer(stem);
    if (stopped || gen !== transitionGen || !buffer || !audioCtx) return;

    stopAmbient();
    const src = audioCtx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.connect(ambntGain);
    try {
      src.start(0);
      activeAmbntSource = src;
      activeAmbntStem = stem;
    } catch {
      // AudioContext may still be suspended before first gesture
    }
  }

  function playSound(stem) {
    if (isMuted || !stem) return;
    const key = String(stem).toUpperCase();
    if (!cat.wav?.[key]) return;
    unlockAudio();
    loadAudioBuffer(key).then((buffer) => {
      if (stopped || isMuted || !buffer || !audioCtx) return;
      try {
        const src = audioCtx.createBufferSource();
        src.buffer = buffer;
        src.connect(masterGain);
        src.start(0);
      } catch {
        // Ignore playback errors
      }
    });
  }

  // Name input overlay lifecycle
  const nameEl = typeof document !== 'undefined'
    ? (canvas.parentElement?.querySelector('#name') || document.getElementById('name'))
    : null;
  let activeInputKey = null;
  let activeOnCommit = null;

  function commitActiveInput() {
    if (!nameEl || !activeOnCommit) return;
    const fn = activeOnCommit;
    fn(nameEl.value);
  }

  function handleNameKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      commitActiveInput();
      nameEl.blur();
    }
  }

  function handleNameBlur() {
    commitActiveInput();
  }

  function hideNameInput() {
    if (!nameEl) return;
    if (activeInputKey !== null) {
      nameEl.removeEventListener('keydown', handleNameKeyDown);
      nameEl.removeEventListener('blur', handleNameBlur);
      if (document.activeElement === nameEl) {
        nameEl.blur();
      }
    }
    activeInputKey = null;
    activeOnCommit = null;
    nameEl.style.display = 'none';
    nameEl.hidden = true;
  }

  function syncNameInput(x, y, w, h, value, onCommit) {
    if (!nameEl) return;
    const key = `${currentId}:${x}:${y}:${w}:${h}`;
    activeOnCommit = onCommit;

    if (activeInputKey !== key) {
      activeInputKey = key;
      nameEl.value = value ?? '';
      nameEl.hidden = false;
      nameEl.style.display = 'block';
      nameEl.style.position = 'absolute';
      nameEl.addEventListener('keydown', handleNameKeyDown);
      nameEl.addEventListener('blur', handleNameBlur);
    }

    const rect = canvas.getBoundingClientRect();
    const parentRect = (nameEl.offsetParent || canvas.parentElement)?.getBoundingClientRect() || rect;
    const sx = rect.width / LOGICAL_W;
    const sy = rect.height / LOGICAL_H;
    nameEl.style.left = `${rect.left - parentRect.left + x * sx}px`;
    nameEl.style.top = `${rect.top - parentRect.top + y * sy}px`;
    nameEl.style.width = `${w * sx}px`;
    nameEl.style.height = `${h * sy}px`;
  }

  // Coordinate & hit helpers
  function toLogical(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    return {
      x: (clientX - rect.left) * (LOGICAL_W / rect.width),
      y: (clientY - rect.top) * (LOGICAL_H / rect.height),
    };
  }

  function findHit(lx, ly, pad = 0) {
    for (let i = frameHits.length - 1; i >= 0; i--) {
      const h = frameHits[i];
      if (lx >= h.x - pad && lx <= h.x + h.w + pad && ly >= h.y - pad && ly <= h.y + h.h + pad) {
        return h;
      }
    }
    return null;
  }

  function onPointerMove(e) {
    pointerType = e.pointerType || 'mouse';
    pointerPos = toLogical(e.clientX, e.clientY);
  }

  function onPointerLeave() {
    pointerPos = null;
    canvas.style.cursor = 'default';
  }

  function onPointerDown(e) {
    unlockAudio();
    pointerType = e.pointerType || 'mouse';
    if (hitsDisabled) return;
    const pt = toLogical(e.clientX, e.clientY);
    if (!pt) return;
    pointerPos = pt;
    const pad = pointerType === 'touch' ? TOUCH_PAD : 0;
    const hit = findHit(pt.x, pt.y, pad);
    if (hit && typeof hit.fn === 'function') {
      hit.fn(pt.x, pt.y);
    }
  }

  function onWindowBlur() {
    pointerPos = null;
    canvas.style.cursor = 'default';
  }

  function onFirstGesture() {
    unlockAudio();
    if (activeAmbntStem && !activeAmbntSource && currentId !== null) {
      switchAmbient(currentId, transitionGen);
    }
  }

  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('pointerdown', onPointerDown);
  if (typeof window !== 'undefined') {
    window.addEventListener('blur', onWindowBlur);
    window.addEventListener('keydown', onFirstGesture, { passive: true });
    window.addEventListener('pointerdown', onFirstGesture, { passive: true });
  }

  async function go(id, opts = {}) {
    if (stopped) return;
    const nextId = Number(id);
    const factory = registry[nextId];
    if (typeof factory !== 'function') {
      throw new Error(`No scene registered for id ${nextId}`);
    }

    hideNameInput();
    pointerPos = null;
    hitsDisabled = true;
    frameHits = [];
    const gen = ++transitionGen;

    if (currentId !== null) {
      if (isBoardScene(nextId) && !isBoardScene(currentId)) {
        returnStack.push(currentId);
      } else if (!isBoardScene(nextId) && !opts.fromBack) {
        returnStack.length = 0;
      }
    }

    // Capture previous scene snapshot for 120ms crossfade
    if (fadeSnapshot && currentScene && firstDrawDone) {
      const fctx = fadeSnapshot.getContext('2d');
      fctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
      fctx.drawImage(canvas, 0, 0, LOGICAL_W, LOGICAL_H);
      hasFadeSnapshot = true;
    } else {
      hasFadeSnapshot = false;
    }

    switchAmbient(nextId, gen);

    // Predecode active module assets
    const mod = cat.modules?.[String(nextId)];
    const urls = [];
    if (mod) {
      const bgUrl = isClassic ? mod.classic : (mod.hd || mod.classic);
      if (bgUrl) urls.push(bgUrl);
      if (mod.sprites) {
        for (const frames of Object.values(mod.sprites)) {
          if (Array.isArray(frames)) {
            for (const u of frames) urls.push(u);
          }
        }
      }
    }

    pinnedUrls.clear();
    for (const u of urls) pinnedUrls.add(u);
    await Promise.all(urls.map(loadImage));

    if (stopped || gen !== transitionGen) return;

    if (currentScene && typeof currentScene.dispose === 'function') {
      try {
        currentScene.dispose();
      } catch {
        // Ignore dispose errors
      }
    }

    originId = opts.origin !== undefined ? opts.origin : currentId;
    currentId = nextId;
    store.patch({ last: nextId });

    const sceneApi = {
      get id() { return currentId; },
      get origin() { return originId; },
      ctx,
      cat,
      state: () => store.read(),
      select: (slot, name) => {
        const card = store.select(slot, name);
        onChange?.(currentId, store.read());
        return card;
      },
      reset: (slot) => {
        const st = store.reset(slot);
        onChange?.(currentId, st);
        return st;
      },
      save: (progress) => {
        if (currentId === 68) {
          store.patch({ finale: true });
        } else {
          store.patch({ progress: { [String(currentId)]: progress } });
        }
        onChange?.(currentId, store.read());
      },
      go: (targetId) => go(targetId),
      back: () => back(),
      win: () => {
        const award = store.finish(currentId);
        onChange?.(currentId, store.read());
        go(award);
      },
      sound: (stem) => playSound(stem),
      bg: (cameraX = 0) => {
        const m = cat.modules?.[String(currentId)];
        if (!m) return;
        const url = isClassic ? m.classic : (m.hd || m.classic);
        const img = getCachedImage(url);
        if (!img) return;
        const bgW = m.bg_width || LOGICAL_W;
        const bgH = m.bg_height || LOGICAL_H;
        const sxRatio = img.naturalWidth / bgW;
        const syRatio = img.naturalHeight / bgH;
        const clampedX = Math.max(0, Math.min(cameraX, Math.max(0, bgW - LOGICAL_W)));
        ctx.drawImage(
          img,
          clampedX * sxRatio,
          0,
          LOGICAL_W * sxRatio,
          LOGICAL_H * syRatio,
          0,
          0,
          LOGICAL_W,
          LOGICAL_H
        );
      },
      sprite: (moduleId, index, frame = 0, x = 0, y = 0, anchor = 'tl', scale = 1) => {
        const frames = cat.modules?.[String(moduleId)]?.sprites?.[String(index)];
        if (!Array.isArray(frames) || frames.length === 0) return;
        const url = frames[frame] ?? frames[0];
        const img = getCachedImage(url);
        if (!img) return;
        const w = img.naturalWidth * scale;
        const h = img.naturalHeight * scale;
        let dx = x;
        let dy = y;
        if (anchor === 'feet') {
          dx = x - w / 2;
          dy = y - h;
        } else if (anchor === 'center') {
          dx = x - w / 2;
          dy = y - h / 2;
        }
        ctx.drawImage(img, dx, dy, w, h);
      },
      hit: (key, x, y, w, h, fn, cursor = 'pointer') => {
        if (hitsDisabled) return;
        frameHits.push({ key: String(key), x, y, w, h, fn, cursor });
      },
      nameInput: (x, y, w, h, value, onCommit) => {
        syncNameInput(x, y, w, h, value, onCommit);
      },
    };

    currentScene = factory(sceneApi);
    entryTime = performance.now();
    lastFrameTime = entryTime;
    firstDrawDone = false;
    hitsDisabled = false;
    onChange?.(currentId, store.read());
  }

  function back() {
    if (isBoardScene(currentId) && returnStack.length > 0) {
      const caller = returnStack.pop();
      return go(caller, { fromBack: true, origin: currentId });
    }
    return go(getParentScene(currentId), { fromBack: true });
  }

  function syncBackingStore() {
    const dpr = Math.min(globalThis.devicePixelRatio || 1, 3);
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.max(LOGICAL_W, Math.round((rect.width || LOGICAL_W) * dpr));
    const targetH = Math.max(LOGICAL_H, Math.round((rect.height || LOGICAL_H) * dpr));
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(canvas.width / LOGICAL_W, 0, 0, canvas.height / LOGICAL_H, 0, 0);
    ctx.imageSmoothingEnabled = !isClassic;
    if (!isClassic) {
      ctx.imageSmoothingQuality = 'high';
    }
  }

  function tick(now) {
    if (stopped) return;
    rafId = requestAnimationFrame(tick);

    if (!currentScene) return;

    syncBackingStore();
    const t = Math.max(0, (now - entryTime) / 1000);
    const dt = Math.min(0.1, Math.max(0, (now - lastFrameTime) / 1000));
    lastFrameTime = now;

    frameHits = [];
    ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
    currentScene.draw(t, dt);

    // Hover highlight & cursor
    const hovered = pointerPos && !hitsDisabled ? findHit(pointerPos.x, pointerPos.y, 0) : null;
    if (hovered) {
      canvas.style.cursor = hovered.cursor === 'wrench' ? 'pointer' : (hovered.cursor || 'pointer');
      if (hovered.w < LOGICAL_W || hovered.h < LOGICAL_H) {
        ctx.save();
        ctx.strokeStyle = '#ffd43b';
        ctx.lineWidth = 2;
        ctx.strokeRect(hovered.x + 1, hovered.y + 1, Math.max(0, hovered.w - 2), Math.max(0, hovered.h - 2));
        ctx.restore();
      }
    } else {
      canvas.style.cursor = 'default';
    }

    // 120ms crossfade
    if (hasFadeSnapshot && t < FADE_SEC && fadeSnapshot) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - t / FADE_SEC);
      ctx.drawImage(fadeSnapshot, 0, 0, LOGICAL_W, LOGICAL_H);
      ctx.restore();
    } else {
      hasFadeSnapshot = false;
    }

    if (!firstDrawDone) {
      firstDrawDone = true;
      canvas.dataset.scene = String(currentId);
    }

    const hitsMap = {};
    for (const h of frameHits) {
      hitsMap[h.key] = [Math.round(h.x), Math.round(h.y), Math.round(h.w), Math.round(h.h)];
    }
    const hitsJson = JSON.stringify(hitsMap);
    if (hitsJson !== lastHitsJson) {
      lastHitsJson = hitsJson;
      canvas.dataset.hits = hitsJson;
    }
  }

  rafId = requestAnimationFrame(tick);

  return {
    go: (id) => go(id),
    mute: (bool) => {
      isMuted = Boolean(bool);
      store.patch({ muted: isMuted });
      if (masterGain && audioCtx) {
        masterGain.gain.setValueAtTime(isMuted ? 0 : 1, audioCtx.currentTime);
      }
      if (currentId !== null) onChange?.(currentId, store.read());
    },
    classic: (bool) => {
      isClassic = Boolean(bool);
      store.patch({ classic: isClassic });
      if (currentId !== null) {
        const mod = cat.modules?.[String(currentId)];
        const url = isClassic ? mod?.classic : (mod?.hd || mod?.classic);
        if (url) loadImage(url);
        onChange?.(currentId, store.read());
      }
    },
    stop: () => {
      stopped = true;
      transitionGen++;
      cancelAnimationFrame(rafId);
      stopAmbient();
      hideNameInput();
      if (currentScene && typeof currentScene.dispose === 'function') {
        try {
          currentScene.dispose();
        } catch {
          // Ignore dispose errors
        }
      }
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('pointerdown', onPointerDown);
      if (typeof window !== 'undefined') {
        window.removeEventListener('blur', onWindowBlur);
        window.removeEventListener('keydown', onFirstGesture);
        window.removeEventListener('pointerdown', onFirstGesture);
      }
      if (audioCtx && typeof audioCtx.close === 'function') {
        audioCtx.close().catch(() => {});
      }
    },
  };
}
