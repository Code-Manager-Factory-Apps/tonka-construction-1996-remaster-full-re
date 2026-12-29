/**
 * Scenes 15 (Sign-in Trailer) and 13 (Time Card).
 */
export function createSignInScene(api) {
  return {
    draw(t) {
      const { ctx } = api;
      api.bg(0);

      // Subtle animated pulse on the orange punch clock (around x=436..540, y=336..476)
      const glow = 0.35 + Math.sin(t * 4) * 0.2;
      ctx.save();
      ctx.strokeStyle = `rgba(255, 224, 64, ${glow.toFixed(2)})`;
      ctx.lineWidth = 4;
      ctx.strokeRect(444, 344, 90, 92);
      ctx.restore();

      // Prompt banner at top-right
      ctx.save();
      ctx.fillStyle = 'rgba(29, 29, 27, 0.85)';
      ctx.strokeStyle = '#f6c915';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(390, 16, 234, 68, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f6c915';
      ctx.font = 'bold 17px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('CLICK PUNCH CLOCK', 507, 38);
      ctx.fillStyle = '#ffffff';
      ctx.font = '14px Georgia, serif';
      ctx.fillText('to sign your Time Card!', 507, 62);
      ctx.restore();

      // Punch clock hotspot
      api.hit('punchclock', 440, 340, 100, 136, () => {
        api.sound('TIMECLOK');
        api.go(13);
      }, 'pointer');

      // Trailer door hotspot also opens time card
      api.hit('trailer', 10, 80, 90, 140, () => {
        api.sound('BTNCLIK1');
        api.go(13);
      }, 'pointer');
    },
  };
}

const SITE_GRID = [
  { id: 1, label: 'QUARRY', x: 56, y: 110, w: 180, h: 78, spr: 6 },
  { id: 2, label: 'AVALANCHE', x: 238, y: 110, w: 160, h: 116, spr: 7 },
  { id: 3, label: 'DESERT', x: 400, y: 110, w: 174, h: 78, spr: 8 },
  { id: 4, label: 'PARK', x: 56, y: 190, w: 180, h: 76, spr: 9 },
  { id: 5, label: 'CASTLE', x: 400, y: 190, w: 174, h: 76, spr: 10 },
  { id: 6, label: 'HI-RISE', x: 56, y: 268, w: 180, h: 74, spr: 11 },
  { id: 7, label: 'MONSTER', x: 238, y: 228, w: 160, h: 60, spr: 12 },
  { id: 8, label: 'DOZER', x: 400, y: 268, w: 174, h: 74, spr: 13 },
  { id: 9, label: 'GRADER', x: 238, y: 290, w: 160, h: 52, spr: 0 },
];

export function createTimeCardScene(api) {
  let selectedSlot = api.state().active ?? 0;
  let leaving = false;

  return {
    dispose() {
      leaving = true;
      const el = typeof document !== 'undefined' ? document.getElementById('name') : null;
      if (el) {
        el.style.display = 'none';
        el.hidden = true;
      }
    },
    draw() {
      const { ctx } = api;
      api.bg(0);

      const st = api.state();
      if (selectedSlot < 0 || selectedSlot > 3) selectedSlot = 0;
      const card = st.cards[selectedSlot];

      // Name input inside the red name rectangle (124, 60, 250, 26)
      const currentName = card?.name ?? '';
      if (!leaving) {
        api.nameInput(124, 60, 250, 26, currentName, (val) => {
          const trimmed = String(val || '').trim();
          if (trimmed) {
            api.select(selectedSlot, trimmed);
          }
        });
      }

      // Draw 3x3 grid stamps for active card
      const stamps = new Set(card?.stamps || []);
      for (const box of SITE_GRID) {
        if (stamps.has(box.id)) {
          // Draw real 1996 stamp sprite centered in box, plus crisp stamp badge
          api.sprite(13, box.spr, 0, box.x + box.w / 2, box.y + box.h / 2, 'center', 0.68);
          ctx.save();
          ctx.strokeStyle = '#c80f2e';
          ctx.lineWidth = 2;
          ctx.strokeRect(box.x + 12, box.y + 8, box.w - 24, box.h - 16);
          ctx.restore();
        } else {
          ctx.save();
          ctx.fillStyle = 'rgba(130, 110, 40, 0.45)';
          ctx.font = 'bold 12px Georgia, serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(box.label, box.x + box.w / 2, box.y + box.h / 2);
          ctx.restore();
        }
      }

      // "TIME CARD" label bottom-right (matching s2.png)
      ctx.save();
      ctx.fillStyle = '#c80f2e';
      ctx.font = 'bold 22px Georgia, "Times New Roman", serif';
      ctx.textAlign = 'right';
      ctx.fillText('TIME CARD', 568, 424);
      ctx.fillRect(410, 430, 158, 2);
      ctx.restore();

      // 4 player slot tabs along the bottom red base (y=438..474)
      for (let i = 0; i < 4; i++) {
        const sx = 46 + i * 114;
        const sy = 440;
        const sw = 106;
        const sh = 32;
        const c = st.cards[i];
        const isSel = i === selectedSlot;

        ctx.save();
        ctx.fillStyle = isSel ? '#f6c915' : '#8c1018';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = isSel ? 3 : 1.5;
        ctx.beginPath();
        ctx.roundRect(sx, sy, sw, sh, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isSel ? '#1d1d1b' : '#ffffff';
        ctx.font = 'bold 13px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const label = c ? `${c.name} (${c.stamps.length})` : `SLOT ${i + 1}`;
        ctx.fillText(label.slice(0, 13), sx + sw / 2, sy + sh / 2);
        ctx.restore();

        api.hit(`slot_${i}`, sx, sy, sw, sh, () => {
          api.sound('BTNCLIK1');
          selectedSlot = i;
          if (st.cards[i]) {
            api.select(i, st.cards[i].name);
          }
        }, 'pointer');
      }

      // "NEW CARD" reset button bottom-right (x=506, y=440, w=116, h=32)
      ctx.save();
      ctx.fillStyle = '#2b2b28';
      ctx.strokeStyle = '#f6c915';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(506, 440, 116, 32, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f6c915';
      ctx.font = 'bold 12px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('NEW CARD', 564, 456);
      ctx.restore();

      api.hit('new_card', 506, 440, 116, 32, () => {
        api.sound('BTNCLIK2');
        api.reset(selectedSlot);
      }, 'pointer');

      // Thumbs-up OK button bottom-left (x=92, y=336)
      api.sprite(13, 32, 0, 92, 336, 'tl', 1);
      api.hit('ok', 92, 336, 84, 97, () => {
        leaving = true;
        const el = typeof document !== 'undefined' ? document.getElementById('name') : null;
        if (el) {
          el.style.display = 'none';
          el.hidden = true;
        }
        api.sound('TIMECLOK');
        const activeCard = api.state().cards[selectedSlot];
        if (!activeCard) {
          api.select(selectedSlot, `BUILDER ${selectedSlot + 1}`);
        } else {
          api.select(selectedSlot, activeCard.name);
        }
        api.go(10);
      }, 'pointer');
    },
  };
}
