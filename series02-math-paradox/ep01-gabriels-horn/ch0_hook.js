/* ch0_hook.js — 78.8s 高密度钢炮版 第 0 章：极速 5s 钩子 → 1641/1672 历史 → y=1/x 旋转 → 17.10s LIFT 片名卡 */
(function (G) {
'use strict';
const { W, H, clamp, lerp, seg, ss, E, fade } = G.VK;
const { COL, drawChapterTag, drawHornSystem, drawCalloutCard } = G.SV;

/* 0.00–5.20s：极速黄金钩子（1 桶装满 vs 全宇宙漆刷不完） */
function s0_hook(fr, t, t0 = 0) {
  const lt = t - t0; // 0 .. 5.20s
  drawChapterTag(fr, '01', '无穷悖论', "GABRIEL'S HORN · TORRICELLI 1641", ss(lt, 0.05, 0.4));

  const bucketTilt = ss(lt, 0.0, 0.35);
  const pourA = ss(lt, 0.1, 0.35);
  const fillLevel = ss(lt, 0.15, 2.2);
  const scanA = ss(lt, 2.35, 2.75);
  const scanK = lerp(0.04, 0.90, E.out3(seg(lt, 2.45, 4.85)));

  const res = drawHornSystem(fr, t, {
    fillLevel,
    pourA,
    bucketA: 1,
    bucketTilt,
    scanK,
    scanA,
    infArrowA: ss(lt, 2.7, 3.3),
  });
  fr.text('有限油漆 · 1 桶', 260, 412, { font: 'sansm', size: 21, color: COL.gold, align: 'c', a: ss(lt, 0.3, 0.8) });

  drawCalloutCard(
    fr, 895, res.axisY + 95, 850, 716, 435, 88,
    '内部体积  V = π', '1/x² 积分收敛 · 恰好 1 桶即可装满',
    COL.gold, ss(lt, 1.0, 1.6)
  );
  drawCalloutCard(
    fr, res.scanCx + 20, res.axisY - res.scanRy, 1080, 148, 450, 92,
    '外表面积  S = ∞', '调和级数 1/x 积分发散 · 永远刷不完',
    COL.red, ss(lt, 2.8, 3.4)
  );
}

/* 5.20–12.85s：1641 托里拆利发现 + 1672 霍布斯破防真实引文 */
function s1_history(fr, t, t0) {
  const lt = t - t0; // 0 .. 7.65s
  drawChapterTag(fr, '02', '历史档案', 'TORRICELLI 1641 · HOBBES 1672', ss(lt, 0.08, 0.45));

  const leftX = lerp(960, 470, E.io3(seg(lt, 2.9, 3.9)));
  const card1A = fade(lt, 0, 7.65, 0.3, 0.35);
  fr.g({ a: card1A }, () => {
    const yearStr = lt < 0.9 ? String(1600 + Math.floor(E.out3(seg(lt, 0, 0.85)) * 41)) : '1641';
    fr.text(yearStr, leftX, 240, {
      font: 'latin', size: 128, track: 6,
      grad: [[0, '#FFF5D6'], [0.6, '#F2C35B'], [1, '#A66E14']],
      glow: 14, glowColor: COL.gold,
    });
    fr.line(leftX - 180, 314, leftX + 180, 314, { w: 1.4, color: COL.gold, a: 0.45 });
    fr.text('埃万杰利斯塔 · 托里拆利', leftX, 360, { font: 'serif', size: 34, track: 4, color: COL.text });
    fr.text('EVANGELISTA TORRICELLI · FLORENCE', leftX, 404, { font: 'mono', size: 14, track: 3, color: COL.sub });

    const boxX = leftX - 240, boxY = 446, boxW = 480, boxH = 260;
    fr.rect(boxX, boxY, boxW, boxH, { r: 10, fill: COL.panel, a: 0.9, color: COL.silver, w: 1.4 });
    fr.text('《Opera Geometrica》 · 1644', boxX + 24, boxY + 28, { font: 'mono', size: 13, color: COL.silver, align: 'l' });
    const hPtsT = [], hPtsB = [];
    for (let i = 0; i <= 50; i++) {
      const xv = 1 + (i / 50) * 4.5;
      const px = boxX + 75 + (xv - 1) * 76;
      const ry = 68 / xv;
      hPtsT.push([px, boxY + 148 - ry]);
      hPtsB.push([px, boxY + 148 + ry]);
    }
    const drawK = E.out3(seg(lt, 0.2, 1.4));
    fr.poly(hPtsT, { color: COL.goldHi, w: 2, k: drawK });
    fr.poly(hPtsB, { color: COL.goldHi, w: 2, k: drawK });
    fr.ellipse(boxX + 75, boxY + 148, 16, 68, { color: COL.silver, w: 1.6, a: drawK });
    fr.text('首次证明：无限长旋转体体积有限', boxX + 240, boxY + 228, { font: 'sansm', size: 16, color: COL.gold, align: 'c' });
  });

  // 3.4s 起右侧弹出 1672 霍布斯破防卡片 + 朱红「荒谬」印章
  const qK = E.out3(seg(lt, 3.3, 4.0));
  if (qK > 0.01) {
    const qx = 840, qy = 200 + (1 - qK) * 24, qw = 880, qh = 506;
    fr.g({ a: qK * fade(lt, 3.3, 7.65, 0.25, 0.35) }, () => {
      fr.rect(qx, qy, qw, qh, { r: 12, fill: '#080E1B', a: 0.94, color: COL.red, w: 1.8 });
      fr.text('THOMAS HOBBES · LUX MATHEMATICA (1672)', qx + 42, qy + 46, { font: 'mono', size: 14, track: 3, color: COL.red, align: 'l' });
      fr.line(qx + 42, qy + 74, qx + qw - 42, qy + 74, { w: 1, color: COL.red, a: 0.35 });

      fr.text('"To understand this for sense,', qx + 42, qy + 132, { font: 'latin', size: 32, color: COL.sub, align: 'l' });
      fr.text('it is not required that a man should be', qx + 42, qy + 178, { font: 'latin', size: 32, color: COL.sub, align: 'l' });
      fr.text('a geometrician or logician,', qx + 42, qy + 224, { font: 'latin', size: 32, color: COL.sub, align: 'l' });
      fr.text('but that he should be MAD."', qx + 42, qy + 272, { font: 'latin', size: 34, color: COL.red, align: 'l', glow: 8 });

      fr.line(qx + 42, qy + 324, qx + qw - 42, qy + 324, { w: 1, color: COL.mute, a: 0.45 });
      fr.text('“要看懂这个结论，你不需要懂几何或逻辑——', qx + 42, qy + 380, { font: 'serifm', size: 28, color: COL.text, align: 'l' });
      fr.text('你只需要是个疯子。”', qx + 42, qy + 432, { font: 'serif', size: 34, color: COL.red, align: 'l', glow: 10 });

      const stK = E.outBack(seg(lt, 4.35, 4.75));
      if (stK > 0.01) {
        fr.g({ at: [qx + qw - 110, qy + 410], rot: -0.14, s: lerp(1.5, 1.0, clamp(stK)) }, () => {
          fr.rect(-46, -46, 92, 92, { r: 8, fill: COL.redDeep, a: 0.9, color: COL.red, w: 3 });
          fr.text('荒谬', 0, -14, { font: 'serifh', size: 26, color: '#FFEAEF' });
          fr.text('1672', 0, 22, { font: 'mono', size: 15, color: '#FFBAC8' });
        });
      }
    });
  }
}

/* 12.85–17.10s：y = 1/x 绕轴旋转成型 + 收束蓄力进 17.10s LIFT 标题 */
function s2_revolve(fr, t, t0) {
  const lt = t - t0; // 0 .. 4.25s
  drawChapterTag(fr, '03', '几何构造', 'REVOLUTION OF  y = 1 / x  (x ≥ 1)', ss(lt, 0.08, 0.4));

  const hornX0 = 560, axisY = 445, xScale = 185, rScale = 195;
  const xMax = 6.2;
  const hornEnd = hornX0 + (xMax - 1) * xScale;
  const axisK = E.out3(seg(lt, 0, 0.6));
  const curveK = E.out3(seg(lt, 0.2, 1.1));
  const revK = E.io3(seg(lt, 0.9, 2.8));
  const converge = E.io3(seg(lt, 3.1, 4.2));
  const bodyA = 1 - ss(lt, 3.15, 3.85);

  if (bodyA > 0.01) {
    fr.g({ a: bodyA }, () => {
      fr.line(hornX0 - 120, axisY, hornX0 - 120 + (hornEnd - hornX0 + 260) * axisK, axisY, { w: 1.5, color: COL.sub, a: 0.65 });
      fr.line(hornX0, axisY + 230, hornX0, axisY - 250 * axisK, { w: 1.5, color: COL.sub, a: 0.65 });
      fr.text('x = 1', hornX0, axisY + 252, { font: 'mono', size: 16, color: COL.silver, a: axisK });

      const topPts = [], botPts = [];
      for (let i = 0; i <= 100; i++) {
        const xv = 1 + (i / 100) * (xMax - 1);
        const px = hornX0 + (xv - 1) * xScale;
        const rad = rScale / xv;
        topPts.push([px, axisY - rad]);
        botPts.push([px, axisY + rad]);
      }

      if (revK > 0.01) {
        const poly3d = [...topPts, ...botPts.map(([px, py]) => [px, lerp(axisY, py, revK)]).reverse()];
        fr.poly(poly3d, {
          close: true,
          fill: fr.grad(hornX0, axisY - rScale, hornX0, axisY + rScale, [
            [0, COL.silver, 0.22 * revK],
            [0.5, COL.gold, 0.14 * revK],
            [1, COL.silver, 0.18 * revK],
          ]),
        });
        fr.poly(botPts, { color: COL.silver, w: 2.6, k: curveK, a: revK, glow: 8 });
        [1.0, 1.5, 2.2, 3.2, 4.5, 5.8].forEach((xv) => {
          const cx = hornX0 + (xv - 1) * xScale;
          const ry = rScale / xv;
          const rx = Math.max(4, ry * 0.24);
          fr.ellipse(cx, axisY, rx * revK, ry, { color: COL.silver, w: xv === 1 ? 3 : 1.4, a: 0.72 * revK, glow: xv === 1 ? 10 : 0 });
        });
        fr.ellipse(hornX0 - 40, axisY, 22, 110, { a0: -Math.PI * 0.7, a1: Math.PI * 0.7, color: COL.goldHi, w: 2, a: Math.sin(revK * Math.PI) * 0.85, glow: 8 });
      }

      fr.poly(topPts, { color: COL.goldHi, w: 3.8, k: curveK, glow: 14, glowColor: COL.gold });
      fr.text('y = 1 / x', 980, 210, { font: 'latin', size: 46, color: COL.goldHi, a: ss(lt, 0.4, 1.0), glow: 12, glowColor: COL.gold });
      fr.text('x → ∞（永不封口）', hornEnd - 30, axisY - 46, { font: 'sansm', size: 18, color: COL.red, a: ss(lt, 1.6, 2.3) });
    });
  }

  if (converge > 0.01) {
    fr.spark(960, 450, lerp(4, 14, converge), COL.goldHi, converge);
    const lineW = converge * 760;
    fr.line(960 - lineW, 450, 960 + lineW, 450, { w: 1.4, color: COL.silver, a: 0.45 });
  }
}

/* 17.10–21.35s (Bar 4 LIFT 1)：电影级片名卡（无字幕） */
function s3_title(fr, t, t0) {
  const lt = t - t0;
  const a = fade(lt, 0, 4.25, 0.22, 0.50);
  const kIn = E.out3(seg(lt, 0.05, 1.3));
  fr.g({ a }, () => {
    const ptsT = [], ptsB = [];
    for (let i = 0; i <= 60; i++) {
      const xv = 1 + (i / 60) * 4.5;
      const px = 640 + (xv - 1) * 142;
      const ry = 46 / xv;
      ptsT.push([px, 608 - ry]);
      ptsB.push([px, 608 + ry]);
    }
    fr.poly(ptsT, { color: COL.red, w: 1.8, k: kIn, glow: 8, a: 0.75 });
    fr.poly(ptsB, { color: COL.red, w: 1.8, k: kIn, glow: 8, a: 0.75 });
    fr.ellipse(640, 608, 12, 46, { color: COL.silver, w: 1.8, a: kIn * 0.8 });

    fr.text('MATHEMATICAL PARADOX · 夜航船', 960, 250, {
      font: 'mono', size: 15, track: 6, color: COL.sub, a: ss(lt, 0.15, 0.8) * 0.85,
    });
    // 对称鎏金细线 + 中央微光金点（象征无限连载，无固定集数）
    const lineA = ss(lt, 0.2, 0.8);
    fr.line(960 - 120 * lineA, 286, 960 + 120 * lineA, 286, { w: 1.2, color: COL.gold, a: 0.55 * lineA });
    fr.spark(960, 286, 3.8, COL.goldHi, lineA * 0.9);

    fr.chars('加百列号角', 960, 412, {
      font: 'serifh', size: 132, track: 22,
      grad: [[0, '#FFF6DA'], [0.55, '#F2C35B'], [1, '#A66F17']],
      glow: 18, glowColor: COL.gold,
    }, (i) => {
      const ck = seg(lt, 0.08 + i * 0.10, 0.58 + i * 0.10);
      return { a: E.out3(ck), blur: (1 - ck) * 10, dy: (1 - E.out3(ck)) * 18 };
    });

    fr.text("GABRIEL'S HORN  ·  TORRICELLI 1641", 960, 514, {
      font: 'latin', size: 26, track: 7, color: COL.goldHi, a: ss(lt, 0.6, 1.3) * 0.85,
    });
    fr.text('有限体积与无限表面的碰撞', 960, 704, {
      font: 'serifm', size: 24, track: 6, color: COL.sub, a: ss(lt, 0.9, 1.6) * 0.9,
    });
  });
}

G.CH0 = { s0_hook, s1_history, s2_revolve, s3_title };
})(window);
