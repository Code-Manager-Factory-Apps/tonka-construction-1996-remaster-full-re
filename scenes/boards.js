/**
 * Board & Certificate scenes:
 * - 51-59: Help boards
 * - 14: Vehicle Info board
 * - 61-68: Certificates
 */

const HELP_BOXES = [
  { idx: 0, cap: 4, x: 130, y: 101 },
  { idx: 1, cap: 5, x: 351, y: 101 },
  { idx: 2, cap: 6, x: 130, y: 266 },
  { idx: 3, cap: 7, x: 351, y: 266 },
];

export function createHelpScene(api) {
  return {
    draw() {
      const { ctx } = api;
      api.bg(0);

      for (const box of HELP_BOXES) {
        api.sprite(api.id, box.idx, 0, box.x, box.y, 'tl', 1);
        api.sprite(api.id, box.cap, 0, box.x + 78, box.y + 124, 'center', 0.88);
      }

      // Title banner
      ctx.save();
      ctx.fillStyle = '#1d1d1b';
      ctx.font = 'bold 20px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('HOW TO PLAY', 320, 74);
      ctx.restore();

      // Back button (top-left & bottom-right)
      ctx.save();
      ctx.fillStyle = '#f6c915';
      ctx.strokeStyle = '#1d1d1b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(16, 16, 110, 40, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1d1d1b';
      ctx.font = 'bold 16px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('◀ BACK', 71, 36);
      ctx.restore();

      api.hit('back', 16, 16, 110, 40, () => {
        api.sound('BTNCLIK1');
        api.back();
      }, 'pointer');
    },
  };
}

const INFO_ITEMS = [
  { idx: 0, label: 'Dump Truck' },
  { idx: 1, label: 'Bulldozer' },
  { idx: 2, label: 'Front Loader' },
  { idx: 3, label: 'Road Grader' },
  { idx: 4, label: 'Crane' },
  { idx: 5, label: 'Monster Truck' },
];

export function createInfoScene(api) {
  return {
    draw(t) {
      const { ctx } = api;
      api.bg(0);

      // Center hazard board card
      ctx.save();
      ctx.fillStyle = '#fffdf0';
      ctx.strokeStyle = '#1d1d1b';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(54, 48, 532, 384, 14);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#c80f2e';
      ctx.font = 'bold 24px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('TONKA VEHICLE INFO', 320, 84);
      ctx.restore();

      for (let i = 0; i < INFO_ITEMS.length; i++) {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const cx = 148 + col * 172;
        const cy = 175 + row * 145;
        const bob = Math.sin(t * 2 + i) * 2;

        api.sprite(14, INFO_ITEMS[i].idx, 0, cx, cy + bob, 'center', 0.85);

        ctx.save();
        ctx.fillStyle = '#1d1d1b';
        ctx.font = 'bold 14px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(INFO_ITEMS[i].label, cx, cy + 72);
        ctx.restore();
      }

      // Back button
      ctx.save();
      ctx.fillStyle = '#f6c915';
      ctx.strokeStyle = '#1d1d1b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(24, 16, 110, 40, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1d1d1b';
      ctx.font = 'bold 16px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('◀ BACK', 79, 36);
      ctx.restore();

      api.hit('back', 24, 16, 110, 40, () => {
        api.sound('BTNCLIK1');
        api.back();
      }, 'pointer');
    },
  };
}

const CERT_SLOTS = {
  61: { x: 320, y: 272, color: '#4a2508', size: 34, next: 1 },
  62: { x: 432, y: 126, color: '#ffffff', size: 30, next: 2 },
  63: { x: 320, y: 224, color: '#ffffff', size: 32, next: 3 },
  64: { x: 320, y: 214, color: '#2b1b0a', size: 32, next: 4 },
  65: { x: 320, y: 64, color: '#4a2c16', size: 28, next: 5 },
  66: { x: 320, y: 224, color: '#3b240b', size: 32, next: 6 },
  67: { x: 320, y: 212, color: '#202830', size: 26, next: 12 },
  68: { x: 320, y: 256, color: '#3d1c02', size: 30, next: 10 },
};

export function createCertScene(api) {
  const cfg = CERT_SLOTS[api.id] || CERT_SLOTS[61];
  let recordedFinale = false;

  return {
    draw() {
      const { ctx } = api;
      api.bg(0);

      if (api.id === 68 && !recordedFinale) {
        recordedFinale = true;
        api.save({ finale: true });
      }

      const st = api.state();
      const playerName = (st.active !== null && st.cards[st.active]?.name) || 'TONKA BUILDER';

      // Draw player's name in authentic Times-like serif
      ctx.save();
      ctx.fillStyle = cfg.color;
      ctx.font = `bold ${cfg.size}px Georgia, "Times New Roman", serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(playerName, cfg.x, cfg.y);
      ctx.restore();

      // Continue button (bottom-right)
      ctx.save();
      ctx.fillStyle = '#f6c915';
      ctx.strokeStyle = '#1d1d1b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(458, 418, 162, 44, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1d1d1b';
      ctx.font = 'bold 18px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('CONTINUE ▶', 539, 440);
      ctx.restore();

      api.hit('continue', 458, 418, 162, 44, () => {
        api.sound('BTNCLIK1');
        api.go(cfg.next);
      }, 'pointer');
    },
  };
}
