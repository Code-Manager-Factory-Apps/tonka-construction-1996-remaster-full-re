import { siteUI } from '../shared/controls.js';

const SITE_CONFIGS = {
  1: {
    title: 'Quarry Site',
    hint: 'Click the boulders and dump truck to clear & crush!',
    sound: 'THUDSTON',
    toolIdx: 96,
    tasks: [
      { key: 't1', label: 'Haul Boulder 1', spr: 3, x: 115, y: 220, w: 130, h: 115 },
      { key: 't2', label: 'Load Dump Truck', spr: 0, x: 260, y: 255, w: 145, h: 125 },
      { key: 't3', label: 'Crush & Clear Pit', spr: 4, x: 405, y: 185, w: 135, h: 110 },
    ],
  },
  2: {
    title: 'Mount Tonka Avalanche',
    hint: 'Plow the snowdrifts to reopen the mountain road!',
    sound: 'BLADE',
    toolIdx: 123,
    tasks: [
      { key: 't1', label: 'Plow Snowdrift 1', spr: 0, x: 115, y: 215, w: 130, h: 108 },
      { key: 't2', label: 'Clear Rescue Loader', spr: 2, x: 255, y: 245, w: 145, h: 125 },
      { key: 't3', label: 'Open Mountain Pass', spr: 4, x: 405, y: 200, w: 130, h: 110 },
    ],
  },
  3: {
    title: 'Desert Highway',
    hint: 'Grade the sand and bridge the canyon highway!',
    sound: 'CEMENT',
    toolIdx: 277,
    tasks: [
      { key: 't1', label: 'Grade Desert Sand', spr: 2, x: 115, y: 215, w: 130, h: 110 },
      { key: 't2', label: 'Air-Lift Bridge Span', spr: 0, x: 255, y: 195, w: 145, h: 130 },
      { key: 't3', label: 'Pave Canyon Road', spr: 4, x: 405, y: 235, w: 130, h: 95 },
    ],
  },
  4: {
    title: 'TonkaCity Park',
    hint: 'Lay the park stones and plant trees for TonkaCity!',
    sound: 'SPLASH',
    toolIdx: 76,
    tasks: [
      { key: 't1', label: 'Excavate Pond', spr: 2, x: 150, y: 210, w: 180, h: 115 },
      { key: 't2', label: 'Place Park Stones', spr: 3, x: 340, y: 180, w: 175, h: 110 },
      { key: 't3', label: 'Plant Trees & Path', spr: 0, x: 255, y: 265, w: 180, h: 140 },
    ],
  },
  5: {
    title: 'Tonka Castle',
    hint: 'Raise the stone walls and towers of Tonka Castle!',
    sound: 'THUDSTON',
    toolIdx: 154,
    tasks: [
      { key: 't1', label: 'Clear Foundation', spr: 3, x: 155, y: 215, w: 180, h: 115 },
      { key: 't2', label: 'Stack Castle Walls', spr: 2, x: 335, y: 175, w: 165, h: 145 },
      { key: 't3', label: 'Set Keep Towers', spr: 0, x: 250, y: 250, w: 180, h: 140 },
    ],
  },
  6: {
    title: 'TonkaCity Hi-Rise',
    hint: 'Lift steel beams with the crane to top out the Hi-Rise!',
    sound: 'CRANE1',
    toolIdx: 189,
    tasks: [
      { key: 't1', label: 'Pour Footings', spr: 4, x: 160, y: 215, w: 180, h: 115 },
      { key: 't2', label: 'Hoist Steel Beams', spr: 2, x: 330, y: 165, w: 170, h: 165 },
      { key: 't3', label: 'Top Out Hi-Rise', spr: 0, x: 250, y: 245, w: 180, h: 140 },
    ],
  },
};

