import test from 'node:test';
import assert from 'node:assert/strict';

// Verify all shared modules import cleanly with no DOM at module load
import { openStore, STORAGE_KEY, validateName, isPlayableScene } from './state.js';
import { boot, getParentScene } from './runtime.js';
import { siteUI } from './controls.js';

function makeMemoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem(k) {
      return map.has(k) ? map.get(k) : null;
    },
    setItem(k, v) {
      map.set(k, String(v));
    },
    removeItem(k) {
      map.delete(k);
    },
    _map: map,
  };
}

test('empty seed and four-slot lifecycle with validated names', () => {
  const storage = makeMemoryStorage();
  const store = openStore(storage);

  assert.deepEqual(store.read(), {
    v: 1,
    active: null,
    cards: [null, null, null, null],
    muted: false,
    classic: false,
  });

  assert.equal(validateName('  Moby\x00  Brick  '), 'Moby Brick');
  assert.throws(() => store.select(0, '   '), /Invalid player name/);
  assert.throws(() => store.select(4, 'Ace'), /Invalid card slot/);
  assert.throws(() => store.select(1), /name is required/);

  const card0 = store.select(0, '  MOBY  ');
  assert.equal(card0.name, 'MOBY');
  assert.equal(card0.last, 10);
  assert.deepEqual(card0.stamps, []);
  assert.equal(card0.finale, false);

  store.select(1, 'TONKA');
  store.select(2, 'REX');
  store.select(3, 'DOZER');

  assert.equal(store.read().active, 3);
  assert.equal(store.select(0).name, 'MOBY');
  assert.equal(store.read().active, 0);
});

test('resume persists playable screens and skips transient boards', () => {
  const storage = makeMemoryStorage();
  const store = openStore(storage);
  store.select(0, 'MOBY');

  // Playable scenes update last
  for (const id of [1, 4, 11, 16, 71, 81, 91]) {
    assert.equal(isPlayableScene(id), true);
    store.patch({ last: id });
    assert.equal(store.read().cards[0].last, id);
  }

  // Transient boards do NOT overwrite last
  store.patch({ last: 3 });
  for (const transient of [0, 13, 14, 15, 51, 59, 61, 68]) {
    assert.equal(isPlayableScene(transient), false);
    store.patch({ last: transient });
    assert.equal(store.read().cards[0].last, 3);
  }
});

test('replay, nine stamps, and certificate awards', () => {
  const storage = makeMemoryStorage();
  const store = openStore(storage);
  store.select(0, 'MOBY');

  // Sites 1..6 -> 61..66, 7..9 -> 67
  assert.equal(store.finish(1), 61);
  assert.equal(store.finish(1), 61); // replay stamps once
  assert.equal(store.finish(6), 66);
  assert.equal(store.finish(7), 67);
  assert.equal(store.finish(8), 67);
  assert.equal(store.finish(9), 67);
  assert.deepEqual(store.read().cards[0].stamps, [1, 6, 7, 8, 9]);

  store.finish(2);
  store.finish(3);
  store.finish(4);
  store.finish(5);
  assert.deepEqual(store.read().cards[0].stamps, [1, 2, 3, 4, 5, 6, 7, 8, 9]);
  assert.equal(store.read().cards[0].finale, false);

  store.patch({ finale: true });
  assert.equal(store.read().cards[0].finale, true);
});

test('migration from legacy keys and corruption/storage-denied recovery', () => {
  // Legacy key migration
  const legacyStorage = makeMemoryStorage({
    tonka96: JSON.stringify({
      active: 1,
      players: [
        null,
        { name: 'LEGACY', stamps: [1, 1, 2, 99], last: 55, progress: { 1: { step: 2 } } },
      ],
      muted: true,
    }),
  });
  const migrated = openStore(legacyStorage);
  const st = migrated.read();
  assert.equal(st.v, 1);
  assert.equal(st.active, 1);
  assert.equal(st.muted, true);
  assert.equal(st.cards[1].name, 'LEGACY');
  assert.deepEqual(st.cards[1].stamps, [1, 2]);
  assert.equal(st.cards[1].last, 10); // transient 55 sanitized to 10
  assert.ok(legacyStorage._map.has(STORAGE_KEY));

  // Malformed JSON recovery
  const corruptStorage = makeMemoryStorage({ [STORAGE_KEY]: '{not-valid-json' });
  const recovered = openStore(corruptStorage);
  assert.deepEqual(recovered.read().cards, [null, null, null, null]);

  // Storage-denied recovery
  const deniedStorage = {
    getItem() { throw new Error('SecurityError'); },
    setItem() { throw new Error('QuotaExceededError'); },
  };
  const memOnly = openStore(deniedStorage);
  memOnly.select(0, 'SAFE');
  assert.equal(memOnly.read().cards[0].name, 'SAFE');
});

