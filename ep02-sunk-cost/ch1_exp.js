/* 第 1 章：1985 年两项经典实验（39.5–70.0s）
 *   s10_ski_choice (39.5–48.5s)  两张不可退滑雪票：密歇根 $100（略无聊） vs 威斯康星 $50（更好玩）
 *   s11_ski_result (48.5–55.5s)  61 名被试中 54% 选了痛苦的 $100 滑雪票
 *   s12_theater    (55.5–70.0s)  俄亥俄大学剧场季票田野实验：$15 原价 / $13 / $8 到场次数对比
 */
(function () {
'use strict';
const { W, H, clamp, lerp, seg, ss, E, rng, rgba, mix } = VK;
const CH = window.CH = window.CH || {};
const COL = CH.COL;

/** 绘制复古打孔滑雪票（带左右半圆撕票缺口 + 风景简画 + 朱红“不可退换”印） */
function skiTicket(fr, cx, cy, o) {
  const tw = 524, th = 288, hx = tw / 2, hy = th / 2;
  fr.g({ at: [cx, cy], rot: o.rot || 0, s: o.s || 1, a: o.a == null ? 1 : o.a }, () => {
    fr.rect(-hx + 10, -hy + 14, tw, th, { r: 12, fill: '#080503', a: .44 });
    const bg = o.gloomy
      ? fr.grad(-hx, -hy, hx, hy, [[0, '#D4CFC4'], [1, '#B3ACA0']])
      : fr.grad(-hx, -hy, hx, hy, [[0, '#F5E9CB'], [1, '#DFC896']]);
    fr.rect(-hx, -hy, tw, th, { r: 12, fill: bg, color: o.border || '#A89474', w: 3 });

    // 左右模拟撕票打孔半圆
    fr.circle(-hx, 0, 18, { fill: '#28180F' });
    fr.circle(hx, 0, 18, { fill: '#28180F' });
    fr.line(-hx + 24, 0, hx - 24, 0, { w: 1.5, color: rgba('#4A3D2C', .25), dash: [6, 6] });

    // 顶部目的地标头
    fr.rect(-hx + 28, -hy + 22, tw - 56, 48, { r: 6, fill: o.gloomy ? '#444C54' : '#7D541B' });
    fr.text(o.title, -hx + 46, -hy + 46, { font: 'sans', size: 22, color: '#F7EFE0', align: 'l' });
    fr.text(o.price, hx - 44, -hy + 46, { font: 'latinm', size: 32, color: o.gloomy ? '#CBD4DC' : COL.goldHi, align: 'r' });

    // 左侧雪山简画框（对比：阴云冷山 vs 暖阳雪峰）
    fr.rect(-hx + 34, -hy + 88, 162, 134, { r: 8, fill: o.gloomy ? '#66717D' : '#355A7A', color: '#2F261E', w: 1.8 });
    if (o.gloomy) {
      fr.path(`M ${-hx + 34},${-hy + 222} L ${-hx + 86},${-hy + 145} L ${-hx + 138},${-hy + 178} L ${-hx + 196},${-hy + 150} L ${-hx + 196},${-hy + 222} Z`, { fill: '#454E59' });
      fr.ellipse(-hx + 92, -hy + 122, 32, 14, { fill: '#97A2AD', a: .85 });
      fr.ellipse(-hx + 134, -hy + 132, 28, 12, { fill: '#8894A0', a: .8 });
    } else {
      fr.circle(-hx + 150, -hy + 122, 19, { fill: '#FFD87A', glow: 16, glowColor: '#FFD87A' });
      fr.path(`M ${-hx + 34},${-hy + 222} L ${-hx + 94},${-hy + 126} L ${-hx + 150},${-hy + 186} L ${-hx + 196},${-hy + 144} L ${-hx + 196},${-hy + 222} Z`, { fill: '#EAE2CE' });
      fr.path(`M ${-hx + 82},${-hy + 144} L ${-hx + 94},${-hy + 126} L ${-hx + 109},${-hy + 142} Z`, { fill: '#FFFDF7' });
    }

    // 右侧体验标签（留足右侧安全距，绝不碰撕票孔）
    fr.text(o.tag, -hx + 214, -hy + 128, { font: 'sansh', size: 25, color: o.gloomy ? '#363C42' : '#5E380B', align: 'l' });
    fr.text(o.sub, -hx + 214, -hy + 170, { font: 'sansm', size: 19, color: o.gloomy ? '#525A61' : '#735327', align: 'l' });

    // 底部日期标示
    fr.text('SAME WEEKEND · 同一周末', 0, hy - 26, { font: 'mono', size: 14, color: '#5A4D3C', track: 1.5 });

    // 右下角红色「不可退换」油墨印章
    if (o.stampA == null || o.stampA > 0) {
      fr.g({ at: [hx - 98, hy - 68], rot: -0.14, a: o.stampA == null ? 1 : o.stampA }, () => {
        fr.rect(-68, -22, 136, 44, { r: 6, fill: 'rgba(247, 231, 226, .92)', color: COL.red, w: 3 });
        fr.text('不可退换', 0, 1, { font: 'sansh', size: 22, color: COL.red });
      });
    }
  });
}

/* ---------- 镜头 10 (39.5–48.5s)：1985 两张不可退滑雪票 ---------- */
CH.s10_ski_choice = function (fr, t, t0) {
  const lt = t - t0;
  CH.auctionDesk(fr);

  fr.text('1985', 110, 88, { font: 'sansh', size: 42, color: COL.gold, align: 'l', a: ss(lt, .1, .5), shadow: .5 });
  fr.text('阿克斯 & 布鲁默 · 滑雪票实验', 238, 90, { font: 'sans', size: 26, color: '#D9CFC0', align: 'l', a: ss(lt, .25, .65), shadow: .5 });

  // 左右两张票依次落桌
  const lDrop = E.out3(seg(lt, .2, 1.0));
  const rDrop = E.out3(seg(lt, 1.2, 2.0));
  const stampA = ss(lt, 3.2, 3.7);

  if (lt > .15) {
    skiTicket(fr, 540, lerp(180, 385, lDrop), {
      rot: -0.025, a: ss(lt, .15, .55),
      gloomy: true, border: '#757E87',
      title: '密歇根滑雪场', price: '$100',
      tag: '雪质一般 · 略无聊', sub: '已多花了一倍的钱',
      stampA,
    });
  }

  if (lt > 1.15) {
    skiTicket(fr, 1380, lerp(180, 385, rDrop), {
      rot: 0.025, a: ss(lt, 1.15, 1.55),
      gloomy: false, border: COL.gold,
      title: '威斯康星滑雪场', price: '$50',
      tag: '晴雪粉雪 · 好玩得多', sub: '同样是同一个周末',
      stampA,
    });
  }

  // 停顿提问区（5.2..9.0s 让观众自己选）
  const qA = ss(lt, 4.8, 5.4);
  if (qA > 0) {
    const pulse = .6 + .4 * Math.sin(lt * 5.5);
    fr.g({ at: [W / 2, 650], a: qA }, () => {
      fr.rect(-360, -48, 720, 96, { r: 12, fill: '#1B120C', color: mix(COL.gold, '#FFF2CC', pulse), w: 2.5 });
      fr.text('同样不能退钱，只能去一场 — 你选哪张？', 0, 0, { font: 'sans', size: 28, color: '#F5EBD6' });
    });
  }
  fr.text('Arkes & Blumer, OBHDP (1985) · 图形示意', W / 2, 775, { font: 'sansr', size: 18, color: '#8A7B68', a: ss(lt, .5, 1.2) });
};

/* ---------- 镜头 11 (48.5–55.5s)：54% 选了痛苦的 $100 滑雪票 ---------- */
CH.s11_ski_result = function (fr, t, t0) {
  const lt = t - t0;
  CH.auctionDesk(fr);

  // 两张票略微上移并缩放，为下方 61 名被试投票点阵让路
  const lFocus = E.out3(seg(lt, .8, 1.8));
  skiTicket(fr, 540, 275, {
    s: .86, rot: -0.015,
    gloomy: true, border: mix('#757E87', COL.redBright, lFocus),
    title: '密歇根滑雪场', price: '$100',
    tag: '雪质一般 · 略无聊', sub: '反而多数人去这里受罪',
    stampA: 1,
  });
  skiTicket(fr, 1380, 275, {
    s: .86, rot: 0.015, a: lerp(1, .68, lFocus),
    gloomy: false, border: COL.gold,
    title: '威斯康星滑雪场', price: '$50',
    tag: '晴雪粉雪 · 好玩得多', sub: '理性上明显更快乐',
    stampA: 1,
  });

  // 左侧红框高亮与大数字 54% (33 / 61)
  if (lFocus > 0) {
    fr.glow(540, 275, 300, COL.redBright, .24 * lFocus);
  }

  // 下方 61 位被试结果柱对比（左 33 人 54% vs 右 28 人 46%）
  const pop = E.out3(seg(lt, .25, 1.9));
  const drawDots = (cx, topY, n, cols, col, prog) => {
    for (let i = 0; i < n; i++) {
      const k = ss(prog, i / n * .75, i / n * .75 + .25);
      if (k <= 0) continue;
      const r = Math.floor(i / cols), c = i % cols;
      const x = cx + (c - (cols - 1) / 2) * 26;
      const y = topY + r * 30;
      fr.circle(x, y, 8.5 * k, { fill: col, a: .92 });
    }
  };

  fr.text('选择结果（n = 61 名大学生，示意）', W / 2, 468, { font: 'sansm', size: 22, color: '#C8B9A1' });

  // 左：54%（33人）
  drawDots(540, 520, 33, 11, COL.redBright, pop);
  fr.rect(385, 650, 310, 96, { r: 12, fill: '#4A1811', color: COL.redBright, w: 3, a: ss(lt, 1.2, 1.8) });
  fr.text('54%（33 人）', 540, 682, { font: 'sansh', size: 32, color: '#FFE4DC', a: ss(lt, 1.2, 1.8) });
  fr.text('宁可忍痛去无聊的 $100 场', 540, 720, { font: 'sansm', size: 18, color: '#F0B6AB', a: ss(lt, 1.2, 1.8) });

  // 右：46%（28人）
  drawDots(1380, 520, 28, 10, COL.gold, pop);
  fr.rect(1235, 650, 290, 96, { r: 12, fill: '#261C12', color: '#8F7B58', w: 2, a: ss(lt, 1.2, 1.8) });
  fr.text('46%（28 人）', 1380, 682, { font: 'sans', size: 30, color: '#E8DAC0', a: ss(lt, 1.2, 1.8) });
  fr.text('选更好玩的 $50 场', 1380, 720, { font: 'sansm', size: 18, color: '#B5A68E', a: ss(lt, 1.2, 1.8) });
};

/* ---------- 镜头 12 (55.5–70.0s)：1985 俄亥俄大学剧场季票田野实验 ---------- */
CH.s12_theater = function (fr, t, t0) {
  const lt = t - t0;
  // 复古暗红剧院背景 + 三束自上而下的聚光灯
  fr.rect(0, 0, W, H, { fill: fr.grad(0, 0, 0, H, [[0, '#170E0D'], [.55, '#261613'], [1, '#120B0A']]) });

  fr.text('1985 · 俄亥俄大学剧场真实售票实验', 110, 88, { font: 'sans', size: 28, color: COL.gold, align: 'l', a: ss(lt, .1, .5), shadow: .5 });
  fr.text('Arkes & Blumer, OBHDP (1985) · 季票分组对比', 1810, 88, { font: 'mono', size: 17, color: '#9E8D78', align: 'r', a: ss(lt, .2, .6) });

  const tiers = [
    { cx: 430,  price: '$15', tag: '原价全款', sub: '肉痛最大', seats: 14, col: COL.redBright, bg: '#571B14', badge: '上半季到场率最高' },
    { cx: 960,  price: '$13', tag: '小幅折扣', sub: '折减 $2',  seats: 10, col: COL.gold,      bg: '#3B2B17', badge: '中等出勤' },
    { cx: 1490, price: '$8',  tag: '对折特价', sub: '半价入手', seats: 7,  col: '#88A68B',     bg: '#233025', badge: '最常缺席不去' },
  ];

  const seatFill = E.out2(seg(lt, 2.2, 7.2));
  const revealHi = ss(lt, 7.6, 8.6);

  tiers.forEach((tr, ti) => {
    const enter = E.out3(seg(lt, ti * .32, ti * .32 + .7));
    const x = tr.cx;
    // 顶部柔和舞台光束
    const cone = fr.grad(x, 120, x, 760, [[0, rgba(tr.col, .16 * enter)], [1, rgba(tr.col, 0)]]);
    fr.rect(x - 170, 120, 340, 640, { fill: cone });

    // 上方季票卡片
    fr.g({ at: [x, lerp(165, 225, enter)], a: enter }, () => {
      fr.rect(-175, -72, 350, 144, { r: 12, fill: tr.bg, color: tr.col, w: ti === 0 && revealHi > .2 ? 4 : 2.5 });
      fr.text(`${tr.price} 季票`, -140, -24, { font: 'latinm', size: 42, color: '#FFF6E8', align: 'l' });
      fr.text(tr.tag, 145, -24, { font: 'sans', size: 22, color: tr.col, align: 'r' });
      fr.text(`同一出戏 · ${tr.sub}`, 0, 34, { font: 'sansm', size: 20, color: '#D6C9B6' });
    });

    // 下方 3×5 = 15 张红绒剧院座椅剪影，依次坐入小人头
    const litSeats = Math.round(tr.seats * seatFill);
    const cols = 5, rows = 3;
    for (let i = 0; i < 15; i++) {
      const r = Math.floor(i / cols), c = i % cols;
      const sx = x + (c - 2) * 62;
      const sy = 435 + r * 86;
      const occ = i < litSeats;

      // 剧院靠背座椅
      fr.rect(sx - 21, sy - 22, 42, 38, { r: 8, fill: occ ? '#6E2620' : '#2C1B19', color: occ ? tr.col : '#4A312E', w: occ ? 2 : 1.2 });
      fr.rect(sx - 25, sy + 6, 50, 14, { r: 4, fill: occ ? '#822F28' : '#36211E' });

      // 坐着的观众剪影
      if (occ) {
        fr.circle(sx, sy - 16, 10, { fill: '#F7EBD5' });
        fr.path(`M ${sx - 14},${sy + 6} C ${sx - 12},${sy - 5} ${sx + 12},${sy - 5} ${sx + 14},${sy + 6} Z`, { fill: tr.col });
      }
    }

    // 底部结论标签（lt=7.6s 后亮出最强对比）
    const bA = ss(lt, 6.8 + ti * .3, 7.6 + ti * .3);
    if (bA > 0) {
      fr.rect(x - 145, 706, 290, 52, { r: 10, fill: ti === 0 ? '#5E1810' : '#1E1612', color: tr.col, w: ti === 0 ? 3 : 1.8, a: bA });
      fr.text(tr.badge, x, 732, { font: ti === 0 ? 'sansh' : 'sansm', size: 22, color: ti === 0 ? '#FFE2DC' : '#D6C9B6', a: bA });
    }
  });
};

})();
