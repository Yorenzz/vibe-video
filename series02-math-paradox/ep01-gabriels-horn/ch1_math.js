/* ch1_math.js — 78.8s 高密度版 第 1 章：圆饼平方暴跌锁在 π (21.35–34.10s) + 绸带调和发散 ∞ (34.10–46.86s) */
(function (G) {
'use strict';
const { clamp, lerp, seg, ss, E, fade } = G.VK;
const { COL, drawChapterTag } = G.SV;

/* 21.35–34.10s (12.75s): 0–2.45s 切圆饼 → 2.45–8.45s 正面面积暴跌 → 8.45–12.75s 坍缩进量杯 V = π */
function s4_volume(fr, t, t0) {
  const lt = t - t0; // 0 .. 12.75s
  drawChapterTag(fr, '04', '体积收敛', 'VOLUME CONVERGES TO  V = π', ss(lt, 0.08, 0.4));

  const sliceK = E.out3(seg(lt, 0.15, 1.65));
  const stageA1A = 1 - ss(lt, 2.05, 2.45);
  const stageA2A = fade(lt, 2.45, 8.45, 0.35, 0.35);
  const lockA = ss(lt, 10.6, 11.4);

  // Stage A1 (0..2.45s)：号角切片成一排发光金色圆饼
  if (stageA1A > 0.01) {
    fr.g({ a: stageA1A }, () => {
      const hornX0 = 420, axisY = 420, xScale = 195, rScale = 160;
      const ghostA = 1 - sliceK * 0.72;
      if (ghostA > 0.02) {
        const ptsT = [], ptsB = [];
        for (let i = 0; i <= 70; i++) {
          const xv = 1 + (i / 70) * 5.0;
          const px = hornX0 + (xv - 1) * xScale;
          ptsT.push([px, axisY - rScale / xv]);
          ptsB.push([px, axisY + rScale / xv]);
        }
        fr.poly(ptsT, { color: COL.silver, w: 1.5, a: ghostA * 0.6 });
        fr.poly(ptsB, { color: COL.silver, w: 1.5, a: ghostA * 0.6 });
      }
      const slices = [1, 1.5, 2, 2.5, 3, 3.8, 4.7, 5.7];
      slices.forEach((xv, idx) => {
        const cx0 = hornX0 + (xv - 1) * xScale + idx * 14 * sliceK;
        const ry0 = rScale / xv;
        const rx0 = Math.max(6, ry0 * 0.25);
        fr.ellipse(cx0, axisY, rx0, ry0, {
          fill: fr.rgrad(cx0, axisY, 2, ry0, [[0, '#FFF5D1', 0.85], [0.6, COL.gold, 0.55], [1, '#7D4806', 0.7]]),
          color: COL.goldHi,
          w: 2.2,
          a: ss(lt, idx * 0.1, idx * 0.1 + 0.35),
          glow: 10,
          glowColor: COL.gold,
        });
      });
    });
  }

  // Stage A2 (2.45..8.45s)：正面展开 x=1,2,3,4 圆饼平方萎缩对比
  if (stageA2A > 0.01) {
    fr.g({ a: stageA2A }, () => {
      const items = [
        { label: 'x = 1', ratio: '面积 = 1', r: 120 },
        { label: 'x = 2', ratio: '暴跌至 1 / 4', r: 60 },
        { label: 'x = 3', ratio: '暴跌至 1 / 9', r: 40 },
        { label: 'x = 4', ratio: '暴跌至 1 / 16', r: 30 },
      ];
      items.forEach((it, idx) => {
        const cx = 360 + idx * 380;
        const cy = 445;
        const k = E.out3(seg(lt, 2.55 + idx * 0.45, 3.25 + idx * 0.45));
        fr.g({ a: k }, () => {
          if (idx > 0) {
            fr.circle(cx, cy, 120, { color: COL.mute, w: 1.2, dash: [4, 5], a: 0.48 });
          }
          fr.circle(cx, cy, it.r * k, {
            fill: fr.rgrad(cx - it.r * 0.2, cy - it.r * 0.2, 2, it.r, [[0, '#FFF6D8', 0.92], [0.55, COL.gold, 0.8], [1, '#6E3C04', 0.9]]),
            color: COL.goldHi,
            w: 2.4,
            glow: 12,
            glowColor: COL.gold,
          });
          fr.text(it.label, cx, cy - 152, { font: 'mono', size: 18, color: COL.silver });
          fr.text(it.ratio, cx, cy + 162, { font: 'sans', size: 23, color: idx === 0 ? COL.goldHi : COL.gold });
        });
      });
    });
  }

  // Stage B (8.45..12.75s)：无穷圆饼飞入精密玻璃量杯锁死 V = π
  if (lt > 8.45) {
    const bA = ss(lt, 8.45, 8.95);
    const cupX = 960, cupW = 280, cupTop = 210, cupBot = 710, cupH = cupBot - cupTop;
    const targetH = cupH * 0.74;
    const fillProg = E.outExpo(seg(lt, 8.8, 11.2));
    const liqH = targetH * fillProg;
    const liqTopY = cupBot - liqH;

    fr.g({ a: bA }, () => {
      if (lt < 11.2) {
        for (let i = 0; i < 14; i++) {
          const ph = seg(lt, 8.55 + i * 0.14, 9.6 + i * 0.14);
          if (ph <= 0 || ph >= 1) continue;
          const sx = lerp(260 + (i % 2) * 1400, cupX, E.io3(ph));
          const sy = lerp(280 + (i % 4) * 55, liqTopY, E.in2(ph));
          const rr = lerp(34 / (1 + i * 0.35), 10, ph);
          fr.ellipse(sx, sy, rr, rr * 0.38, { fill: COL.gold, color: COL.goldHi, w: 1.5, glow: 8, a: 1 - ph * 0.4 });
        }
      }

      fr.rect(cupX - cupW / 2, cupTop, cupW, cupH, { r: 14, fill: '#0A1628', a: 0.65 });
      if (liqH > 2) {
        fr.rect(cupX - cupW / 2 + 6, liqTopY, cupW - 12, liqH - 6, {
          r: 8,
          fill: fr.grad(0, liqTopY, 0, cupBot, [
            [0, '#FFF1BA', 0.92],
            [0.25, COL.gold, 0.92],
            [0.85, '#9A5708', 0.96],
          ]),
        });
        fr.ellipse(cupX, liqTopY, cupW / 2 - 8, 12, { fill: '#FFF6D8', color: '#FFFFFF', w: 1.5, a: 0.85 });
      }

      fr.rect(cupX - cupW / 2, cupTop, cupW, cupH, { r: 14, color: COL.silver, w: 3, a: 0.8, glow: 10 });
      fr.line(cupX - cupW / 2 + 22, cupTop + 24, cupX - cupW / 2 + 22, cupBot - 24, { w: 4, color: '#FFFFFF', a: 0.2 });

      const marks = [
        { v: '1', frac: 0.235, gold: false },
        { v: '2', frac: 0.471, gold: false },
        { v: '3', frac: 0.706, gold: false },
        { v: 'π ≈ 3.14159', frac: 0.740, gold: true },
        { v: '4', frac: 0.942, gold: false },
      ];
      marks.forEach((m) => {
        const my = cupBot - cupH * m.frac;
        const len = m.gold ? 48 : 22;
        fr.line(cupX + cupW / 2 - len, my, cupX + cupW / 2 + (m.gold ? 26 : 0), my, {
          w: m.gold ? 2.8 : 1.4, color: m.gold ? COL.goldHi : COL.sub,
          glow: m.gold && lockA > 0.2 ? 12 : 0,
        });
        fr.text(m.v, cupX + cupW / 2 + 38, my, {
          font: m.gold ? 'latin' : 'mono', size: m.gold ? 34 : 16,
          color: m.gold ? COL.goldHi : COL.sub, align: 'l',
          glow: m.gold && lockA > 0.2 ? 12 : 0,
        });
      });

      if (lockA > 0.01) {
        fr.rect(310, 420, 420, 128, { r: 10, fill: COL.panel, a: 0.92 * lockA, color: COL.gold, w: 1.8 });
        fr.text('体积上限锁死：V = π', 520, 464, { font: 'sans', size: 28, color: COL.goldHi, a: lockA });
        fr.text('∑ (1 / n²) 收敛 · 1 桶油漆刚好装满', 520, 508, { font: 'sansr', size: 17, color: COL.sub, a: lockA });
      }
    });
  }
}

/* 34.10–46.86s (12.76s): 剥离红色外壳成绸带 → 金色分组 >1/2 → 总和冲破右边界 ∞ */
function s5_surface(fr, t, t0) {
  const lt = t - t0; // 0 .. 12.76s
  drawChapterTag(fr, '05', '表面发散', 'HARMONIC SERIES  ∑ (1 / n) → ∞', ss(lt, 0.08, 0.4));

  const ribbons = [
    { lbl: '1', w: 320 }, { lbl: '1/2', w: 160 }, { lbl: '1/3', w: 107 }, { lbl: '1/4', w: 80 },
    { lbl: '1/5', w: 64 }, { lbl: '1/6', w: 53 }, { lbl: '1/7', w: 46 }, { lbl: '1/8', w: 40 },
    { lbl: '1/9', w: 36 }, { lbl: '1/10', w: 32 }, { lbl: '1/11', w: 29 }, { lbl: '1/12', w: 27 },
  ];

  let curX = 160;
  const topY = 275;
  const boxes = [];
  ribbons.forEach((rb, idx) => {
    const k = E.out3(seg(lt, 0.2 + idx * 0.22, 0.9 + idx * 0.22));
    const rw = rb.w * 0.88;
    boxes.push([curX, curX + rw]);
    if (k > 0.01) {
      fr.rect(curX, topY - 135 * k * 0.5, rw, 135 * k, {
        r: 4,
        fill: fr.grad(curX, topY - 68, curX, topY + 68, [[0, '#FF6E8D', 0.9], [0.5, COL.red, 0.85], [1, '#750D23', 0.9]]),
        color: '#FF9AB0', w: 1.2, a: k, glow: 8, glowColor: COL.red,
      });
      if (rw >= 24) {
        fr.text(rb.lbl, curX + rw / 2, topY + 95, { font: 'mono', size: 15, color: COL.text, a: k });
      }
    }
    curX += rw + 12;
  });
  fr.text('··· ∞', curX + 24, topY, { font: 'latin', size: 38, color: COL.red, a: ss(lt, 2.8, 3.5) });

  // 5.5s 起：金色括弧精确对齐各组绸带
  const grpA = ss(lt, 5.5, 6.2);
  if (grpA > 0.01) {
    const drawBracket = (x1, x2, y, label, delay) => {
      const gk = E.out3(seg(lt, delay, delay + 0.65));
      if (gk <= 0.01) return;
      fr.g({ a: gk }, () => {
        fr.line(x1, y, x1, y + 18, { w: 2, color: COL.gold });
        fr.line(x1, y + 18, lerp(x1, x2, gk), y + 18, { w: 2, color: COL.gold });
        fr.line(x2, y, x2, y + 18, { w: 2, color: COL.gold });
        fr.text(label, (x1 + x2) / 2, y + 46, { font: 'sans', size: 20, color: COL.goldHi });
      });
    };
    drawBracket(boxes[0][0], boxes[0][1], 402, '1', 5.5);
    drawBracket(boxes[1][0], boxes[1][1], 402, '1/2', 5.95);
    drawBracket(boxes[2][0], boxes[3][1], 402, '> 1/2', 6.45);
    drawBracket(boxes[4][0], boxes[7][1], 402, '> 1/2', 7.0);
    drawBracket(boxes[8][0], boxes[11][1], 402, '> 1/2 ···', 7.55);
  }

  // 7.4s 起：红色累加能量条冲破屏幕右边界直指 ∞
  const barProg = E.in2(seg(lt, 7.4, 11.4));
  if (barProg > 0.01) {
    const barW = barProg * 1720;
    fr.text('累加表面积总和：', 160, 560, { font: 'sans', size: 22, color: COL.text, align: 'l', a: ss(lt, 7.4, 8.0) });
    fr.rect(160, 594, barW, 56, {
      r: 6,
      fill: fr.grad(160, 0, 160 + Math.max(200, barW), 0, [[0, COL.redDeep, 0.9], [0.6, COL.red, 0.95], [1, '#FF8FA8', 1]]),
      glow: 18, glowColor: COL.red,
    });
    fr.text('1 + 1/2 + 1/2 + 1/2 + 1/2 ··· → ∞', 180, 622, { font: 'mono', size: 20, color: '#FFFFFF', align: 'l', a: ss(lt, 8.2, 9.0) });
    if (barProg > 0.72) {
      fr.text('∞', 1780, 622, { font: 'latin', size: 96, color: COL.red, glow: 22, a: ss(lt, 10.2, 10.9) });
    }
  }
}

G.CH1 = { s4_volume, s5_surface };
})(window);
