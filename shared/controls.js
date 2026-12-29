function findEntry(mod, predicate) {
  const entries = mod?.entries;
  if (!Array.isArray(entries)) return null;
  for (const e of entries) {
    if (predicate(e)) return e;
  }
  return null;
}

function drawDiamond(ctx, cx, cy, size, fill, stroke, dir) {
  const r = size / 2;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx + r, cy);
  ctx.lineTo(cx, cy + r);
  ctx.lineTo(cx - r, cy);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = stroke;
  ctx.stroke();

  // Arrow inside diamond
  ctx.fillStyle = stroke;
  ctx.beginPath();
  const s = r * 0.42;
  if (dir === 'left') {
    ctx.moveTo(cx - s, cy);
    ctx.lineTo(cx + s * 0.55, cy - s * 0.75);
    ctx.lineTo(cx + s * 0.55, cy + s * 0.75);
  } else {
    ctx.moveTo(cx + s, cy);
    ctx.lineTo(cx - s * 0.55, cy - s * 0.75);
    ctx.lineTo(cx - s * 0.55, cy + s * 0.75);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function hasSprite(cat, modId, idx) {
  const arr = cat?.modules?.[String(modId)]?.sprites?.[String(idx)];
  return Array.isArray(arr) && arr.length > 0;
}

export function siteUI(api, opts = {}) {
  const { left, right, tool, info, hint } = opts;
  const { ctx, cat, id } = api;
  const mod = cat?.modules?.[String(id)];

  // 1. Back button (grey diamond near 32,32)
  drawDiamond(ctx, 32, 32, 42, '#b8bec4', '#222222', 'left');
  api.hit('back', 8, 8, 48, 48, () => {
    api.sound('BTNCLIK1');
    api.back();
  }, 'pointer');

  // 2. Left / Right yellow diamond arrows
  const arrowModId = findEntry(mod, (e) => e.width === 88 && e.height === 97) ? id : 1;
  const arrowMod = cat?.modules?.[String(arrowModId)];
  const arrows = Array.isArray(arrowMod?.entries)
    ? arrowMod.entries.filter((e) => e.width === 88 && e.height === 97)
    : [];

  if (typeof left === 'function') {
    if (arrows[0] && hasSprite(cat, arrowModId, arrows[0].index)) {
      api.sprite(arrowModId, arrows[0].index, 0, 8, 192, 'tl');
    } else {
      drawDiamond(ctx, 44, 240, 56, '#f6c915', '#1d1d1b', 'left');
    }
    api.hit('left', 8, 192, 88, 97, () => {
      api.sound('BTNCLIK1');
      left();
    }, 'pointer');
  }

  if (typeof right === 'function') {
    if (arrows[1] && hasSprite(cat, arrowModId, arrows[1].index)) {
      api.sprite(arrowModId, arrows[1].index, 0, 544, 192, 'tl');
    } else {
      drawDiamond(ctx, 596, 240, 56, '#f6c915', '#1d1d1b', 'right');
    }
    api.hit('right', 544, 192, 88, 97, () => {
      api.sound('BTNCLIK1');
      right();
    }, 'pointer');
  }

  // 3. Help "?" button (bottom-left near 32,448 -> 50 + id)
  const helpEntry = findEntry(mod, (e) => e.nav_module === 50 + id);
  if (helpEntry && hasSprite(cat, id, helpEntry.index)) {
    api.sprite(id, helpEntry.index, 0, 12, 398, 'tl');
  } else {
    ctx.save();
    ctx.fillStyle = '#f6c915';
    ctx.strokeStyle = '#1d1d1b';
    ctx.lineWidth = 3;
    ctx.fillRect(12, 412, 40, 56);
    ctx.strokeRect(12, 412, 40, 56);
    ctx.fillStyle = '#1d1d1b';
    ctx.font = 'bold 28px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', 32, 441);
    ctx.restore();
  }
  api.hit('help', 12, 398, 40, 78, () => {
    api.sound('PAGEOPEN');
    api.go(50 + id);
  }, 'pointer');

  // 4. Info hotspot (-> 14)
  const infoEntry = findEntry(mod, (e) => e.nav_module === 14);
  if (infoEntry && hasSprite(cat, id, infoEntry.index)) {
    api.sprite(id, infoEntry.index, 0, 60, 404, 'tl');
  } else {
    ctx.save();
    ctx.fillStyle = '#e2e6ea';
    ctx.strokeStyle = '#1d1d1b';
    ctx.lineWidth = 2;
    ctx.fillRect(60, 420, 48, 48);
    ctx.strokeRect(60, 420, 48, 48);
    ctx.fillStyle = '#1d1d1b';
    ctx.font = 'bold 22px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('i', 84, 444);
    ctx.restore();
  }
  api.hit('info', 60, 404, 76, 72, () => {
    api.sound('BTNCLIK2');
    api.go(14);
  }, 'pointer');

  // 5. Bottom-right tool strip (x440..639, y392..479)
  ctx.save();
  ctx.fillStyle = '#2b2b28';
  ctx.strokeStyle = '#f6c915';
  ctx.lineWidth = 3;
  ctx.fillRect(440, 392, 199, 87);
  ctx.strokeRect(440, 392, 199, 87);
  ctx.restore();

  if (Array.isArray(info) && info.length >= 2) {
    const [toolMod, toolIdx, toolFrame = 0] = info;
    api.sprite(toolMod, toolIdx, toolFrame, 540, 435, 'center', 1);
  }

  if (typeof tool === 'function') {
    api.hit('tool', 440, 392, 199, 87, () => {
      api.sound('BTNCLIK3');
      tool();
    }, 'wrench');
  }

  // 6. Helper bubble / target hint at [x, y]
  if (Array.isArray(hint) && hint.length >= 2) {
    const hx = Math.max(24, Math.min(616, Number(hint[0]) || 0));
    const hy = Math.max(24, Math.min(456, Number(hint[1]) || 0));
    ctx.save();
    ctx.strokeStyle = '#f6c915';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(hx, hy, 18, 0, Math.PI * 2);
    ctx.stroke();

    // Helper speech bubble badge above target
    const bx = Math.max(12, Math.min(548, hx - 40));
    const by = hy > 56 ? hy - 48 : hy + 24;
    ctx.fillStyle = '#fff9db';
    ctx.strokeStyle = '#1d1d1b';
    ctx.lineWidth = 2;
    ctx.fillRect(bx, by, 80, 24);
    ctx.strokeRect(bx, by, 80, 24);
    ctx.fillStyle = '#1d1d1b';
    ctx.font = 'bold 12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CLICK HERE', bx + 40, by + 12);
    ctx.restore();
  }
}
