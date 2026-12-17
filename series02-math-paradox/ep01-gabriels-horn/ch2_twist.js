/* ch2_twist.js — 78.8s 高密度版 第 2 章：倒满再倒出来 (46.86–53.20s) → 一亿倍放大 & 分子卡死 (53.20–70.80s) */
(function (G) {
'use strict';
const { clamp, lerp, seg, ss, E, fade } = G.VK;
const { COL, drawChapterTag, drawHornSystem, drawGoldDroplet } = G.SV;

/* 46.86–53.20s (6.34s): 翻转倒出金漆 + 内壁均匀金光疑问 */
function s6_dump(fr, t, t0) {
  const lt = t - t0; // 0 .. 6.34s
  drawChapterTag(fr, '06', '直觉反问', 'WAIT — JUST DUMP IT OUT?', ss(lt, 0.08, 0.4));

  const flipRot = -E.io3(seg(lt, 1.4, 3.2)) * 0.62;
  const fillLevel = 1.0 - E.out3(seg(lt, 1.7, 3.8)) * 0.92;
  const a = fade(lt, 0, 6.34, 0.25, 0.35);

  fr.g({ at: [960, 445], rot: flipRot, a }, () => {
    fr.g({ at: [-960, -445] }, () => {
      drawHornSystem(fr, t, {
        fillLevel,
        pourA: 0,
        bucketA: 0,
        scanA: 0.25,
        scanK: 0.9,
        showRuler: false,
        infArrowA: 0.4,
      });

      if (lt > 2.6) {
        const coatA = ss(lt, 2.6, 3.4);
        const ptsT = [], ptsB = [];
        for (let i = 0; i <= 70; i++) {
          const xv = 1 + (i / 70) * 5.2;
          const px = 665 + (xv - 1) * 190;
          const rad = 186 / xv;
          ptsT.push([px, 445 - rad + 4]);
          ptsB.push([px, 445 + rad - 4]);
        }
        fr.poly(ptsT, { color: COL.goldHi, w: 4.5, glow: 14, glowColor: COL.gold, a: coatA });
        fr.poly(ptsB, { color: COL.goldHi, w: 4.5, glow: 14, glowColor: COL.gold, a: coatA });
      }
    });
  });

  if (lt > 1.7 && lt < 4.5) {
    const drainA = fade(lt, 1.7, 4.5, 0.3, 0.4);
    const dx = 620, dy = 480;
    const ctx = fr.x;
    ctx.save();
    ctx.globalAlpha *= drainA;
    ctx.beginPath();
    ctx.moveTo(dx - 16, dy);
    ctx.quadraticCurveTo(dx - 64, dy + 110, dx - 78, dy + 280);
    ctx.lineTo(dx - 46, dy + 280);
    ctx.quadraticCurveTo(dx - 34, dy + 110, dx + 12, dy);
    ctx.closePath();
    ctx.fillStyle = fr.grad(dx, dy, dx - 60, dy + 280, [[0, COL.goldHi, 0.9], [0.6, COL.gold, 0.8], [1, COL.gold, 0]]);
    ctx.fill();
    ctx.restore();
  }

  if (lt > 3.1) {
    const qa = ss(lt, 3.1, 3.7) * (1 - ss(lt, 5.8, 6.34));
    fr.rect(1120, 170, 560, 118, { r: 12, fill: COL.panel, a: 0.92 * qa, color: COL.gold, w: 1.6 });
    fr.text('?  内壁全都沾了一层金漆？', 1400, 212, { font: 'sans', size: 26, color: COL.goldHi, a: qa });
    fr.text('难道只需一桶漆就破解悖论了？', 1400, 254, { font: 'sansr', size: 17, color: COL.sub, a: qa });
  }
}

/* 53.20–70.80s (17.60s): 10^8× 倍率推近 → ε 厚度 → 61.80s (lt=8.60s) 分子卡死 → 纯数学穿透 */
function s7_atom_twist(fr, t, t0) {
  const lt = t - t0; // 0 .. 17.60s (61.80s = lt 8.60s)
  drawChapterTag(fr, '07', '微观边界', '10⁸× ZOOM · MOLECULE VS INFINITY', ss(lt, 0.08, 0.4));

  const zoomPow = lerp(0, 8, E.io3(seg(lt, 0.1, 2.2)));
  const zoomInt = Math.round(Math.pow(10, zoomPow));
  const zoomStr = `${zoomInt.toLocaleString('en-US')}×`;

  // 右上显微镜倍率 HUD
  fr.rect(1440, 56, 380, 74, { r: 10, fill: COL.panel, a: 0.92, color: COL.silver, w: 1.4 });
  fr.text('MAGNIFICATION', 1468, 80, { font: 'mono', size: 12, track: 2, color: COL.sub, align: 'l' });
  fr.text(zoomStr, 1790, 96, { font: 'mono', size: 24, color: COL.silverLt, align: 'r', glow: 8 });

  const axisY = 445;
  const wallTop = [], wallBot = [];
  for (let i = 0; i <= 100; i++) {
    const px = 120 + i * 16.8;
    const u = clamp((px - 120) / 1680);
    const halfH = lerp(220, 12, Math.pow(u, 0.65));
    wallTop.push([px, axisY - halfH]);
    wallBot.push([px, axisY + halfH]);
  }

  // 2.2..14.6s：贴合上管壁内侧的固定涂层厚度标尺 ε
  const epsA = ss(lt, 2.2, 2.9) * (1 - ss(lt, 14.3, 14.9));
  if (epsA > 0.01) {
    const coatPts = [], topSeg = [];
    for (let xw = 180; xw <= 560; xw += 20) {
      const u = clamp((xw - 120) / 1680);
      const hh = lerp(220, 12, Math.pow(u, 0.65));
      topSeg.push([xw, axisY - hh]);
      coatPts.push([xw, axisY - hh + 22]);
    }
    fr.poly([...topSeg, ...coatPts.slice().reverse()], { close: true, fill: COL.redDeep, a: 0.72 * epsA });
    fr.poly(coatPts, { color: COL.red, w: 1.5, dash: [4, 4], a: epsA });
    const tickX = 250, tickHh = lerp(220, 12, Math.pow((tickX - 120) / 1680, 0.65));
    fr.line(tickX, axisY - tickHh, tickX, axisY - tickHh + 22, { w: 2.5, color: COL.red, a: epsA });
    fr.text('固定涂层厚度 ε ≥ 1 nm', 250, 188, { font: 'sans', size: 20, color: COL.red, align: 'l', a: epsA });
  }

  fr.poly(wallTop, { color: COL.silver, w: 4, glow: 12, a: 0.85 });
  fr.poly(wallBot, { color: COL.silver, w: 4, glow: 12, a: 0.85 });
  fr.poly([[120, axisY - 220], [1800, axisY - 12], [1800, axisY + 12], [120, axisY + 220]], {
    close: true, fill: '#0A1628', a: 0.45,
  });

  // 分子球于 lt = 6.2..8.60s (59.4..61.80s) 疾驰而来并猛然卡死在 throatX = 1090
  const throatX = 1090;
  const molR = 46;
  const travelK = E.out3(seg(lt, 6.2, 8.60));
  const impactBounce = lt >= 8.60 ? Math.sin((lt - 8.60) * 28) * Math.exp(-(lt - 8.60) * 6) * 8 : 0;
  const molX = lerp(240, throatX, travelK) + impactBounce;

  // lt = 14.90s (68.10s)：溶解成零厚度几何微光流线穿透无穷
  const dissolveK = ss(lt, 14.8, 15.6);
  const molA = (1 - dissolveK) * ss(lt, 5.4, 6.0);

  if (molA > 0.01) {
    if (lt > 8.65) {
      const stackA = ss(lt, 8.65, 9.4) * (1 - dissolveK);
      [
        [molX - 96, axisY - 28, 28],
        [molX - 102, axisY + 34, 30],
        [molX - 172, axisY - 4, 34],
        [molX - 245, axisY + 46, 26],
        [molX - 252, axisY - 48, 27],
      ].forEach(([sx, sy, sr], idx) => {
        const sk = ss(lt, 8.7 + idx * 0.2, 9.2 + idx * 0.2);
        drawGoldDroplet(fr, sx, sy, sr * sk, 1.0, 0, stackA * sk);
      });
    }

    drawGoldDroplet(fr, molX, axisY, molR, 1.0, 0, molA);
    fr.circle(molX, axisY, molR + 6, { color: COL.red, w: lt >= 8.60 ? 3 : 0, a: molA * ss(lt, 8.6, 8.9), glow: 14 });
    fr.text('油漆分子', molX, axisY + 86, { font: 'sans', size: 22, color: COL.goldHi, a: molA });

    if (lt >= 8.60) {
      const wallA = ss(lt, 8.60, 9.15) * (1 - dissolveK);
      fr.line(throatX + molR + 4, 180, throatX + molR + 4, 720, { w: 2.5, color: COL.red, dash: [8, 6], a: wallA, glow: 12 });
      fr.rect(throatX + 76, 200, 440, 108, { r: 10, fill: COL.panel, a: 0.92 * wallA, color: COL.red, w: 1.6 });
      fr.text('真实物理世界到此为止', throatX + 296, 238, { font: 'sans', size: 25, color: COL.red, a: wallA });
      fr.text('管径 < 分子直径 · 永远装不满', throatX + 296, 276, { font: 'sansr', size: 16, color: COL.sub, a: wallA });
      fr.text('VACUUM · 无法进入的无穷深渊', 1480, axisY + 76, { font: 'mono', size: 14, color: COL.red, a: 0.75 * wallA });
    }
  }

  // 14.90–17.60s (68.10–70.80s)：纯数学零厚度微光流线穿透无穷
  if (dissolveK > 0.01) {
    const rayK = E.out3(seg(lt, 14.9, 17.0));
    const rayEndX = lerp(throatX, 1820, rayK);
    fr.line(180, axisY, rayEndX, axisY, { w: 5, color: COL.silverLt, glow: 18, glowColor: COL.silver, a: dissolveK });
    fr.spark(rayEndX, axisY, 7, COL.silverLt, dissolveK);
    fr.rect(1080, 210, 480, 102, { r: 10, fill: COL.panel, a: 0.92 * dissolveK, color: COL.silver, w: 1.6 });
    fr.text('纯数学理想模型：厚度 ε = 0', 1320, 246, { font: 'sans', size: 24, color: COL.silverLt, a: dissolveK });
    fr.text('几何线条没有原子体积，可直穿无穷', 1320, 282, { font: 'sansr', size: 16, color: COL.sub, a: dissolveK });
  }
}

G.CH2 = { s6_dump, s7_atom_twist };
})(window);
