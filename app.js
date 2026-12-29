import { openStore } from './shared/state.js';
import { boot } from './shared/runtime.js';
import { createTitleScene } from './scenes/title.js';
import { createSignInScene, createTimeCardScene } from './scenes/signin.js';
import {
  createMainMapScene,
  createCityMapScene,
  createGarageHubScene,
  createCityOverviewScene,
} from './scenes/hubs.js';
import { createSiteScene } from './scenes/sites.js';
import { createGarageBayScene, createInteriorScene } from './scenes/garage.js';
import { createHelpScene, createInfoScene, createCertScene } from './scenes/boards.js';

const registry = {
  0: createTitleScene,
  1: createSiteScene,
  2: createSiteScene,
  3: createSiteScene,
  4: createSiteScene,
  5: createSiteScene,
  6: createSiteScene,
  7: createGarageBayScene,
  8: createGarageBayScene,
  9: createGarageBayScene,
  10: createMainMapScene,
  11: createCityMapScene,
  12: createGarageHubScene,
  13: createTimeCardScene,
  14: createInfoScene,
  15: createSignInScene,
  16: createCityOverviewScene,
  71: createInteriorScene,
  81: createInteriorScene,
  91: createInteriorScene,
};

for (let i = 51; i <= 59; i++) {
  registry[i] = createHelpScene;
}
for (let i = 61; i <= 68; i++) {
  registry[i] = createCertScene;
}

const canvas = document.getElementById('game');
const playerPill = document.getElementById('player-pill');
const btnCard = document.getElementById('btn-card');
const btnSound = document.getElementById('btn-sound');
const btnClassic = document.getElementById('btn-classic');
const btnFull = document.getElementById('btn-full');
const btnAbout = document.getElementById('btn-about');
const aboutDialog = document.getElementById('about-dialog');

const store = openStore();

function syncShellUI(_sceneId, state) {
  const card = state.active !== null ? state.cards[state.active] : null;
  playerPill.textContent = card
    ? `${card.name} — ${card.stamps.length}/9 stamps`
    : 'No Time Card';
  btnSound.textContent = state.muted ? 'Sound: OFF' : 'Sound: ON';
  btnClassic.textContent = state.classic ? 'Classic 1996' : 'HD Remaster';
}

const engine = await boot(canvas, registry, store, syncShellUI);
window.__tonka = engine;

// Always boot straight into the Title Screen (Scene 0)
await engine.go(0);

btnCard.addEventListener('click', () => {
  engine.go(13);
});

btnSound.addEventListener('click', () => {
  const st = store.read();
  engine.mute(!st.muted);
});

btnClassic.addEventListener('click', () => {
  const st = store.read();
  engine.classic(!st.classic);
});

btnFull.addEventListener('click', () => {
  const wrap = document.getElementById('stage-wrap');
  if (!document.fullscreenElement) {
    wrap.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
});

btnAbout.addEventListener('click', () => {
  aboutDialog.showModal?.();
});
