export const STORAGE_KEY = 'tonka96.v1';

const LEGACY_KEYS = ['tonka96', 'tonka96.v0', 'tonka_save', 'tonka96_state'];
const MAX_NAME_LEN = 16;

export function isPlayableScene(id) {
  if (!Number.isInteger(id)) return false;
  return (id >= 1 && id <= 12) || id === 16 || id === 71 || id === 81 || id === 91;
}

export function validateName(name) {
  if (typeof name !== 'string') return '';
  const cleaned = name
    .replace(/[\x00-\x1f\x7f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_NAME_LEN)
    .trim();
  return cleaned;
}

function emptyState() {
  return {
    v: 1,
    active: null,
    cards: [null, null, null, null],
    muted: false,
    classic: false,
  };
}

function normalizeStamps(raw) {
  if (!Array.isArray(raw)) return [];
  const set = new Set();
  for (const item of raw) {
    const n = Number(item);
    if (Number.isInteger(n) && n >= 1 && n <= 9) {
      set.add(n);
    }
  }
  return Array.from(set).sort((a, b) => a - b);
}

function normalizeProgress(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out = {};
  for (const [k, v] of Object.entries(raw)) {
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      out[k] = structuredClone(v);
    }
  }
  return out;
}

function sanitizeCard(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const name = validateName(raw.name);
  if (!name) return null;
  const lastRaw = Number(raw.last);
  const last = isPlayableScene(lastRaw) ? lastRaw : 10;
  return {
    name,
    stamps: normalizeStamps(raw.stamps),
    last,
    progress: normalizeProgress(raw.progress),
    finale: Boolean(raw.finale),
  };
}

function migrateState(raw) {
  const base = emptyState();
  if (!raw || typeof raw !== 'object') return base;

  // Handle legacy array-of-cards shape
  if (Array.isArray(raw)) {
    for (let i = 0; i < 4; i++) {
      base.cards[i] = sanitizeCard(raw[i]);
    }
    return base;
  }

  const rawCards = Array.isArray(raw.cards)
    ? raw.cards
    : Array.isArray(raw.players)
      ? raw.players
      : [];

  for (let i = 0; i < 4; i++) {
    base.cards[i] = sanitizeCard(rawCards[i]);
  }

  const activeNum = raw.active;
  if (Number.isInteger(activeNum) && activeNum >= 0 && activeNum <= 3 && base.cards[activeNum]) {
    base.active = activeNum;
  } else {
    base.active = null;
  }

  base.muted = Boolean(raw.muted);
  base.classic = Boolean(raw.classic);
  return base;
}

function safeGet(storage, key) {
  if (!storage || typeof storage.getItem !== 'function') return null;
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(storage, key, value) {
  if (!storage || typeof storage.setItem !== 'function') return false;
  try {
    storage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function loadInitial(storage) {
  const currentRaw = safeGet(storage, STORAGE_KEY);
  if (currentRaw !== null) {
    try {
      const parsed = JSON.parse(currentRaw);
      const migrated = migrateState(parsed);
      if (!parsed || typeof parsed !== 'object' || parsed.v !== 1) {
        safeSet(storage, STORAGE_KEY, JSON.stringify(migrated));
      }
      return migrated;
    } catch {
      const fresh = emptyState();
      safeSet(storage, STORAGE_KEY, JSON.stringify(fresh));
      return fresh;
    }
  }

  for (const legacyKey of LEGACY_KEYS) {
    const legacyRaw = safeGet(storage, legacyKey);
    if (legacyRaw !== null) {
      try {
        const parsed = JSON.parse(legacyRaw);
        const migrated = migrateState(parsed);
        safeSet(storage, STORAGE_KEY, JSON.stringify(migrated));
        return migrated;
      } catch {
        // Ignore malformed legacy entry and continue
      }
    }
  }

  const fresh = emptyState();
  safeSet(storage, STORAGE_KEY, JSON.stringify(fresh));
  return fresh;
}

function assertSlot(slot) {
  if (!Number.isInteger(slot) || slot < 0 || slot > 3) {
    throw new RangeError(`Invalid card slot: ${slot}`);
  }
}

export function openStore(storage = typeof globalThis.localStorage !== 'undefined' ? globalThis.localStorage : null) {
  let state = loadInitial(storage);

  function persist() {
    safeSet(storage, STORAGE_KEY, JSON.stringify(state));
  }

  function read() {
    return structuredClone(state);
  }

  function select(slot, name) {
    assertSlot(slot);
    const existing = state.cards[slot];

    if (name === undefined) {
      if (!existing) {
        throw new Error(`Card slot ${slot} is empty; name is required`);
      }
      state.active = slot;
      persist();
      return structuredClone(existing);
    }

    const clean = validateName(name);
    if (!clean) {
      throw new Error('Invalid player name');
    }

    if (existing) {
      existing.name = clean;
    } else {
      state.cards[slot] = {
        name: clean,
        stamps: [],
        last: 10,
        progress: {},
        finale: false,
      };
    }
    state.active = slot;
    persist();
    return structuredClone(state.cards[slot]);
  }

  function reset(slot) {
    assertSlot(slot);
    state.cards[slot] = null;
    if (state.active === slot) {
      state.active = null;
    }
    persist();
    return read();
  }

  function patch(fields) {
    if (!fields || typeof fields !== 'object' || Array.isArray(fields)) {
      return read();
    }

    if ('muted' in fields) {
      state.muted = Boolean(fields.muted);
    }
    if ('classic' in fields) {
      state.classic = Boolean(fields.classic);
    }

    const card = state.active !== null ? state.cards[state.active] : null;
    if (card) {
      if ('name' in fields) {
        const clean = validateName(fields.name);
        if (clean) card.name = clean;
      }
      if ('stamps' in fields) {
        card.stamps = normalizeStamps(fields.stamps);
      }
      if ('last' in fields) {
        const nextLast = Number(fields.last);
        if (isPlayableScene(nextLast)) {
          card.last = nextLast;
        }
      }
      if ('progress' in fields && fields.progress && typeof fields.progress === 'object' && !Array.isArray(fields.progress)) {
        card.progress = {
          ...card.progress,
          ...normalizeProgress(fields.progress),
        };
      }
      if ('finale' in fields) {
        card.finale = Boolean(fields.finale);
      }
    }

    persist();
    return read();
  }

  function finish(site) {
    if (!Number.isInteger(site) || site < 1 || site > 9) {
      throw new RangeError(`Invalid site id: ${site}`);
    }
    const card = state.active !== null ? state.cards[state.active] : null;
    if (card && !card.stamps.includes(site)) {
      card.stamps = [...card.stamps, site].sort((a, b) => a - b);
      persist();
    }
    return site >= 1 && site <= 6 ? 60 + site : 67;
  }

  return {
    read,
    select,
    reset,
    patch,
    finish,
  };
}
