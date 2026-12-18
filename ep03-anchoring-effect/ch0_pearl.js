/* ch0_pearl.js — 第 0 章：1978 纽约第五大道黑珍珠奇迹（0–17.10s）+ 暗场鎏金片名卡（17.10–21.35s）
 * 精确对齐《We Never (Remix)》112.9 BPM 拍网：17.10s 踩进 Bar 4 LIFT 1 闪白进片名卡
 */
(function (G) {
'use strict';
const { W, H, clamp, lerp, seg, ss, E, rgba, mix } = G.VK;
const CH = G.CH;
const COL = CH.COL;

/* -------------------------------------------------------------------------- */
/* s1 (0.00 - 4.34s): 炸场倒叙钩子 —— 滞销“次品”2.22s 骤然翻身顶奢天价        */
/* -------------------------------------------------------------------------- */
CH.s1 = function (fr, t) {
  CH.darkDesk(fr, 1);

  const flip = ss(t, 2.18, 2.78, E.io3); // 2.22s Half-bar 闪亮拉开橱窗
  const shake = t >= 2.20 && t < 2.48 ? Math.sin((t - 2.20) * 65) * (1 - (t - 2.20) / 0.28) * 7 : 0;

  fr.text('1970s  ·  TAHITIAN BLACK PEARL', 110, 88, { font: 'mono', size: 16, color: '#9D8E75', align: 'l', track: 2.5 });
  fr.text('NEW YORK · FIFTH AVENUE', 1810, 88, { font: 'mono', size: 16, color: COL.gold, align: 'r', track: 2.5, a: flip });

  fr.g({ at: [shake, shake * 0.5] }, () => {
    const winW = lerp(740, 1240, flip);
    const winH = lerp(520, 565, flip);
    CH.velvetShowcase(fr, W / 2, 428, winW, winH, {
      spotA: lerp(0.18, 1.0, flip),
      badge: flip > 0.35 ? 'FIFTH AVENUE  ·  LUXURY WINDOW' : null,
      a: 1,
    });

    if (flip > 0.02) {
      const gemIn = ss(t, 2.22, 2.75, E.o3);
      const liftY = lerp(42, 0, gemIn);
      fr.g({ at: [535, 365 + liftY], s: lerp(0.7, 1.0, gemIn), a: gemIn }, () => {
        CH.diamondGem(fr, 0, 0, 54, t);
        CH.priceTag(fr, 0, 118, '顶级钻石', '顶奢天价', { w: 196, h: 72, tone: 'gold', priceSize: 23 });
      });
      fr.g({ at: [1385, 365 + liftY], s: lerp(0.7, 1.0, gemIn), a: gemIn }, () => {
        CH.emeraldGem(fr, 0, 0, 52, t);
        CH.priceTag(fr, 0, 118, '稀有祖母绿', '顶奢天价', { w: 196, h: 72, tone: 'gold', priceSize: 23 });
      });

      const beamA = ss(t, 2.55, 3.05) * 0.78;
      fr.line(605, 365, 815, 390, { color: COL.goldHi, w: 2.2, dash: [8, 7], a: beamA });
      fr.line(1315, 365, 1105, 390, { color: COL.goldHi, w: 2.2, dash: [8, 7], a: beamA });
    }

    const pearlIn = ss(t, 0.08, 0.42, E.o3);
    CH.blackPearlStrand(fr, W / 2, 392, 1.08, {
      t,
      lustre: lerp(0.14, 1.0, flip),
      a: pearlIn,
    });

    const dullIn = ss(t, 0.25, 0.50, E.o3);
    if (flip < 0.5) {
      CH.priceTag(fr, W / 2, 622, '大溪地黑珍珠', '无人问津 · $0', {
        w: 280, h: 86, tone: 'dull', s: lerp(1.16, 1, dullIn), a: dullIn * (1 - flip * 2),
      });
    } else {
      const surge = ss(t, 2.65, 3.10, E.o3);
      CH.priceTag(fr, W / 2, 622, '仅靠换了个邻居', '瞬间身价 · 天价！', {
        w: 310, h: 88, tone: 'red', priceSize: 28, s: lerp(1.14, 1.02, surge), a: (flip - 0.5) * 2,
      });
    }
  });
};

/* -------------------------------------------------------------------------- */
/* s2 (4.34 - 8.59s): 左右羊皮纸档案对比 —— 白珍珠唯一标准 vs 黑珍珠滞销     */
/* -------------------------------------------------------------------------- */
CH.s2 = function (fr, t, t0) {
  CH.darkDesk(fr, 1);

  const headA = ss(t, t0, t0 + 0.35);
  fr.text('1970s 珠宝市场共识', W / 2, 92, { font: 'sansh', size: 34, color: COL.goldHi, track: 3, a: headA });
  fr.line(W / 2 - 220, 122, W / 2 + 220, 122, { color: COL.goldDark, w: 1.5, a: headA * 0.7 });

  const leftIn = ss(t, t0 + 0.05, t0 + 0.45, E.o3);
  const rightIn = ss(t, t0 + 0.28, t0 + 0.72, E.o3);
  const stampK = ss(t, t0 + 2.00, t0 + 2.28, E.o3); // 6.47s Half-bar 斜砸印章

  fr.g({ at: [0, lerp(28, 0, leftIn)], a: leftIn }, () => {
    CH.parchmentCard(fr, 175, 152, 700, 560);
    fr.text('传统南海白珍珠', 525, 206, { font: 'sansh', size: 30, color: COL.ink, track: 2 });
    fr.rect(365, 232, 320, 32, { r: 6, fill: '#B68934', a: 0.18 });
    fr.text('THE ONLY STANDARD', 525, 248, { font: 'mono', size: 14, color: '#7D5817', track: 2 });

    fr.glow(525, 392, 170, COL.gold, 0.25);
    CH.whitePearlStrand(fr, 525, 405, 1.12);
    CH.priceTag(fr, 525, 616, '市场唯一共识', '皇室名流抢购', { w: 290, h: 84, tone: 'gold', priceSize: 25 });
  });

  fr.g({ a: rightIn }, () => {
    fr.line(W / 2, 220, W / 2, 650, { color: COL.goldDark, w: 1.5, dash: [6, 8], a: 0.5 });
    fr.circle(W / 2, 430, 30, { fill: '#1E140E', color: COL.gold, w: 2.2 });
    fr.text('VS', W / 2, 431, { font: 'latinm', size: 22, color: COL.goldHi, track: 1 });
  });

  fr.g({ at: [0, lerp(28, 0, rightIn)], a: rightIn }, () => {
    CH.parchmentCard(fr, 1045, 152, 700, 560, { paper: '#C7BEAB' });
    fr.text('大溪地黑珍珠', 1395, 206, { font: 'sansh', size: 30, color: '#2F2B28', track: 2 });
    fr.text('TAHITIAN DARK PEARL', 1395, 248, { font: 'mono', size: 14, color: '#6E665B', track: 2 });

    fr.rect(1195, 282, 400, 238, { r: 10, fill: '#14171E', color: '#454A54', w: 2 });
    CH.blackPearlStrand(fr, 1395, 378, 0.92, { t, lustre: 0.14, bust: false });
    CH.priceTag(fr, 1395, 616, '早期市场评价', '一颗都卖不掉', { w: 290, h: 84, tone: 'dull', priceSize: 25 });

    if (stampK > 0.02) {
      CH.stamp(fr, 1455, 482, '畸形次品 · 滞销', {
        w: 256, h: 56, size: 22, rot: -0.11, s: lerp(1.5, 1.0, stampK), a: stampK,
      });
    }
  });
};

/* -------------------------------------------------------------------------- */
/* s3 (8.59 - 12.85s): 上半拍入第五大道门店 → 下半拍否决清仓摆上正门主橱窗    */
/* -------------------------------------------------------------------------- */
CH.s3 = function (fr, t, t0) {
  CH.darkDesk(fr, 1);
  const lt = t - t0; // 0..4.26s
  const phase2 = ss(lt, 2.02, 2.38, E.io3); // 10.72s Half-bar 切进正门橱窗

  // 上半拍：Harry Winston 门店与推送黑盒
  if (phase2 < 0.98) {
    fr.g({ a: 1 - phase2 }, () => {
      const inK = ss(lt, 0, 0.45, E.o3);
      const slideK = ss(lt, 0.45, 1.85, E.io3);
      fr.g({ a: ss(lt, 0.05, 0.35) }, () => {
        fr.rect(110, 74, 520, 76, { r: 10, fill: '#221811', color: COL.goldDark, w: 1.8 });
        fr.text('1978 · 纽约第五大道', 138, 98, { font: 'mono', size: 15, color: COL.gold, align: 'l', track: 2 });
        fr.text('珍珠商阿萨尔  →  海瑞·温斯顿', 138, 128, { font: 'sans', size: 22, color: '#F5ECE0', align: 'l', track: 1.5 });
      });

      CH.fifthAveFacade(fr, W / 2, 658, lerp(0.95, 1.04, inK), { lit: lerp(0.55, 1.0, slideK), a: inK });

      fr.line(250, 735, 960, 735, { color: COL.goldDark, w: 2.5, dash: [8, 6], a: 0.65 * inK });
      fr.circle(250, 735, 6, { fill: COL.gold, a: inK });
      fr.circle(960, 735, 7, { fill: COL.goldHi, a: inK });

      const boxX = lerp(310, 960, slideK);
      const boxA = inK * (1 - ss(lt, 1.72, 2.02));
      if (boxA > 0.02) {
        fr.g({ at: [boxX, 725], a: boxA }, () => {
          fr.rect(-100, -48, 200, 86, { r: 8, fill: '#151924', color: COL.gold, w: 2.4 });
          [-22, -11, 0, 11, 22].forEach((px, idx) => {
            const py = -12 + Math.abs(idx - 2) * -2.2;
            fr.circle(px, py, 5.8 - Math.abs(idx - 2) * 0.4, { fill: '#1D2533', color: COL.peacock, w: 1 });
            fr.circle(px - 1.6, py - 1.8, 1.6, { fill: '#FFF', a: 0.85 });
          });
          fr.text('滞销黑珍珠匣', 0, 20, { font: 'sansm', size: 15, color: COL.goldHi });
        });
      }
    });
  }

  // 下半拍：正门主丝绒橱窗，红叉划掉「打折清仓」
  if (phase2 > 0.02) {
    fr.g({ a: phase2 }, () => {
      const rejectK = ss(lt, 2.45, 2.95, E.o3);
      const spotK = ss(lt, 2.45, 3.60, E.io3);
      CH.velvetShowcase(fr, W / 2, 430, 1140, 565, {
        spotA: lerp(0.50, 1.0, spotK),
        badge: 'HARRY WINSTON · MAIN WINDOW',
      });

      const cardA = 1 - ss(lt, 3.55, 4.05);
      if (cardA > 0.02) {
        fr.g({ at: [365, 290], a: cardA }, () => {
          CH.parchmentCard(fr, -155, -82, 310, 164, { paper: '#D8CEBA' });
          fr.text('常规思路：打折清仓', 0, -28, { font: 'sans', size: 22, color: COL.ink });
          fr.text('低价甩卖 / 进角落特价区', 0, 12, { font: 'sansm', size: 17, color: '#615444' });
          fr.text('SALE  -70%', 0, 46, { font: 'mono', size: 18, color: '#7D6D58' });
          if (rejectK > 0.02) {
            const k1 = clamp(rejectK * 2), k2 = clamp((rejectK - 0.35) * 2);
            fr.line(-120, -56, lerp(-120, 120, k1), lerp(-56, 56, k1), { color: COL.redBright, w: 9 });
            if (k2 > 0) fr.line(120, -56, lerp(120, -120, k2), lerp(-56, 56, k2), { color: COL.redBright, w: 9 });
          }
        });
      }

      CH.blackPearlStrand(fr, W / 2, 396, 1.22, { t, lustre: lerp(0.65, 1.0, spotK) });
      CH.priceTag(fr, W / 2, 636, '1978 · 正门主位', '第五大道最显眼橱窗', {
        w: 340, h: 82, tone: 'gold', priceSize: 25, a: ss(lt, 2.30, 2.75),
      });
    });
  }
};

/* -------------------------------------------------------------------------- */
/* s4 (12.85 - 17.10s): 三宝石围锚同等天价 + 15.20s 重砸 SOLD OUT & 奢牌跟进  */
/* -------------------------------------------------------------------------- */
CH.s4 = function (fr, t, t0) {
  CH.darkDesk(fr, 1);
  const lt = t - t0; // 0..4.25s

  const diaK = ss(lt, 0.00, 0.36, E.o3);
  const rubyK = ss(lt, 0.45, 0.80, E.o3);
  const emeK = ss(lt, 0.88, 1.22, E.o3);
  const lockK = ss(lt, 1.25, 1.65, E.o3); // 14.50s 锁锚
  const soldK = ss(lt, 2.30, 2.58, E.o3); // 15.20s 重砸 SOLD OUT
  const waveK = ss(lt, 2.58, 3.60, E.o3); // 两侧奢牌扩散

  const shake = lt >= 2.30 && lt < 2.55 ? Math.sin((lt - 2.30) * 70) * 6 * (1 - (lt - 2.30) / 0.25) : 0;
  const winW = lerp(1280, 920, soldK);

  fr.text('ANCHOR LOCKED  ·  旁侧参照物锁定同阶顶奢', W / 2, 78, {
    font: 'mono', size: 16, color: COL.goldHi, track: 3, a: lockK * (1 - soldK * 0.2), glow: 10, glowColor: COL.gold,
  });

  fr.g({ at: [shake, shake * 0.4] }, () => {
    CH.velvetShowcase(fr, W / 2, 444, winW, 578, { spotA: 1.0, badge: soldK > 0.3 ? '1978 · ONE WEEK LATER' : 'FIFTH AVENUE · ANCHOR DISPLAY' });

    const gemFade = 1 - soldK * 0.85;
    if (lockK > 0.02 && gemFade > 0.04) {
      [[620, 340, 825, 382], [1290, 260, 1085, 365], [1290, 480, 1085, 425]].forEach(([x1, y1, x2, y2]) => {
        const mx = lerp(x1, x2, lockK), my = lerp(y1, y2, lockK);
        fr.line(x1, y1, mx, my, { color: COL.gold, w: 3, a: 0.78 * lockK * gemFade });
        fr.circle(mx, my, 5.5, { fill: COL.goldHi, a: lockK * gemFade });
      });
    }

    if (diaK > 0.01 && gemFade > 0.04) {
      fr.g({ at: [535, 342 + lerp(32, 0, diaK)], a: diaK * gemFade }, () => {
        CH.diamondGem(fr, 0, 0, 54, t);
        CH.priceTag(fr, 0, 118, 'TOP DIAMOND', '顶级钻石 · 天价', { w: 218, h: 70, tone: 'gold', priceSize: 21 });
      });
    }
    if (rubyK > 0.01 && gemFade > 0.04) {
      fr.g({ at: [1380, 252 + lerp(26, 0, rubyK)], a: rubyK * gemFade }, () => {
        CH.rubyGem(fr, 0, 0, 40, t);
        CH.priceTag(fr, 0, 90, 'PIGEON BLOOD', '稀世红宝石', { w: 204, h: 60, tone: 'gold', subSize: 14, priceSize: 19 });
      });
    }
    if (emeK > 0.01 && gemFade > 0.04) {
      fr.g({ at: [1380, 474 + lerp(26, 0, emeK)], a: emeK * gemFade }, () => {
        CH.emeraldGem(fr, 0, 0, 41, t);
        CH.priceTag(fr, 0, 92, 'ROYAL EMERALD', '顶级祖母绿', { w: 204, h: 60, tone: 'gold', subSize: 14, priceSize: 19 });
      });
    }

    CH.blackPearlStrand(fr, W / 2, 390, 1.08, { t, lustre: 1.0 });

    if (lockK < 0.45) {
      CH.priceTag(fr, W / 2, 628, '大溪地黑珍珠', '正在重新估值...', {
        w: 280, h: 80, tone: 'dull', priceSize: 24, a: 1 - lockK * 2,
      });
    } else {
      CH.priceTag(fr, W / 2, 628, soldK > 0.5 ? '大溪地黑珍珠' : '锚定同一奢侈阶梯', soldK > 0.5 ? '全部高价售罄' : '标上同等天价！', {
        w: 300, h: 82, tone: soldK > 0.5 ? 'gold' : 'red', priceSize: 26, a: (lockK - 0.45) / 0.55,
      });
    }

    if (soldK > 0.02) {
      CH.stamp(fr, W / 2, 500, 'SOLD OUT · 不到一周', {
        w: 350, h: 72, size: 27, rot: -0.09, s: lerp(1.55, 1.0, soldK), a: soldK,
      });
    }
  });

  if (waveK > 0.02) {
    const brands = [
      { side: -1, y: 250, name: 'CARTIER', zh: '卡地亚跟进上架' },
      { side: -1, y: 430, name: 'TIFFANY & CO.', zh: '蒂芙尼争相采购' },
      { side: -1, y: 610, name: 'VAN CLEEF', zh: '梵克雅宝全线引入' },
      { side: 1, y: 250, name: 'BLACK PEARL', zh: '从“次品”变身份象征' },
      { side: 1, y: 430, name: 'NEW CATEGORY', zh: '全球顶级奢品诞生' },
      { side: 1, y: 610, name: 'ANCHOR EFFECT', zh: '全凭第一批高价锚点' },
    ];
    brands.forEach((b, idx) => {
      const k = clamp((waveK - (idx % 3) * 0.14) * 2.4);
      if (k <= 0.01) return;
      const bx = b.side < 0 ? lerp(170, 260, k) : lerp(1750, 1660, k);
      fr.g({ at: [bx, b.y], a: k }, () => {
        fr.rect(-180, -46, 360, 92, { r: 10, fill: '#221710', color: idx >= 3 ? COL.gold : COL.goldDark, w: 2 });
        fr.text(b.name, 0, -15, { font: 'latinm', size: 20, color: COL.goldHi, track: 2.5 });
        fr.text(b.zh, 0, 18, { font: 'sansm', size: 19, color: '#E8DAC2' });
      });
    });
  }
};

/* -------------------------------------------------------------------------- */
/* s5_title (17.10 - 21.35s): Bar 4 LIFT 1 暗场鎏金片名卡（03 / 07）          */
/* -------------------------------------------------------------------------- */
CH.s5_title = function (fr, t, t0) {
  const lt = t - t0;
  fr.rect(0, 0, W, H, { fill: '#0D0908' });
  fr.rect(0, 0, W, H, {
    fill: fr.rgrad(W / 2, 415, 20, 740, [
      [0, '#4F3416', 0.55],
      [0.45, '#1D120B', 0.45],
      [1, '#0D0908', 1],
    ]),
  });

  const rayA = ss(lt, 0.12, 0.90);
  fr.g({ at: [W / 2, 415], rot: lt * 0.04, a: rayA }, () => {
    for (let i = 0; i < 56; i++) {
      const ang = (i * Math.PI * 2) / 56;
      const r1 = 150, r2 = i % 2 === 0 ? 780 : 540;
      fr.line(Math.cos(ang) * r1, Math.sin(ang) * r1, Math.cos(ang) * r2, Math.sin(ang) * r2, {
        color: COL.gold,
        w: i % 4 === 0 ? 1.8 : 0.9,
        a: i % 4 === 0 ? 0.24 : 0.11,
      });
    }
  });

  const topA = ss(lt, 0.18, 0.80);
  fr.g({ a: topA }, () => {
    fr.line(W / 2 - 230, 108, W / 2 - 120, 108, { color: COL.goldDark, w: 1.5 });
    fr.line(W / 2 + 120, 108, W / 2 + 230, 108, { color: COL.goldDark, w: 1.5 });
    fr.text('七大认知陷阱', W / 2, 108, { font: 'sans', size: 28, color: COL.gold, track: 6 });
  });

  const anchorK = ss(lt, 0.10, 1.00, E.o3);
  CH.bronzeAnchor(fr, W / 2, lerp(225, 315, anchorK), 0.92, { a: anchorK });

  const titleK = ss(lt, 0.42, 1.12, E.o3);
  const goldGrad = [[0, '#FFF1CC'], [0.38, '#E7C477'], [0.72, '#C39445'], [1, '#8C6223']];
  fr.text('锚 定 效 应', W / 2, 542, {
    font: 'serifh',
    size: 112,
    track: lerp(28, 12, titleK),
    grad: goldGrad,
    glow: 28,
    glowColor: '#A8742B',
    a: titleK,
  });

  const subK = ss(lt, 0.72, 1.32);
  fr.text('ANCHORING EFFECT', W / 2, 646, {
    font: 'latinm', size: 26, color: '#D7C196', track: 8, a: subK,
  });

  fr.g({ at: [W / 2, 742], a: subK }, () => {
    const total = 7, epNo = 3;
    const boxW = 36, gap = 8, barW = total * boxW + (total - 1) * gap;
    const startX = -barW / 2 - 48;
    for (let i = 0; i < total; i++) {
      const bx = startX + i * (boxW + gap);
      const on = i < epNo;
      fr.rect(bx, -7, boxW, 14, {
        r: 4,
        fill: on ? COL.gold : '#241C15',
        color: on ? '#FFF0C4' : '#5E4B32',
        w: on ? 1.8 : 1.4,
        glow: on ? 12 : 0,
        glowColor: COL.gold,
      });
    }
    fr.text('第 3 / 7 集', startX + barW + 22, 0, {
      font: 'sans', size: 20, color: '#EBD39D', align: 'l', track: 2,
    });
  });
};

})(window);
