import { siteUI } from '../shared/controls.js';

const BAY_CONFIG = {
  7: { name: 'Monster Truck Bay', truckIdx: 0, interior: 71, toolIdx: 1 },
  8: { name: 'Bulldozer Bay', truckIdx: 1, interior: 81, toolIdx: 1 },
  9: { name: 'Road Grader Bay', truckIdx: 2, interior: 91, toolIdx: 1 },
};

const REPAIRS = [
  { key: 'tyres', label: 'Tyres / Tracks', x: 160, y: 295, w: 120, h: 52 },
  { key: 'battery', label: 'Battery', x: 295, y: 220, w: 110, h: 52 },
  { key: 'fuel', label: 'Fuel Tank', x: 430, y: 280, w: 110, h: 52 },
  { key: 'bolts', label: 'Engine Bolts', x: 285, y: 155, w: 125, h: 52 },
];

export function createGarageBayScene(api) {
  const cfg = BAY_CONFIG[api.id] || BAY_CONFIG[7];
  const saved = api.state().cards?.[api.state().active]?.progress?.[String(api.id)];
  const repaired = new Set(Array.isArray(saved?.done) ? saved.done : []);
  let sparkTimer = 0;

  return {
    draw(t, dt) {
      const { ctx } = api;
      api.bg(0);

      if (sparkTimer > 0) sparkTimer = Math.max(0, sparkTimer - dt);

      // Draw vehicle in bay (reuse m12 vehicle sprite if bay sprite missing)
      const bob = Math.sin(t * 2.2) * 2;
      api.sprite(12, cfg.truckIdx, 0, 320, 250 + bob, 'center', 1.25);

      // Header instruction
      ctx.save();
      ctx.fillStyle = '#fffdf0';
      ctx.strokeStyle = '#1d1d1b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(104, 14, 432, 48, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1d1d1b';
      ctx.font = 'bold 15px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${cfg.name}: ${repaired.size}/4 Repairs — Click parts with Wrench!`, 320, 38);
      ctx.restore();

      // 4 Repair Hotspots
      for (const r of REPAIRS) {
        const isDone = repaired.has(r.key);
        ctx.save();
        ctx.fillStyle = isDone ? '#1e6b34' : '#f6c915';
        ctx.strokeStyle = '#1d1d1b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(r.x, r.y, r.w, r.h, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isDone ? '#ffffff' : '#1d1d1b';
        ctx.font = 'bold 13px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(isDone ? `✓ ${r.label}` : `🔧 ${r.label}`, r.x + r.w / 2, r.y + r.h / 2);
        ctx.restore();

        api.hit(r.key, r.x, r.y, r.w, r.h, () => {
          api.sound('WRENCH');
          sparkTimer = 0.4;
          if (!repaired.has(r.key)) {
            repaired.add(r.key);
            api.save({ done: Array.from(repaired) });
          }
        }, 'wrench');
      }

      // Test Drive + Cert buttons when repaired (and always reachable for Test Drive)
      const ready = repaired.size >= REPAIRS.length;
      ctx.save();
      ctx.fillStyle = ready ? '#c80f2e' : '#3a3a36';
      ctx.strokeStyle = '#f6c915';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(140, 398, 150, 56, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 15px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('TEST DRIVE ▶', 215, 426);
      ctx.restore();

      api.hit('drive', 140, 398, 150, 56, () => {
        api.sound('HORN');
        api.go(cfg.interior);
      }, 'pointer');

      if (ready) {
        ctx.save();
        ctx.fillStyle = '#1e6b34';
        ctx.strokeStyle = '#f6c915';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(300, 398, 130, 56, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 14px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLAIM CERT ★', 365, 426);
        ctx.restore();

        api.hit('claim_cert', 300, 398, 130, 56, () => {
          api.sound('TIMECLOK');
          api.win();
        }, 'pointer');
      }

      siteUI(api, {
        info: [12, cfg.truckIdx, 0],
        hint: ready ? 'Ready for Test Drive!' : `${repaired.size}/4 repaired`,
        tool: () => {
          const next = REPAIRS.find((item) => !repaired.has(item.key));
          if (next) {
            api.sound('WRENCH');
            repaired.add(next.key);
            api.save({ done: Array.from(repaired) });
          } else {
            api.win();
          }
        },
      });
    },
  };
}

export function createInteriorScene(api) {
  let steerOffset = 0;

  return {
    draw(t) {
      const { ctx } = api;
      api.bg(0);

      // Draw dashboard/cab overlay (idx=0 is 640x480 cab overlay in 71/81/91)
      api.sprite(api.id, 0, 0, 0, 0, 'tl', 1);

      // Subtle road/steering indicator
      ctx.save();
      ctx.fillStyle = 'rgba(29, 29, 27, 0.84)';
      ctx.strokeStyle = '#f6c915';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(200, 426, 240, 40, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 14px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const dirText = steerOffset < 0 ? '◀ STEERING LEFT' : steerOffset > 0 ? 'STEERING RIGHT ▶' : 'CLICK WHEEL FOR HORN!';
      ctx.fillText(dirText, 320, 446);
      ctx.restore();

      // Steering wheel horn hotspot
      api.hit('horn', 145, 180, 140, 140, () => {
        api.sound('HORN');
        steerOffset = 0;
      }, 'pointer');

      // Back to garage bay (yellow U-turn sign top-left)
      api.hit('back', 6, 68, 60, 60, () => {
        api.sound('BTNCLIK1');
        api.back();
      }, 'pointer');

      // Left / Right steer buttons
      api.hit('steer_left', 16, 200, 72, 80, () => {
        api.sound('BTNCLIK2');
        steerOffset = -1;
      }, 'pointer');

      api.hit('steer_right', 552, 200, 72, 80, () => {
        api.sound('BTNCLIK2');
        steerOffset = 1;
      }, 'pointer');
    },
  };
}