export function createSiteScene(api) {
  const cfg = SITE_CONFIGS[api.id] || SITE_CONFIGS[1];
  const mod = api.cat?.modules?.[String(api.id)];
  const maxPan = Math.max(0, (mod?.bg_width || 640) - 640);

  let cameraX = 0;
  let targetX = 0;
  let activeAnim = null; // { key, timer }
  let winDelay = -1;

  const saved = api.state().cards?.[api.state().active]?.progress?.[String(api.id)];
  const completed = new Set(Array.isArray(saved?.done) ? saved.done : []);

  function stepPan(dir) {
    if (maxPan <= 0) return;
    targetX = Math.max(0, Math.min(maxPan, targetX + dir * 320));
  }

  return {
    draw(t, dt) {
      const { ctx } = api;

      // Smooth 60fps camera pan
      cameraX += (targetX - cameraX) * Math.min(1, dt * 8);
      api.bg(cameraX);

      if (activeAnim) {
        activeAnim.timer += dt;
        if (activeAnim.timer >= 0.85) activeAnim = null;
      }

      if (winDelay >= 0) {
        winDelay -= dt;
        if (winDelay <= 0) {
          winDelay = -1;
          api.win();
          return;
        }
      }

      // Draw & register interactive task props
      for (const task of cfg.tasks) {
        const sx = task.x - cameraX * 0.45;
        const sy = task.y;
        const isDone = completed.has(task.key);
        const isAnimating = activeAnim?.key === task.key;

        const frames = mod?.sprites?.[String(task.spr)] || [];
        let frameIdx = 0;
        if (frames.length > 1) {
          if (isAnimating) {
            frameIdx = Math.floor((activeAnim.timer * 14) % frames.length);
          } else if (isDone) {
            frameIdx = frames.length - 1;
          } else {
            frameIdx = Math.floor((t * 3) % Math.min(4, frames.length));
          }
        }

        const bob = isDone ? 0 : Math.sin(t * 2.4 + task.x) * 2;
        if (frames.length > 0) {
          api.sprite(api.id, task.spr, frameIdx, sx, sy + bob, 'tl', 0.85);
        }

        // Task status pill above hotspot
        ctx.save();
        ctx.fillStyle = isDone ? '#1e6b34' : '#f6c915';
        ctx.strokeStyle = '#1d1d1b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(sx + 8, sy - 22, 134, 24, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isDone ? '#ffffff' : '#1d1d1b';
        ctx.font = 'bold 12px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(isDone ? `✓ ${task.label}` : `▶ ${task.label}`, sx + 75, sy - 10);
        ctx.restore();

        if (sx + task.w > 0 && sx < 640) {
          api.hit(task.key, Math.max(0, sx), sy - 24, Math.min(task.w, 640 - sx), task.h + 24, () => {
            api.sound(cfg.sound);
            activeAnim = { key: task.key, timer: 0 };
            if (!completed.has(task.key)) {
              completed.add(task.key);
              api.save({ done: Array.from(completed) });
              if (completed.size >= cfg.tasks.length) {
                winDelay = 0.7;
              }
            }
          }, 'pointer');
        }
      }

      // Helper speech bubble (top-center)
      ctx.save();
      ctx.fillStyle = '#fffdf0';
      ctx.strokeStyle = '#1d1d1b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(96, 14, 448, 50, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1d1d1b';
      ctx.font = 'bold 13px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${cfg.title} (${completed.size}/${cfg.tasks.length}): ${cfg.hint}`, 320, 39);
      ctx.restore();

      // Standard site UI (Back diamond, L/R yellow diamonds, ? help, i info, tool strip)
      siteUI(api, {
        left: maxPan > 0 ? () => stepPan(-1) : undefined,
        right: maxPan > 0 ? () => stepPan(1) : undefined,
        info: [api.id, cfg.toolIdx, 0],
        hint: `${completed.size}/${cfg.tasks.length} jobs done`,
        tool: () => {
          // Clicking tool strip completes next incomplete task for young kids
          const next = cfg.tasks.find((item) => !completed.has(item.key));
          if (next) {
            api.sound(cfg.sound);
            activeAnim = { key: next.key, timer: 0 };
            completed.add(next.key);
            api.save({ done: Array.from(completed) });
            if (completed.size >= cfg.tasks.length) winDelay = 0.7;
          } else {
            api.win();
          }
        },
      });
    },
  };
}
