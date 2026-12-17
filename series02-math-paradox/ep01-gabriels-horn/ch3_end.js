/* ch3_end.js — 78.8s 高密度版 第 3 章：左右对撞 (70.80–73.40s) → A/B 选边互动 (73.40–76.40s) → 文献尾卡 (76.40–78.80s) */
(function (G) {
'use strict';
const { clamp, seg, ss, E, fade } = G.VK;
const { COL, drawChapterTag, drawGoldDroplet } = G.SV;

/* 70.80–73.40s (2.60s): 数学无限可分 vs 现实离散最小颗粒 */
function s8_split(fr, t, t0) {
  const lt = t - t0;
  drawChapterTag(fr, '08', '本质鸿沟', 'MATHEMATICS VS PHYSICAL REALITY', ss(lt, 0.05, 0.3));
  const a = fade(lt, 0, 2.60, 0.22, 0.25);

  fr.g({ a }, () => {
    fr.rect(160, 170, 740, 570, { r: 14, fill: COL.panel, a: 0.94, color: COL.silver, w: 1.8 });
    fr.text('纯数学世界 · 连续无限', 530, 232, { font: 'sans', size: 28, color: COL.silverLt });
    fr.text('MATHEMATICAL CONTINUUM (dx → 0)', 530, 272, { font: 'mono', size: 14, color: COL.sub });
    fr.line(230, 455, 830, 455, { w: 6, color: COL.silverLt, glow: 20, glowColor: COL.silver });
    fr.text('无限可分 · 毫无阻力', 530, 645, { font: 'sansm', size: 22, color: COL.silver });

    fr.rect(1020, 170, 740, 570, { r: 14, fill: COL.panel, a: 0.94, color: COL.red, w: 1.8 });
    fr.text('物理宇宙 · 最小离散颗粒', 1390, 232, { font: 'sans', size: 28, color: COL.red });
    fr.text('PHYSICAL REALITY (DISCRETE ATOMS)', 1390, 272, { font: 'mono', size: 14, color: COL.sub });
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 6; c++) {
        drawGoldDroplet(fr, 1170 + c * 88, 375 + r * 80, 24, 1.0, 0, 1);
      }
    }
    fr.text('存在最小尺度的边界限制', 1390, 645, { font: 'sansm', size: 22, color: COL.red });
  });
}

/* 73.40–76.40s (3.00s): 抖音评论区低门槛 A/B 互动 + 第 02 集预告 */
function s9_cta(fr, t, t0) {
  const lt = t - t0;
  const a = fade(lt, 0, 3.00, 0.22, 0.28);
  fr.g({ a }, () => {
    fr.text('你站哪一边？', 960, 172, { font: 'serifh', size: 64, track: 8, color: COL.text, glow: 14, glowColor: COL.silver });
    fr.text('在评论区打下你的答案', 960, 238, { font: 'sansr', size: 22, track: 4, color: COL.sub });

    const ka = E.outBack(seg(lt, 0.1, 0.55));
    fr.g({ at: [580, 435], s: clamp(ka) }, () => {
      fr.rect(-260, -125, 520, 250, { r: 16, fill: COL.panel, a: 0.94, color: COL.silver, w: 2.2 });
      fr.circle(-180, -52, 34, { fill: COL.silver, a: 0.2, color: COL.silver, w: 2 });
      fr.text('A', -180, -52, { font: 'mono', size: 34, color: COL.silverLt });
      fr.text('宇宙真的存在无限', 28, -50, { font: 'sans', size: 30, color: COL.text });
      fr.text('时间、空间与黑洞奇点仍在延伸', 0, 38, { font: 'sansr', size: 19, color: COL.sub });
    });

    const kb = E.outBack(seg(lt, 0.2, 0.65));
    fr.g({ at: [1340, 435], s: clamp(kb) }, () => {
      fr.rect(-260, -125, 520, 250, { r: 16, fill: COL.panel, a: 0.94, color: COL.red, w: 2.2 });
      fr.circle(-180, -52, 34, { fill: COL.red, a: 0.2, color: COL.red, w: 2 });
      fr.text('B', -180, -52, { font: 'mono', size: 34, color: COL.red });
      fr.text('只是纯数学的幻觉', 28, -50, { font: 'sans', size: 30, color: COL.text });
      fr.text('万物受量子与普朗克尺度封顶', 0, 38, { font: 'sansr', size: 19, color: COL.sub });
    });

    const nt = ss(lt, 0.55, 1.0);
    if (nt > 0.01) {
      fr.rect(520, 636, 880, 86, { r: 12, fill: '#081020', a: 0.92 * nt, color: COL.gold, w: 1.4 });
      fr.text('NEXT · 敬请期待', 556, 679, { font: 'mono', size: 15, color: COL.gold, align: 'l', a: nt });
      fr.text('下期预告：《体检“假阳性”陷阱》—— 99% 准确率为何错了九成？', 744, 679, { font: 'sansm', size: 20, color: COL.text, align: 'l', a: nt });
    }
  });
}

/* 76.40–78.80s (2.40s): 无字幕文献尾卡（随 76.62s DIP 淡出） */
function s10_credits(fr, t, t0) {
  const lt = t - t0;
  const a = fade(lt, 0, 2.40, 0.25, 0.60);
  fr.g({ a }, () => {
    fr.text('夜航船 · 数学反常识', 960, 224, { font: 'mono', size: 18, track: 6, color: COL.gold });
    fr.line(840, 264, 1080, 264, { w: 1.2, color: COL.gold, a: 0.55 });
    fr.spark(960, 264, 3.6, COL.goldHi, 0.9);
    fr.text('加百列号角', 960, 368, {
      font: 'serifh', size: 96, track: 16,
      grad: [[0, '#FFF6DA'], [0.6, '#F2C35B'], [1, '#A66F17']],
      glow: 14, glowColor: COL.gold,
    });
    fr.text("GABRIEL'S HORN · TORRICELLI'S TRUMPET", 960, 444, { font: 'latin', size: 22, track: 6, color: COL.sub });

    fr.line(420, 520, 1500, 520, { w: 1, color: COL.mute, a: 0.45 });
    fr.text('参考文献与史实出处', 420, 564, { font: 'sans', size: 18, color: COL.gold, align: 'l' });
    fr.text('1. Evangelista Torricelli, "De Solido Hyperbolico Acuto", Opera Geometrica (Florence, 1644).', 420, 608, { font: 'mono', size: 14, color: COL.sub, align: 'l' });
    fr.text('2. Thomas Hobbes, Lux Mathematica (1672), critique of infinite hyperbolic solid volume.', 420, 642, { font: 'mono', size: 14, color: COL.sub, align: 'l' });
    fr.text('3. 物理边界注记：真实油漆分子直径约 0.3–1 nm，物理尺度下号角细管受分子尺寸截断。', 420, 676, { font: 'sansr', size: 14, color: COL.mute, align: 'l' });
  });
}

G.CH3 = { s8_split, s9_cta, s10_credits };
})(window);
