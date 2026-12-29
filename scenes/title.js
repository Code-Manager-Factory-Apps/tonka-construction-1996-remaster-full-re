/**
 * Scene 0: Title screen (reconstructed from refshots/s1.png).
 * Boots straight into the 1996 Tonka Construction lockup.
 */
export function createTitleScene(api) {
  let gravelPattern = null;

  function ensureGravel(ctx) {
    if (gravelPattern) return gravelPattern;
    if (typeof document === 'undefined') return null;
    const tile = document.createElement('canvas');
    tile.width = 64;
    tile.height = 64;
    const tctx = tile.getContext('2d');
    tctx.fillStyle = '#c4961a';
    tctx.fillRect(0, 0, 64, 64);
    // Deterministic 1996 dithered gravel speckles
    let seed = 1996;
    for (let i = 0; i < 420; i++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const x = seed % 64;
      const y = (seed >>> 8) % 64;
      const tone = (seed >>> 16) % 4;
      tctx.fillStyle = tone === 0 ? '#e5b828' : tone === 1 ? '#99700e' : tone === 2 ? '#d4a622' : '#7a5508';
      tctx.fillRect(x, y, 2, 2);
    }
    gravelPattern = ctx.createPattern(tile, 'repeat');
    return gravelPattern;
  }

  function drawPlate(ctx, t) {
    // Hazard-stripe backing bar behind Tonka plate
    ctx.save();
    ctx.translate(320, 210);

    // Black & yellow hazard pill
    const bx = -255, by = -42, bw = 510, bh = 88, br = 16;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, br);
    ctx.fillStyle = '#111111';
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#f5c211';
    for (let sx = -320; sx < 320; sx += 52) {
      ctx.beginPath();
      ctx.moveTo(sx, by);
      ctx.lineTo(sx + 26, by);
      ctx.lineTo(sx - 10, by + bh);
      ctx.lineTo(sx - 36, by + bh);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#111111';
    ctx.stroke();

    // White outer border of red Tonka plate
    ctx.beginPath();
    ctx.roundRect(-212, -88, 424, 128, 18);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#111111';
    ctx.stroke();

    // Red inner Tonka plate
    ctx.beginPath();
    ctx.roundRect(-198, -74, 396, 100, 10);
    ctx.fillStyle = '#c80f2e';
    ctx.fill();

    // White "Tonka" slab-serif wordmark
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 92px Georgia, "Times New Roman", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Tonka', 0, -22);

    // Registered mark
    ctx.font = 'bold 18px Georgia, serif';
    ctx.fillText('®', 98, -56);

    // "CONSTRUCTION" heavy outline + white fill
    ctx.font = '900 66px Impact, "Arial Black", sans-serif';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 12;
    ctx.strokeStyle = '#111111';
    ctx.strokeText('CONSTRUCTION', 0, 58);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('CONSTRUCTION', 0, 58);
    ctx.restore();

    // Subtle pulse on Start button
    const pulse = 1 + Math.sin(t * 3.2) * 0.025;
    ctx.save();
    ctx.translate(320, 388);
    ctx.scale(pulse, pulse);
    ctx.beginPath();
    ctx.roundRect(-126, -32, 252, 64, 12);
    ctx.fillStyle = '#f6c915';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#1d1d1b';
    ctx.stroke();
    ctx.fillStyle = '#1d1d1b';
    ctx.font = '900 28px Georgia, "Times New Roman", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('PUNCH IN ▶', 0, 2);
    ctx.restore();
  }

  return {
    draw(t) {
      const { ctx } = api;
      const pat = ensureGravel(ctx);
      if (pat) {
        ctx.fillStyle = pat;
        ctx.fillRect(0, 0, 640, 480);
      } else {
        ctx.fillStyle = '#c4961a';
        ctx.fillRect(0, 0, 640, 480);
      }

      // Tire track arcs like s1.png
      ctx.save();
      ctx.strokeStyle = 'rgba(110, 78, 8, 0.25)';
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.arc(360, 420, 260, Math.PI * 1.05, Math.PI * 1.65);
      ctx.stroke();
      ctx.restore();

      // Small trailer & pickup in top-left (using real module 15 / 13 sprites if available, or miniature icon)
      api.sprite(10, 3, 0, 28, 22, 'tl', 0.85);

      drawPlate(ctx, t);

      // Bottom-right quick icons (time card -> 13, map -> 10 if active card exists)
      const st = api.state();
      const hasActive = st.active !== null && st.cards[st.active];

      api.hit('start', 194, 356, 252, 64, () => {
        api.sound('TIMECLOK');
        api.go(hasActive ? 13 : 15);
      }, 'pointer');

      // Also allow clicking the Tonka plate itself to start
      api.hit('plate', 100, 120, 440, 190, () => {
        api.sound('BTNCLIK1');
        api.go(hasActive ? 13 : 15);
      }, 'pointer');
    },
  };
}
