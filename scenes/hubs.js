/**
 * Hub scenes: 10 (Main Map), 11 (City Map), 12 (Garage Hub), 16 (City Overview).
 */

function drawLabelTag(ctx, x, y, text, done = false) {
  ctx.save();
  ctx.font = 'bold 13px Georgia, serif';
  const w = Math.max(84, ctx.measureText(text).width + 20);
  const h = 24;
  ctx.fillStyle = done ? '#1e6b34' : 'rgba(29, 29, 27, 0.86)';
  ctx.strokeStyle = '#f6c915';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - h / 2, w, h, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(done ? `✓ ${text}` : text, x, y + 1);
  ctx.restore();
}

export function createMainMapScene(api) {
  return {
    draw(t) {
      const { ctx } = api;
      api.bg(0);
      // Sky & clouds overlay (covers 0x0F green key in module10_background)
      api.sprite(10, 37, 0, 0, 0, 'tl', 1);

      const st = api.state();
      const card = st.active !== null ? st.cards[st.active] : null;
      const stamps = new Set(card?.stamps || []);

      // Punch clock bottom-left (overlay_043, 76x158) -> Time Card (13)
      api.sprite(10, 43, 0, 33, 322, 'tl', 1);
      api.hit('timecard', 33, 322, 76, 158, () => {
        api.sound('TIMECLOK');
        api.go(13);
      }, 'pointer');

      // Landmarks
      const spots = [
        { key: 'quarry', id: 1, label: 'QUARRY', x: 145, y: 255, w: 145, h: 125, lx: 218, ly: 360, done: stamps.has(1) },
        { key: 'avalanche', id: 2, label: 'MOUNT TONKA', x: 345, y: 20, w: 270, h: 135, lx: 480, ly: 136, done: stamps.has(2) },
        { key: 'desert', id: 3, label: 'DESERT', x: 18, y: 95, w: 155, h: 160, lx: 96, ly: 242, done: stamps.has(3) },
        { key: 'city', id: 11, label: 'TONKA CITY', x: 410, y: 155, w: 205, h: 135, lx: 512, ly: 276, done: stamps.has(4) && stamps.has(5) && stamps.has(6) },
        { key: 'garage', id: 12, label: 'GARAGE', x: 315, y: 310, w: 160, h: 125, lx: 395, ly: 425, done: stamps.has(7) || stamps.has(8) || stamps.has(9) },
      ];

      for (const s of spots) {
        drawLabelTag(ctx, s.lx, s.ly, s.label, s.done);
        api.hit(s.key, s.x, s.y, s.w, s.h, () => {
          api.sound('BTNCLIK1');
          api.go(s.id);
        }, 'pointer');
      }

      // Master Builder Trophy (68) — always reachable when 6+ stamps or via trophy badge
      const allDone = [1, 2, 3, 4, 5, 6].every((id) => stamps.has(id)) && (stamps.has(7) || stamps.has(8) || stamps.has(9));
      const bob = Math.sin(t * 3) * 3;
      ctx.save();
      ctx.fillStyle = allDone ? '#f6c915' : 'rgba(29, 29, 27, 0.85)';
      ctx.strokeStyle = allDone ? '#c80f2e' : '#f6c915';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(474, 384 + bob, 152, 80, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = allDone ? '#1d1d1b' : '#ffffff';
      ctx.font = 'bold 14px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(card ? `${card.name}'s Crew` : 'Tonka Crew', 550, 405 + bob);
      ctx.font = 'bold 13px Georgia, serif';
      ctx.fillText(`${stamps.size} / 9 Sites Done`, 550, 426 + bob);
      ctx.fillStyle = allDone ? '#c80f2e' : '#f6c915';
      ctx.fillText(allDone ? '★ TROPHY READY! ★' : 'Master Trophy →', 550, 448 + bob);
      ctx.restore();

      api.hit('trophy', 474, 384, 152, 80, () => {
        api.sound('PAGEOPEN');
        api.go(68);
      }, 'pointer');
    },
  };
}

export function createCityMapScene(api) {
  return {
    draw(t) {
      const { ctx } = api;
      api.bg(0);
      // Sky & clouds overlay (covers 0x0F green key in module10_background)
      api.sprite(10, 37, 0, 0, 0, 'tl', 1);

      const st = api.state();
      const stamps = new Set((st.active !== null ? st.cards[st.active]?.stamps : []) || []);

      // 3 City sites using real m11 overlay sprites
      const frame = Math.floor(t * 2) % 2;
      api.sprite(11, 0, frame, 44, 14, 'tl', 0.85);
      api.sprite(11, 1, frame, 404, 24, 'tl', 0.85);
      api.sprite(11, 2, frame, 114, 232, 'tl', 0.85);

      drawLabelTag(ctx, 136, 178, 'PARK', stamps.has(4));
      api.hit('park', 44, 14, 184, 165, () => {
        api.sound('BTNCLIK1');
        api.go(4);
      }, 'pointer');

      drawLabelTag(ctx, 492, 188, 'CASTLE', stamps.has(5));
      api.hit('castle', 404, 24, 180, 165, () => {
        api.sound('BTNCLIK1');
        api.go(5);
      }, 'pointer');

      drawLabelTag(ctx, 206, 396, 'HI-RISE', stamps.has(6));
      api.hit('hirise', 114, 232, 184, 165, () => {
        api.sound('BTNCLIK1');
        api.go(6);
      }, 'pointer');

      // City Overview (16) button top-center
      drawLabelTag(ctx, 304, 32, 'CITY OVERVIEW', false);
      api.hit('overview', 232, 16, 144, 32, () => {
        api.sound('BTNCLIK2');
        api.go(16);
      }, 'pointer');

      // Back to Main Map (10) on yellow U-turn sign bottom-left
      api.hit('back', 10, 404, 72, 68, () => {
        api.sound('BTNCLIK1');
        api.go(10);
      }, 'pointer');

      // Help (55) bottom-right
      api.sprite(11, 16, 0, 594, 380, 'tl', 1);
      api.hit('help', 586, 380, 44, 96, () => {
        api.sound('PAGEOPEN');
        api.go(55);
      }, 'pointer');
    },
  };
}

export function createGarageHubScene(api) {
  return {
    draw(t) {
      const { ctx } = api;
      api.bg(0);
      // Sky & clouds overlay (covers 0x0F green key in module10_background)
      api.sprite(10, 37, 0, 0, 0, 'tl', 1);

      const st = api.state();
      const stamps = new Set((st.active !== null ? st.cards[st.active]?.stamps : []) || []);
      const bob = Math.sin(t * 2.5) * 2;

      // 3 Garage Bay vehicles (real m12 idx 0, 1, 2)
      api.sprite(12, 0, 0, 26, 224 + bob, 'tl', 0.9);
      api.sprite(12, 1, 0, 250, 234 + bob, 'tl', 0.9);
      api.sprite(12, 2, 0, 434, 240 + bob, 'tl', 0.9);

      drawLabelTag(ctx, 134, 382, 'MONSTER TRUCK', stamps.has(7));
      api.hit('monster', 26, 224, 216, 155, () => {
        api.sound('BTNCLIK1');
        api.go(7);
      }, 'pointer');

      drawLabelTag(ctx, 330, 406, 'DOZER', stamps.has(8));
      api.hit('dozer', 250, 234, 160, 168, () => {
        api.sound('BTNCLIK1');
        api.go(8);
      }, 'pointer');

      drawLabelTag(ctx, 526, 356, 'GRADER', stamps.has(9));
      api.hit('grader', 434, 240, 188, 114, () => {
        api.sound('BTNCLIK1');
        api.go(9);
      }, 'pointer');

      // Mechanic Cert plaque (67) on bulletin board
      api.sprite(12, 18, 0, 502, 98, 'tl', 1);
      api.hit('cert67', 502, 98, 72, 49, () => {
        api.sound('PAGEOPEN');
        api.go(67);
      }, 'pointer');

      // Back to Main Map (10) on yellow U-turn sign
      api.hit('back', 424, 92, 72, 68, () => {
        api.sound('BTNCLIK1');
        api.go(10);
      }, 'pointer');
    },
  };
}

export function createCityOverviewScene(api) {
  return {
    draw() {
      const { ctx } = api;
      api.bg(0);

      drawLabelTag(ctx, 124, 210, 'PARK (4)', false);
      api.hit('park', 24, 80, 196, 240, () => {
        api.sound('BTNCLIK1');
        api.go(4);
      }, 'pointer');

      drawLabelTag(ctx, 324, 210, 'CASTLE (5)', false);
      api.hit('castle', 226, 80, 196, 240, () => {
        api.sound('BTNCLIK1');
        api.go(5);
      }, 'pointer');

      drawLabelTag(ctx, 520, 210, 'HI-RISE (6)', false);
      api.hit('hirise', 424, 80, 196, 240, () => {
        api.sound('BTNCLIK1');
        api.go(6);
      }, 'pointer');

      drawLabelTag(ctx, 64, 34, '← CITY MAP', false);
      api.hit('back', 12, 16, 110, 36, () => {
        api.sound('BTNCLIK1');
        api.go(11);
      }, 'pointer');
    },
  };
}
