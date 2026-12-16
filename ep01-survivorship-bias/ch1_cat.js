/* 第 1 章：1987 纽约高楼坠猫统计（45.5–71.0s）
 * 事实（2026-12-16 查证）：Wayne O. Whitney & Cheryl J. Mehlhaff,
 *   "High-rise syndrome in cats", JAVMA (1987), 统计 5 个月内纽约动物医学中心接诊的 132 只坠楼猫。
 */
(function () {
'use strict';
const { W, H, clamp, lerp, seg, ss, E, hash, rgba } = VK;
const CH = window.CH = window.CH || {};
const COL = CH.COL;

/* ---------- 一眼认得出的扁平插画橘猫（pose: 'walk' | 'glide' | 'ghost'） ---------- */
CH.catFlat = function (fr, x, y, s, o = {}) {
  const pose = o.pose || 'walk', a = o.a == null ? 1 : o.a, rot = o.rot || 0;
  const fur = '#E08A3C', furDark = '#B86622', belly = '#F5DFC4';
  fr.g({ at: [x, y], s, rot, a }, () => {
    if (pose === 'ghost') {
      const col = '#9CAAB8', dash = [7, 5];
      fr.ellipse(0, 0, 36, 16, { color: col, w: 2.5, dash });
      fr.circle(32, -8, 13, { color: col, w: 2.5, dash });
      fr.path('M 25,-18 L 28,-29 L 36,-18 M 36,-18 L 43,-28 L 44,-14', { color: col, w: 2.2 });
      fr.path('M -32,0 Q -52,-14 -48,-28', { color: col, w: 2.5, dash });
      return;
    }
    if (pose === 'glide') {
      // 空中张开四肢的“降落伞”姿态
      fr.path('M -36,-2 C -58,-18 -64,-34 -54,-40', { color: furDark, w: 7 });
      fr.ellipse(-18, 12, 10, 22, { fill: furDark, rot: .55 });
      fr.ellipse(18, 12, 10, 22, { fill: furDark, rot: -.55 });
      fr.ellipse(0, 0, 42, 18, { fill: fur });
      fr.ellipse(0, 6, 30, 9, { fill: belly, a: .9 });
      [-14, -4, 6].forEach(bx => fr.rect(bx, -16, 4.5, 13, { r: 2, fill: furDark, a: .75 }));
      fr.ellipse(-26, 8, 12, 24, { fill: fur, rot: .7 });
      fr.ellipse(26, 8, 12, 24, { fill: fur, rot: -.7 });
      // 圆头与尖耳
      fr.circle(40, -6, 17, { fill: fur });
      fr.path('M 30,-18 L 32,-34 L 42,-20 Z', { fill: furDark });
      fr.path('M 42,-19 L 52,-33 L 54,-14 Z', { fill: fur });
      fr.circle(46, -8, 3, { fill: '#211912' });
      fr.circle(55, -3, 2.5, { fill: '#D96B52' });
      return;
    }
    // 行走姿态（侧面）
    const step = Math.sin((o.phase || 0) * 6.2832);
    fr.path('M -32,-6 Q -56,-28 -44,-44', { color: furDark, w: 7 });
    fr.line(-18, 8, -22 + step * 8, 28, { w: 7, color: furDark });
    fr.line(16, 8, 20 - step * 8, 28, { w: 7, color: furDark });
    fr.ellipse(0, 0, 34, 17, { fill: fur });
    fr.ellipse(2, 6, 22, 8, { fill: belly, a: .85 });
    [-12, -2, 8].forEach(bx => fr.rect(bx, -15, 4, 12, { r: 2, fill: furDark, a: .75 }));
    fr.line(-12, 10, -10 - step * 8, 29, { w: 7, color: fur });
    fr.line(20, 10, 18 + step * 8, 29, { w: 7, color: fur });
    fr.circle(32, -16, 16, { fill: fur });
    fr.path('M 22,-28 L 24,-42 L 34,-30 Z', { fill: furDark });
    fr.path('M 34,-28 L 43,-42 L 45,-24 Z', { fill: fur });
    fr.circle(38, -18, 2.8, { fill: '#211912' });
    fr.circle(47, -14, 2.2, { fill: '#D96B52' });
  });
};

/* ---------- 临床“楼层 vs 伤势”折线记录板 ---------- */
function clinicChart(fr, x, y, w, h, kShow, kTruth) {
  fr.g({ at: [x, y] }, () => {
    fr.rect(8, 12, w, h, { r: 10, fill: '#0F0A07', a: .36 });
    fr.rect(0, 0, w, h, { r: 8, fill: COL.paper, color: '#BFB193', w: 3 });
    fr.rect(w / 2 - 75, -14, 150, 26, { r: 6, fill: '#5E6873' });
    fr.text('临床伤势记录表', w / 2, 34, { font: 'sans', size: 24, color: '#33281D' });

    const gx0 = 78, gy0 = h - 75, gw = w - 125, gh = h - 145;
    fr.line(gx0, gy0, gx0 + gw, gy0, { w: 2.5, color: '#5A4F3E' });
    fr.line(gx0, gy0, gx0, gy0 - gh, { w: 2.5, color: '#5A4F3E' });
    fr.text('坠落楼层', gx0 + gw / 2, gy0 + 38, { font: 'sansr', size: 20, color: '#5A4F3E' });
    fr.text('伤势', gx0 - 36, gy0 - gh / 2, { font: 'sansr', size: 20, color: '#5A4F3E' });

    [['2F', .08], ['7F', .40], ['15F', .72], ['32F', .96]].forEach(([lb, u]) => {
      const tx = gx0 + gw * u;
      fr.line(tx, gy0 - 5, tx, gy0 + 5, { w: 2, color: '#5A4F3E' });
      fr.text(lb, tx, gy0 + 18, { font: 'mono', size: 17, color: '#6E614E' });
    });

    // 前半段（2F -> 7F 上升）
    const pUp = [
      [gx0 + gw * .06, gy0 - gh * .18],
      [gx0 + gw * .22, gy0 - gh * .44],
      [gx0 + gw * .40, gy0 - gh * .68],
    ];
    // 误导曲线后半段（7F -> 32F 下降）
    const pDown = [
      [gx0 + gw * .40, gy0 - gh * .68],
      [gx0 + gw * .58, gy0 - gh * .50],
      [gx0 + gw * .76, gy0 - gh * .39],
      [gx0 + gw * .95, gy0 - gh * .33],
    ];

    const k1 = clamp(kShow * 2.1);
    const k2 = clamp((kShow - .42) * 1.8);
    if (k1 > 0) fr.poly(pUp, { color: COL.red, w: 5, k: k1 });
    if (k2 > 0) {
      fr.poly(pDown, { color: kTruth > .15 ? '#7E8D85' : '#3C8C68', w: 5, k: k2, dash: kTruth > .15 ? [10, 8] : [] });
      if (k2 > .85 && kTruth < .5) {
        fr.text('伤势下降？', gx0 + gw * .76, gy0 - gh * .49, { font: 'sans', size: 22, color: '#2F7A58', a: 1 - kTruth * 2 });
      }
    }
    // 真相红线：7F 之后实际陡升冲顶（示意）
    if (kTruth > 0) {
      const pTrue = [
        [gx0 + gw * .40, gy0 - gh * .68],
        [gx0 + gw * .56, gy0 - gh * .80],
        [gx0 + gw * .75, gy0 - gh * .91],
        [gx0 + gw * .95, gy0 - gh * .97],
      ];
      fr.poly(pTrue, { color: COL.redBright, w: 5.5, k: kTruth, glow: 8, glowColor: COL.redBright });
      if (kTruth > .65) {
        fr.text('实际伤亡率（示意）', gx0 + gw * .68, gy0 - gh * .99, { font: 'sans', size: 21, color: COL.red, a: ss(kTruth, .65, 1) });
      }
    }
  });
}

/* ---------- 镜头 9：1987 年纽约高楼坠猫（45.5–53.5s） ---------- */
CH.s9_cat_fall = function (fr, t, t0) {
  const lt = t - t0;
  const fall = seg(lt, 1.0, 6.2);
  // 城市天空（视差 1）
  fr.rect(0, 0, W, H, { fill: fr.grad(0, 0, 0, 830, [[0, '#2C3F56'], [.55, '#59748F'], [1, '#A4B5C2']]) });
  const camY = lerp(0, 260, E.io3(fall));

  // 远景天际线（移动慢）
  fr.g({ at: [0, camY * .25] }, () => {
    [[140, 420, 170, 520], [340, 340, 140, 600], [1420, 310, 160, 640], [1620, 380, 190, 560]].forEach(([bx, by, bw, bh]) => {
      fr.rect(bx, by, bw, bh, { fill: '#3A4A5E' });
    });
  });

  // 中景红砖公寓高楼
  fr.g({ at: [0, -180 + camY * .65] }, () => {
    const bx = 560, bw = 470, bh = 1200;
    fr.rect(bx, -60, bw, bh, { fill: '#8B4539', color: '#592921', w: 3 });
    fr.rect(bx + 18, -60, bw - 36, bh, { fill: '#994E40' });
    for (let row = 0; row < 10; row++) {
      for (let col = 0; col < 4; col++) {
        const wx = bx + 48 + col * 100, wy = 20 + row * 102;
        const lit = hash(row * 7 + col * 3) > .42;
        fr.rect(wx, wy, 56, 68, { r: 4, fill: lit ? '#F2D08A' : '#2C3846', color: '#47211A', w: 2 });
      }
    }
    // 右侧楼层高度标尺
    const rx = bx + bw + 55;
    fr.line(rx, 40, rx, 980, { w: 3, color: '#D4DCE3', a: .85 });
    [['32F', 80], ['15F', 340], ['7F', 610], ['2F', 860]].forEach(([lb, yy]) => {
      fr.line(rx - 14, yy, rx + 14, yy, { w: 3, color: lb === '7F' ? COL.gold : '#D4DCE3' });
      fr.text(lb, rx + 30, yy, { font: 'mono', size: 26, color: lb === '7F' ? COL.gold : '#E6EDF2', align: 'l' });
    });
  });

  // 高空跳出翻身展开四肢的橘猫
  const catY = lerp(220, 620, E.in2(fall)) + Math.sin(lt * 4) * 5;
  const catX = lerp(995, 1185, E.out2(fall));
  const flip = lerp(-1.9, 0.0, E.out3(seg(lt, 1.0, 2.3)));
  CH.catFlat(fr, catX, catY, 1.38, { pose: lt > 1.7 ? 'glide' : 'walk', rot: flip, a: ss(lt, .4, 1.0) });

  // 降落伞示意虚线弧（5.0s 起体现“像降落伞”）
  if (lt > 4.6) {
    const pa = ss(lt, 4.6, 5.2);
    fr.arc(catX + 10, catY - 22, 82, Math.PI + .35, -.35, { color: COL.gold, w: 3, dash: [8, 7], a: pa * .8 });
  }

  fr.text('1987', 110, 96, { font: 'sansh', size: 46, color: COL.gold, align: 'l', a: ss(lt, .4, .9), shadow: .5 });
  fr.text('纽约 · 动物医学中心', 252, 98, { font: 'sans', size: 30, color: '#EFF2F5', align: 'l', a: ss(lt, .6, 1.1), shadow: .5 });
};

/* ---------- 镜头 10：兽医院接诊 132 只猫 + 伤势下降临床曲线（53.5–62.5s） ---------- */
CH.s10_cat_clinic = function (fr, t, t0) {
  const lt = t - t0;
  fr.rect(0, 0, W, H, { fill: '#2B2420' });
  fr.rect(0, 650, W, 430, { fill: '#3A322D' });

  // 左侧：暖色兽医院大门 + 小猫走进去 + 计数跳到 132
  fr.g({ at: [140, 165] }, () => {
    fr.rect(0, 0, 560, 485, { r: 8, fill: '#D9CEB8', color: '#9E9077', w: 3 });
    fr.rect(0, 0, 560, 44, { fill: '#8B4A39' });
    // 红十字灯牌
    fr.rect(190, 62, 180, 66, { r: 8, fill: '#F7F3EA', color: '#9E9077', w: 2 });
    fr.rect(268, 75, 24, 40, { fill: COL.red });
    fr.rect(260, 83, 40, 24, { fill: COL.red });
    fr.text('动物医学中心', 280, 152, { font: 'sans', size: 24, color: '#4A3B2C' });
    // 温暖大门
    fr.rect(210, 230, 140, 255, { r: 6, fill: '#F6D992', color: '#7D6648', w: 3 });
    // 送医样本计数器
    const cnt = Math.round(lerp(0, 132, E.out3(seg(lt, .4, 4.2))));
    fr.rect(385, 210, 152, 102, { r: 8, fill: '#21262D' });
    fr.text('送医统计', 461, 238, { font: 'sansr', size: 20, color: '#B5C0CC' });
    fr.text(String(cnt), 461, 280, { font: 'latinm', size: 46, color: COL.gold });
  });

  // 三只小猫排队走入医院
  for (let i = 0; i < 3; i++) {
    const walk = seg(lt, i * 1.1, i * 1.1 + 3.0);
    if (walk > 0 && walk < 1) {
      const cx = lerp(110, 420, walk), ca = Math.min(ss(walk, 0, .15), 1 - ss(walk, .82, 1));
      CH.catFlat(fr, cx, 618, 1.05, { pose: 'walk', phase: lt * 1.8 + i, a: ca });
    }
  }

  // 右侧：临床记录板（2F->7F 升，过 7F 往下掉）
  clinicChart(fr, 820, 130, 940, 560, seg(lt, .6, 6.4), 0);
};

/* ---------- 镜头 11：楼底暗区“未送医”样本 + 真实曲线翻红冲顶（62.5–71.0s） ---------- */
CH.s11_cat_hidden = function (fr, t, t0) {
  const lt = t - t0;
  // 左冷暗夜街区（漏掉的样本）vs 右暖临床统计
  fr.rect(0, 0, 950, H, { fill: '#121924' });
  fr.rect(950, 0, W - 950, H, { fill: '#2B2420' });
  fr.rect(0, 665, 950, 415, { fill: '#0C1119' });

  // 左半幅：高楼墙角暗影 + 4 只虚线静止小猫 + 红色印章“未送医”
  fr.rect(85, 80, 230, 585, { fill: '#1F2836', color: '#2F3D52', w: 2 });
  const gA = ss(lt, .3, 1.1);
  [[410, 622], [565, 636], [715, 626], [830, 638]].forEach(([cx, cy], idx) => {
    CH.catFlat(fr, cx, cy, 1.02, { pose: 'ghost', a: gA * ss(lt, .3 + idx * .2, .9 + idx * .2) });
  });
  const stA = ss(lt, 1.2, 1.7);
  if (stA > 0) {
    fr.g({ at: [610, 430], rot: -.12, s: lerp(1.3, 1.0, E.outBack(stA)), a: stA }, () => {
      fr.rect(-140, -46, 280, 92, { r: 10, fill: rgba(COL.redBright, .16), color: COL.redBright, w: 4 });
      fr.text('当场身亡 · 未送医', 0, 0, { font: 'sansh', size: 28, color: COL.redBright });
    });
  }
  fr.text('未被计入统计的样本', 540, 725, { font: 'sans', size: 25, color: COL.redBright, a: gA });

  // 右半幅：记录板曲线翻红陡升
  clinicChart(fr, 1020, 120, 790, 515, 1.0, ss(lt, 1.8, 4.6));
  fr.text('W. O. Whitney & C. J. Mehlhaff, JAVMA (1987) · 示意', 1415, 725, { font: 'sansr', size: 19, color: '#9E9077', a: ss(lt, 2.2, 3.0) });
};
})();
