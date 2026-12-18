/* ch3_end.js — 第 3 章：拆锚两招与第五大道神回场（76.62–95.80s · 精准对齐 76.62s DIP）
 * s19: 第一招遮掉参照物 | s20: 第二招先手出锚 | s21: 第五大道撤走钻石+金刃斩链 | s22_credits: 文献尾卡 03/07
 */
(function (G) {
'use strict';
const { W, H, clamp, lerp, ss, E, rgba } = G.VK;
const CH = G.CH;
const COL = CH.COL;

/* s19 (76.62 - 80.87s): DIP 第一招 —— 遮掉原价和参照物，孤立重估真实价值 */
CH.s19 = function (fr, t, t0) {
  CH.darkDesk(fr, 1);
  const lt = t - t0;
  const inK = ss(lt, 0, 0.45, E.o3);
  const coverK = ss(lt, 1.05, 1.85, E.io3); // 黑金滑门滑入遮死参照物

  CH.parchmentCard(fr, 230, 105, 1460, 645);
  fr.rect(280, 155, 220, 46, { r: 8, fill: '#221710', color: COL.gold, w: 2 });
  fr.text('破局第一招', 390, 178, { font: 'sansh', size: 22, color: COL.goldHi });
  fr.text('遮掉参照物，孤立重估价值', 960, 178, { font: 'serifh', size: 42, color: COL.ink, track: 3, a: inK });
  fr.line(340, 225, 1580, 225, { color: '#9D8E74', w: 1.5 });

  // 左侧“虚假高锚”区，随后被黑金滑门彻底掩盖
  fr.g({ at: [620, 440] }, () => {
    fr.rect(-230, -145, 460, 290, { r: 12, fill: '#331210', color: COL.redBright, w: 2 });
    fr.text('干扰锚点', 0, -82, { font: 'sansm', size: 22, color: '#FFB8AC' });
    fr.text('原价 ¥1999', 0, -12, { font: 'mono', size: 46, color: '#FFF0EC' });
    fr.text('天价钻石邻居 / 限时折扣', 0, 66, { font: 'sansm', size: 20, color: '#E0A89D' });

    if (coverK > 0.01) {
      const shW = 472 * coverK;
      fr.rect(-236, -150, shW, 300, { r: 12, fill: '#17110E', color: COL.gold, w: 3 });
      if (coverK > 0.65) {
        fr.text('已屏蔽一切参照物', 0, 0, { font: 'sansh', size: 28, color: COL.goldHi, a: (coverK - 0.65) / 0.35 });
      }
    }
  });

  // 右侧纯净孤立单品估价
  fr.g({ at: [1300, 440] }, () => {
    fr.rect(-230, -145, 460, 290, { r: 12, fill: '#221B15', color: COL.gold, w: 2.5 });
    fr.text('只剩下它本身', 0, -82, { font: 'sansm', size: 22, color: COL.gold });
    fr.text('¥299', 0, -10, { font: 'mono', size: 64, color: COL.goldHi });
    fr.text('抛开折扣，你还会原意买吗？', 0, 74, { font: 'sansh', size: 23, color: '#F2E5CF' });
  });
};

/* s20 (80.87 - 85.12s): DIP 第二招 —— 谈判先手扔出己方锚点 */
CH.s20 = function (fr, t, t0) {
  CH.darkDesk(fr, 1);
  const lt = t - t0;
  const inK = ss(lt, 0, 0.45, E.o3);
  const throwK = ss(lt, 0.85, 1.55, E.o3);

  CH.parchmentCard(fr, 230, 105, 1460, 645);
  fr.rect(280, 155, 220, 46, { r: 8, fill: '#221710', color: COL.gold, w: 2 });
  fr.text('破局第二招', 390, 178, { font: 'sansh', size: 22, color: COL.goldHi });
  fr.text('别等对方开价，由你先扔出锚点', 960, 178, { font: 'serifh', size: 40, color: COL.ink, track: 2, a: inK });
  fr.line(340, 225, 1580, 225, { color: '#9D8E74', w: 1.5 });

  // 谈判心理区间轴
  const ay = 520;
  fr.line(400, ay, 1520, ay, { color: '#4A3B2D', w: 5 });
  // 我方主动抢占区高亮
  const myX = 1280;
  fr.rect(myX - 180, ay - 22, 360, 44, { r: 8, fill: COL.gold, a: 0.25 * throwK });
  fr.circle(580, ay, 11, { fill: '#6E7885' });
  fr.text('对方惯用的试探低锚', 580, ay + 48, { font: 'sansm', size: 21, color: '#6E6354' });

  // 己方抢先落锚
  CH.bronzeAnchor(fr, myX, lerp(190, 385, throwK), 0.72, { a: throwK });
  fr.circle(myX, ay, 14, { fill: COL.goldHi, color: '#6E4C1B', w: 3, a: throwK });
  CH.priceTag(fr, myX, ay + 90, '主动先开出合理高锚', '直接锁死谈判有利区间', {
    w: 320, h: 80, tone: 'gold', priceSize: 22, a: throwK,
  });
};

/* s21 (85.12 - 91.50s): 回到 1978 第五大道 —— 撤走钻石祖母绿 + 金刃斩断青铜锚链 */
CH.s21 = function (fr, t, t0) {
  const lt = t - t0; // 0..6.38s
  const fadeOutNeighbors = 1 - ss(lt, 0.35, 2.15, E.io3); // 左右钻石宝石逐一隐没
  const darkClean = ss(lt, 1.40, 2.80, E.io3);             // 背景趋于纯净黑夜
  const slashK = ss(lt, 3.20, 3.70, E.o3);                 // 88.32s 金刃斩链
  const breakK = ss(lt, 3.50, 4.70, E.o3);

  CH.darkDesk(fr, 1 - darkClean * 0.78);

  // 第五大道橱窗与三颗宝石在前半段缓缓隐没
  if (fadeOutNeighbors > 0.02) {
    CH.velvetShowcase(fr, W / 2, 430, 1240, 565, {
      spotA: fadeOutNeighbors,
      badge: '1978 · FIFTH AVENUE',
      a: fadeOutNeighbors,
    });
    fr.g({ at: [535, 365], a: fadeOutNeighbors }, () => CH.diamondGem(fr, 0, 0, 54, t));
    fr.g({ at: [1385, 290], a: fadeOutNeighbors }, () => CH.rubyGem(fr, 0, 0, 42, t));
    fr.g({ at: [1385, 495], a: fadeOutNeighbors }, () => CH.emeraldGem(fr, 0, 0, 44, t));
  }

  // 纯黑夜微光下，独自悬停的大溪地黑珍珠
  fr.glow(W / 2, 365, 240, COL.peacock, 0.14 * darkClean);
  CH.blackPearlStrand(fr, W / 2, 365, 1.15, { t, lustre: lerp(1.0, 0.65, darkClean), bust: false });

  // 下方相连的锚链与青铜锚，88.32s 被鎏金光刃横斩后快速下坠淡出画面
  const chainA = 1 - ss(lt, 3.45, 4.10);
  if (chainA > 0.03) {
    const gap = breakK * 95;
    fr.line(W / 2, 445, W / 2, 515 - gap * 0.2, { color: COL.goldDark, w: 5, dash: [10, 6], a: chainA });
    fr.g({ at: [0, gap], rot: breakK * 0.22, a: chainA }, () => {
      fr.line(W / 2, 525, W / 2, 585, { color: COL.goldDark, w: 5, dash: [10, 6] });
      CH.bronzeAnchor(fr, W / 2, 650, 0.45);
    });
  }

  // 鎏金横斩光刃
  if (slashK > 0.02 && slashK < 0.98) {
    const sx = lerp(600, 1320, slashK);
    fr.line(sx - 180, 520, sx + 80, 520, { color: COL.goldHi, w: 5, glow: 22, glowColor: COL.gold, a: 1 - slashK });
  }

  // 剥离参照物后的纯粹定格金标
  const finalA = ss(lt, 3.60, 4.40);
  if (finalA > 0.01) {
    CH.priceTag(fr, W / 2, 632, '剥离所有旁侧参照物', '看见事物本身的真实价值', {
      w: 380, h: 86, tone: 'gold', priceSize: 25, a: finalA,
    });
  }
};

/* s22_credits (91.50 - 95.80s): 暗场真实文献尾卡 + 03 / 07 + 下集预告 */
CH.s22_credits = function (fr, t, t0) {
  const lt = t - t0;
  const inK = ss(lt, 0, 0.70, E.o3);
  fr.rect(0, 0, W, H, { fill: '#0D0908' });
  fr.rect(0, 0, W, H, {
    fill: fr.rgrad(W / 2, 340, 20, 760, [
      [0, '#442D14', 0.45],
      [0.5, '#17100B', 0.55],
      [1, '#0D0908', 1],
    ]),
  });

  const goldGrad = [[0, '#FFF1CC'], [0.42, '#E7C477'], [1, '#9E6E24']];
  fr.text('锚 定 效 应', W / 2, 182, {
    font: 'serifh', size: 84, track: 10, grad: goldGrad, glow: 22, glowColor: '#A8742B', a: inK,
  });
  fr.text('ANCHORING EFFECT  ·  七大认知陷阱', W / 2, 260, {
    font: 'latinm', size: 22, color: '#D7C196', track: 5, a: inK,
  });
  fr.line(W / 2 - 360, 304, W / 2 + 360, 304, { color: COL.goldDark, w: 1.5, a: inK * 0.75 });

  // 4 项真实出处清单
  const refs = [
    '1978  ·  Salvador Assael & Harry Winston Fifth Avenue Archive（大溪地黑珍珠商业案）',
    '2006  ·  Englich, Mussweiler & Strack, PSPB 32(2), 188–200（德国法官掷骰量刑实验）',
    '1974  ·  Tversky & Kahneman, Science 185(4157), 1124–1131（幸运转盘锚定实验）',
    '1998  ·  Wansink, Kent & Hoch, JMR 35(1), 71–81（超市限购 12 罐汤罐头实验）',
  ];
  refs.forEach((line, idx) => {
    fr.text(line, W / 2, 376 + idx * 54, {
      font: 'mono', size: 17, color: '#CFC2AA', track: 0.6, a: inK * 0.9,
    });
  });

  // 系列一 7 格鎏金进度条（亮到第 3 / 7 集）+ 下集预告
  fr.g({ at: [W / 2, 682], a: inK }, () => {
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

  fr.text('下集预告 · 第 4 集《巴纳姆效应》—— 为什么算命和星座准得让你毛骨悚然？', W / 2, 764, {
    font: 'sansm', size: 22, color: COL.gold, track: 1.5, a: inK,
  });
};

})(window);