test('isolated reset clears only target slot', () => {
  const storage = makeMemoryStorage();
  const store = openStore(storage);
  store.select(0, 'ONE');
  store.select(1, 'TWO');
  store.reset(1);

  assert.equal(store.read().active, null);
  assert.equal(store.read().cards[1], null);
  assert.equal(store.read().cards[0].name, 'ONE');
});

test('runtime integrated checks: rapid transitions, mute, focus cleanup, 2x taps, and siteUI', async () => {
  const prevFetch = globalThis.fetch;
  const prevRaf = globalThis.requestAnimationFrame;
  const prevCaf = globalThis.cancelAnimationFrame;
  const prevPerf = globalThis.performance;
  const prevImage = globalThis.Image;
  const prevWindow = globalThis.window;
  const prevDocument = globalThis.document;
  const prevAudio = globalThis.AudioContext;
  const prevDpr = globalThis.devicePixelRatio;

  const listeners = new Map();
  let rafQueue = [];
  let nowMs = 1000;
  let ambntStarts = [];
  let masterGainVal = 1;

  try {
    globalThis.devicePixelRatio = 2;
    globalThis.performance = { now: () => nowMs };
    globalThis.requestAnimationFrame = (fn) => {
      const id = rafQueue.length + 1;
      rafQueue.push({ id, fn });
      return id;
    };
    globalThis.cancelAnimationFrame = () => {};

    globalThis.Image = class MockImage {
      constructor() {
        this.naturalWidth = 640;
        this.naturalHeight = 480;
        this.complete = false;
      }
      set src(v) {
        this._src = v;
        queueMicrotask(() => {
          this.complete = true;
          this.onload?.();
        });
      }
      decode() {
        return Promise.resolve();
      }
    };

    globalThis.AudioContext = class MockAudioContext {
      constructor() {
        this.state = 'running';
        this.currentTime = 0;
        this.destination = {};
      }
      resume() { return Promise.resolve(); }
      close() { return Promise.resolve(); }
      createGain() {
        const g = {
          gain: {
            value: 1,
            setValueAtTime: (v) => { masterGainVal = v; g.gain.value = v; },
          },
          connect() {},
        };
        return g;
      }
      createBufferSource() {
        return {
          loop: false,
          buffer: null,
          connect() {},
          start: () => { ambntStarts.push(this.currentTime); },
          stop() {},
          disconnect() {},
        };
      }
      decodeAudioData() {
        return Promise.resolve({ duration: 1 });
      }
    };

    const nameListeners = new Map();
    let blurred = 0;
    const nameEl = {
      value: '',
      hidden: true,
      style: {},
      offsetParent: null,
      addEventListener(ev, fn) { nameListeners.set(ev, fn); },
      removeEventListener(ev) { nameListeners.delete(ev); },
      blur() { blurred++; },
    };

    const canvasListeners = new Map();
    const ctxStub = {
      setTransform() {},
      clearRect() {},
      drawImage() {},
      save() {},
      restore() {},
      beginPath() {},
      moveTo() {},
      lineTo() {},
      closePath() {},
      fill() {},
      stroke() {},
      fillRect() {},
      strokeRect() {},
      arc() {},
      fillText() {},
      imageSmoothingEnabled: true,
      imageSmoothingQuality: 'high',
    };

    const canvas = {
      width: 640,
      height: 480,
      style: {},
      dataset: {},
      parentElement: {
        querySelector: (sel) => (sel === '#name' ? nameEl : null),
        getBoundingClientRect: () => ({ left: 0, top: 0, width: 1280, height: 960 }),
      },
      getContext: () => ctxStub,
      getBoundingClientRect: () => ({ left: 0, top: 0, width: 1280, height: 960 }),
      addEventListener: (ev, fn) => canvasListeners.set(ev, fn),
      removeEventListener: (ev) => canvasListeners.delete(ev),
    };

    globalThis.window = {
      addEventListener(ev, fn) { listeners.set(ev, fn); },
      removeEventListener(ev) { listeners.delete(ev); },
    };
    globalThis.document = {
      activeElement: nameEl,
      createElement: () => ({ width: 640, height: 480, getContext: () => ctxStub }),
      getElementById: (id) => (id === 'name' ? nameEl : null),
    };

    globalThis.fetch = async (url) => {
      if (url === '/assets/catalog.json') {
        return {
          ok: true,
          json: async () => ({
            modules: {
              1: { bg_width: 1280, bg_height: 480, classic: '/a.png', hd: '/a.webp', sprites: {}, entries: [] },
              4: { bg_width: 640, bg_height: 480, classic: '/b.png', hd: '/b.webp', sprites: {}, entries: [] },
              13: { bg_width: 640, bg_height: 480, classic: '/c.png', hd: '/c.webp', sprites: {}, entries: [] },
              14: { bg_width: 640, bg_height: 480, classic: '/d.png', hd: '/d.webp', sprites: {}, entries: [] },
              51: { bg_width: 640, bg_height: 480, classic: '/e.png', hd: '/e.webp', sprites: {}, entries: [] },
              67: { bg_width: 640, bg_height: 480, classic: '/f.png', hd: '/f.webp', sprites: {}, entries: [] },
            },
            wav: {
              AMBNT1: '/amb1.wav',
              AMBNT4: '/amb4.wav',
              BTNCLIK1: '/click.wav',
            },
          }),
        };
      }
      return { ok: true, arrayBuffer: async () => new ArrayBuffer(8) };
    };

    const store = openStore(makeMemoryStorage());
    store.select(0, 'MOBY');

    let leftClicks = 0;
    let committedName = '';
    const registry = {
      1: (api) => ({
        draw() {
          api.bg(0);
          siteUI(api, {
            left: () => { leftClicks++; },
            right: () => {},
            tool: () => {},
            hint: [320, 240],
          });
        },
      }),
      4: (api) => ({
        draw() {
          api.bg(0);
          siteUI(api, { left: () => { leftClicks++; } });
        },
      }),
      13: (api) => ({
        draw() {
          api.nameInput(100, 100, 200, 40, 'MOBY', (v) => { committedName = v; });
        },
      }),
      14: () => ({ draw() {} }),
      51: () => ({ draw() {} }),
      67: () => ({ draw() {} }),
    };

    const engine = await boot(canvas, registry, store);

    // Rapid transition: go(1) then immediately go(4) before 1 resolves
    const p1 = engine.go(1);
    const p2 = engine.go(4);
    await Promise.all([p1, p2]);

    // Step one RAF frame
    nowMs += 16;
    rafQueue.shift()?.fn(nowMs);

    assert.equal(canvas.dataset.scene, '4');
    assert.equal(canvas.width, 2560); // 1280 CSS * 2x DPR
    assert.equal(canvas.height, 1920); // 960 CSS * 2x DPR

    // Accurate tap at 2x CSS scale (1280x960 -> logical 640x480)
    // Left button is at logical x=8..96, y=192..289 -> center ~(52, 240) -> CSS (104, 480)
    const onDown = canvasListeners.get('pointerdown');
    onDown({ clientX: 104, clientY: 480, pointerType: 'mouse' });
    assert.equal(leftClicks, 1);

    // Focus cleanup on scene change from 13 -> 67
    await engine.go(13);
    nowMs += 16;
    rafQueue.shift()?.fn(nowMs);
    assert.equal(nameEl.hidden, false);
    nameEl.value = 'ACE';
    nameListeners.get('blur')?.();
    assert.equal(committedName, 'ACE');

    await engine.go(67);
    assert.equal(nameEl.hidden, true);
    assert.ok(blurred >= 1);

    // Mute toggle
    engine.mute(true);
    assert.equal(masterGainVal, 0);
    assert.equal(store.read().muted, true);

    // Parent mapping check
    assert.equal(getParentScene(4), 11);
    assert.equal(getParentScene(71), 7);
    assert.equal(getParentScene(10), 13);

    engine.stop();
  } finally {
    globalThis.fetch = prevFetch;
    globalThis.requestAnimationFrame = prevRaf;
    globalThis.cancelAnimationFrame = prevCaf;
    globalThis.performance = prevPerf;
    globalThis.Image = prevImage;
    globalThis.window = prevWindow;
    globalThis.document = prevDocument;
    globalThis.AudioContext = prevAudio;
    globalThis.devicePixelRatio = prevDpr;
  }
});
