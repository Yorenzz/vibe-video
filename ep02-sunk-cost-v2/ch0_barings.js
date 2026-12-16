/* 第 0 章：1995 年巴林银行「1 英镑崩盘惨案」（0.0–29.5s） + 片名卡（29.5–36.5s）
 * 共享部件 COL / darkDesk / bankBuilding / errorSlip 挂到 window.CH 上供后续章节回场与封面复用。
 */
(function () {
'use strict';
const { W, H, clamp, lerp, seg, smooth, ss, E, rng, rgba, mix } = VK;
const K = VKit;
const CH = window.CH = window.CH || {};

const COL = CH.COL = {
  stone: '#CFC3A9',
  stoneLight: '#E5DAC2',
  stoneDark: '#8F8268',
  stoneDeep: '#5C5240',
  paper: '#E4DAC2',
  paperEdge: '#C7BA9C',
  grid: '#B8AA8B',
  wood: '#332016',
  woodDark: '#1E120B',
  gold: '#EEC672',
  goldHi: '#FFF1CC',
  goldDark: '#A8792A',
  red: '#E04632',
  redBright: '#FC593F',
  redDeep: '#7A1B12',
  ink: '#221B17',
  green: '#62A86C',
};

/** 公共暖胡桃木暗场桌面 */
CH.darkDesk = function (fr, a = 1) {
  fr.g({ a }, () => {
    const bg = fr.grad(0, 0, 0, H, [[0, '#1D130E'], [.45, COL.wood], [1, '#140C08']]);
    fr.rect(0, 0, W, H, { fill: bg });
    for (let i = 0; i < 12; i++) fr.rect(0, i * 74 + 12, W, 3, { fill: COL.woodDark, a: .36 });
    const spot = fr.x.createRadialGradient(W / 2, 340, 60, W / 2, 410, 860);
    spot.addColorStop(0, 'rgba(238, 198, 114, .10)');
    spot.addColorStop(1, 'rgba(8, 5, 4, .48)');
    fr.rect(0, 0, W, H, { fill: spot });
  });
};

/** 宏伟复古巴林银行大楼（以底部中心 (cx, baseY) 为基准，宽度约 640，总高约 440） */
CH.bankBuilding = function (fr, cx, baseY, s = 1, o = {}) {
  const crack = clamp(o.crack || 0);
  const lit = o.lit == null ? 1 - crack * .82 : o.lit;
  fr.g({ at: [cx, baseY], s, a: o.a == null ? 1 : o.a }, () => {
    // 大楼底座与三层台阶
    fr.rect(-340, -14, 680, 14, { fill: COL.stoneDeep, color: '#2E281F', w: 2 });
    fr.rect(-320, -28, 640, 14, { fill: COL.stoneDark, color: '#2E281F', w: 2 });
    fr.rect(-300, -42, 600, 14, { fill: COL.stone, color: '#2E281F', w: 2 });

    // 门廊背后阴影墙面与暖金亮窗
    fr.rect(-278, -282, 556, 240, { fill: '#2B241D', color: COL.stoneDeep, w: 3 });
    // 两翼高层窗光
    [-225, -145, 145, 225].forEach(wx => {
      fr.rect(wx - 22, -236, 44, 68, { r: 4, fill: lit > .3 ? rgba(COL.gold, .65 * lit) : '#181410', color: COL.stoneDark, w: 2 });
      fr.rect(wx - 22, -138, 44, 68, { r: 4, fill: lit > .3 ? rgba(COL.gold, .5 * lit) : '#181410', color: COL.stoneDark, w: 2 });
    });
    // 中央厚重铜门
    fr.rect(-54, -172, 108, 130, { r: 4, fill: '#3E2A1E', color: COL.goldDark, w: 2.5 });
    fr.line(0, -172, 0, -42, { w: 3, color: '#22150D' });
    fr.circle(-12, -108, 4.5, { fill: COL.gold });
    fr.circle(12, -108, 4.5, { fill: COL.gold });

    // 6 根古典石柱（分列门廊两侧）
    [-248, -170, -92, 92, 170, 248].forEach(px => {
      const cg = fr.grad(px - 16, 0, px + 16, 0, [[0, COL.stoneDark], [.4, COL.stoneLight], [1, COL.stoneDeep]]);
      fr.rect(px - 16, -278, 32, 236, { fill: cg, color: '#332C22', w: 1.5 });
      fr.rect(px - 22, -282, 44, 14, { r: 2, fill: COL.stoneLight, color: '#332C22', w: 1.5 });
      fr.rect(px - 21, -54, 42, 12, { r: 2, fill: COL.stoneDark, color: '#332C22', w: 1.5 });
    });

    // 门楣横梁：BARINGS BANK · EST. 1762
    fr.rect(-296, -322, 592, 42, { fill: COL.stone, color: '#332C22', w: 2.5 });
    fr.text('BARINGS BANK  ·  EST. 1762', 0, -301, { font: 'latinm', size: 22, color: '#362D21', track: 3 });

    // 古典三角山花屋顶
    fr.path('M -322,-322 L 0,-428 L 322,-322 Z', { fill: COL.stoneDark, color: '#332C22', w: 3 });
    fr.path('M -258,-332 L 0,-406 L 258,-332 Z', { fill: '#4A4033', color: COL.stone, w: 2 });
    fr.circle(0, -360, 22, { fill: '#2B241D', color: COL.gold, w: 2.5 });
    fr.text('233', 0, -360, { font: 'latinm', size: 17, color: COL.goldHi });

    // 锯齿崩裂红缝（随 crack 进度迸裂整座大楼）
    if (crack > 0) {
      fr.glow(0, -200, 320 * crack, COL.redBright, .28 * crack);
      const cracks = [
        [[-45, -412], [-18, -345], [-52, -260], [-12, -165], [-38, -50]],
        [[115, -368], [82, -285], [128, -205], [90, -110], [118, -42]],
        [[-220, -290], [-182, -210], [-210, -120]],
      ];
      cracks.forEach(pts => {
        const sub = [];
        const lim = Math.max(2, Math.ceil(pts.length * crack));
        for (let i = 0; i < lim; i++) sub.push(pts[i]);
        fr.poly(sub, { color: '#140806', w: 7 });
        fr.poly(sub, { color: COL.redBright, w: 3 });
      });
    }

    // 挂在门廊前方的「售价：£1」刺眼牌子
    if (o.priceTag > 0) {
      const k = E.outBack(o.priceTag);
      fr.g({ at: [0, -150], rot: -0.05, s: lerp(1.6, 1.0, k), a: clamp(o.priceTag * 2) }, () => {
        fr.line(-55, -75, -55, -38, { w: 4, color: COL.gold });
        fr.line(55, -75, 55, -38, { w: 4, color: COL.gold });
        fr.rect(-138, -48, 276, 114, { r: 10, fill: '#F7E7E2', color: COL.red, w: 5 });
        fr.rect(-128, -38, 256, 94, { r: 6, color: rgba(COL.red, .45), w: 1.5 });
        fr.text('售价 · 出售', 0, -18, { font: 'sans', size: 19, color: '#7D2418' });
        fr.text('£1', 0, 22, { font: 'latinm', size: 54, color: COL.red });
      });
    }
  });
};

/** 复古交易错单纸条（支持完整展示或从中间撕成左右两半飞散） */
CH.errorSlip = function (fr, cx, cy, s = 1, o = {}) {
  const tear = clamp(o.tear || 0);
  const drawHalf = (side, dx, dy, rot, a) => {
    fr.g({ at: [cx + dx, cy + dy], rot, s, a }, () => {
      const w = 310, h = 165, hw = w / 2, hh = h / 2;
      const x = fr.x;
      x.save();
      x.beginPath();
      if (side === 'L') {
        x.moveTo(-hw, -hh); x.lineTo(4, -hh);
        x.lineTo(-8, -32); x.lineTo(10, 12); x.lineTo(-6, 54); x.lineTo(4, hh);
        x.lineTo(-hw, hh);
      } else if (side === 'R') {
        x.moveTo(4, -hh); x.lineTo(hw, -hh); x.lineTo(hw, hh); x.lineTo(4, hh);
        x.lineTo(-6, 54); x.lineTo(10, 12); x.lineTo(-8, -32);
      } else {
        x.rect(-hw, -hh, w, h);
      }
      x.closePath();
      x.clip();
      fr.rect(-hw, -hh, w, h, { r: 6, fill: '#EFE6D2', color: COL.red, w: 3 });
      fr.rect(-hw + 10, -hh + 10, w - 20, h - 20, { color: rgba(COL.red, .35), w: 1.4, dash: [5, 4] });
      fr.text('SIMEX · ERROR SLIP', 0, -52, { font: 'mono', size: 13, color: '#6E4C43', track: 1.5 });
      fr.text('错单亏损', 0, -22, { font: 'sans', size: 19, color: '#7D281D' });
      fr.text('-£20,000', 0, 26, { font: 'latinm', size: 44, color: COL.red });
      x.restore();
    });
  };
  if (tear <= 0.01) {
    drawHalf('ALL', 0, 0, o.rot || 0, o.a == null ? 1 : o.a);
  } else {
    const a = 1 - ss(tear, .45, 1.0);
    drawHalf('L', -tear * 115, tear * 25, -tear * .28, a);
    drawHalf('R', tear * 115, tear * 38, tear * .30, a);
  }
};

/* ---------- 镜头 1 (0.0–3.6s)：黄金 3 秒炸钩 —— 233 年银行 1 英镑贱卖 ---------- */
CH.s1 = function (fr, t) {
  const lt = t;
  const slamT = 0.35;
  const shake = lt >= slamT && lt < slamT + .45
    ? Math.sin((lt - slamT) * 70) * 8 * (1 - (lt - slamT) / .45)
    : 0;

  // 深沉夜空与聚集顶部光柱
  fr.rect(0, 0, W, H, { fill: fr.grad(0, 0, 0, H, [[0, '#121014'], [.65, '#1D1511'], [1, '#120B08']]) });
  const cone = fr.grad(W / 2, 0, W / 2, 760, [[0, 'rgba(238,198,114,.18)'], [1, 'rgba(238,198,114,0)']]);
  fr.path(`M ${W / 2 - 210},0 L ${W / 2 + 210},0 L ${W / 2 + 540},760 L ${W / 2 - 540},760 Z`, { fill: cone });

  fr.g({ at: [0, shake] }, () => {
    const crackK = E.out2(seg(lt, slamT, slamT + .5));
    const tagK = seg(lt, slamT, slamT + .35);
    CH.bankBuilding(fr, W / 2, 745, 1.30, { crack: crackK, priceTag: tagK });
    if (lt >= slamT && lt < slamT + .65) {
      const rk = seg(lt, slamT, slamT + .65);
      fr.circle(W / 2, 540, lerp(40, 340, E.out2(rk)), { color: COL.redBright, w: 4 * (1 - rk), a: 1 - rk });
    }
  });

  fr.text('1995 · 英国巴林银行', 110, 88, { font: 'sansh', size: 28, color: COL.gold, align: 'l', a: ss(lt, .05, .35), shadow: .5 });
};

/* ---------- 镜头 2 (3.6–7.4s)：£20,000 小错单 vs 4.4 亿银行资本 ---------- */
CH.s2 = function (fr, t, t0) {
  const lt = t - t0;
  CH.darkDesk(fr);

  fr.text('1992 年 7 月 · 新加坡交易台', 110, 88, { font: 'sans', size: 26, color: COL.gold, align: 'l', a: ss(lt, .1, .5) });

  // 左：巨大的金色银行资本柱（对比反差：小错单完全赔得起）
  fr.g({ at: [540, 440], a: ss(lt, .1, .5) }, () => {
    fr.rect(-155, -240, 310, 460, { r: 12, fill: 'rgba(40, 30, 18, .6)', color: COL.goldDark, w: 2 });
    const barG = fr.grad(0, -180, 0, 140, [[0, COL.goldHi], [.5, COL.gold], [1, '#8C5E18']]);
    fr.rect(-72, -170, 144, 310, { r: 8, fill: barG, color: COL.goldHi, w: 2 });
    fr.text('巴林银行自有资本', 0, -205, { font: 'sans', size: 22, color: COL.goldHi });
    fr.text('£4.4 亿', 0, -25, { font: 'sansh', size: 42, color: '#2B1B0A' });
    fr.text('完全赔得起这点失误', 0, 180, { font: 'sansm', size: 20, color: '#C9BA9E' });
  });

  // 右：小小一张 -£20,000 错单，随后被推向右侧的 88888 红抽屉
  const push = E.io3(seg(lt, 1.8, 3.2));
  const slipX = lerp(1200, 1490, push);
  const slipS = lerp(1.12, .72, push);
  const slipA = 1 - ss(lt, 2.9, 3.4);
  if (slipA > 0) {
    CH.errorSlip(fr, slipX, 315, slipS, { rot: -.04, a: slipA });
  }
  fr.text('仅为资本的 0.005%', 1200, 448, { font: 'sansm', size: 22, color: '#E8B8AF', a: ss(lt, .4, .9) * (1 - ss(lt, 2.3, 2.9)) });

  // 右下暗红铁皮抽屉入口 88888
  const drA = ss(lt, 1.4, 2.0);
  if (drA > 0) {
    fr.g({ at: [1490, 560], a: drA }, () => {
      fr.rect(-155, -62, 310, 124, { r: 10, fill: '#3B1410', color: COL.redBright, w: 3 });
      fr.text('秘密错误账户', 0, -24, { font: 'sansm', size: 18, color: '#F0B6AB' });
      fr.text('88888', 0, 18, { font: 'mono', size: 42, color: '#FFE4DC', track: 4 });
    });
  }
};

/* ---------- 镜头 3 (7.4–12.0s)：88888 秘密抽屉拉开 + 按下“加倍翻本” ---------- */
CH.s3 = function (fr, t, t0) {
  const lt = t - t0;
  CH.darkDesk(fr);

  const open = E.out3(seg(lt, .15, 1.4));
  // 秘密抽屉拉开
  fr.g({ at: [W / 2, 390] }, () => {
    // 抽屉外柜体
    fr.rect(-460, -250, 920, 500, { r: 14, fill: '#22120F', color: '#4A241E', w: 4 });
    // 拉出的内屉与层层红单
    const pullY = lerp(-40, 28, open);
    fr.g({ at: [0, pullY] }, () => {
      fr.rect(-400, -180, 800, 340, { r: 10, fill: '#331512', color: COL.redBright, w: 3 });
      // 堆叠红单
      for (let i = 0; i < 6; i++) {
        CH.errorSlip(fr, (i - 2.5) * 65, -20 + (i % 2) * 18, .58, { rot: (i - 2.5) * .06 });
      }
      // 前面板铭牌 88888
      fr.rect(-415, 110, 830, 86, { r: 10, fill: '#571912', color: COL.redBright, w: 3.5 });
      fr.text('ACCOUNT  88888', 0, 153, { font: 'mono', size: 40, color: '#FFE8E2', track: 6 });
    });
  });

  // 2.0s 上方亮起红钮并被按下：「加倍下注 · 赚回来！」
  const btnA = ss(lt, 1.8, 2.3);
  const press = Math.sin(clamp(seg(lt, 2.6, 3.4), 0, 1) * Math.PI);
  if (btnA > 0) {
    fr.g({ at: [W / 2, 705], s: 1 - press * .07, a: btnA }, () => {
      fr.glow(0, 0, 220, COL.redBright, .35 * btnA);
      fr.rect(-230, -48, 460, 96, { r: 14, fill: COL.red, color: '#FFD8CC', w: 3.5 });
      fr.text('加倍下注 · 把 2 万赚回来', 0, 0, { font: 'sansh', size: 30, color: '#FFF6F2' });
    });
  }
  fr.text('伦敦总部完全蒙在鼓里', W / 2, 92, { font: 'sans', size: 26, color: '#D4C5AC', a: ss(lt, .4, 1.0) });
};

/* ---------- 镜头 4 (12.0–18.4s)：两年亏损滚雪球 £2万 → £200万 → £2300万 → £2.08亿 ---------- */
CH.s4 = function (fr, t, t0) {
  const lt = t - t0;
  CH.darkDesk(fr);

  const stages = [
    { yr: '1992.07', amt: '£2 万',   h: 55,  x: 420,  at: .1 },
    { yr: '1992.12', amt: '£200 万', h: 155, x: 780,  at: 1.4 },
    { yr: '1993.12', amt: '£2300 万',h: 295, x: 1140, at: 2.8 },
    { yr: '1994.12', amt: '£2.08 亿',h: 470, x: 1500, at: 4.2 },
  ];
  const baseY = 735;

  // 水平基准线与对数示意标注
  fr.line(220, baseY, W - 220, baseY, { w: 3, color: '#6E5B48' });
  fr.text('88888 账户真实累计亏损（示意图，非等比刻度）', W / 2, 90, { font: 'sans', size: 24, color: '#D4C5AC', a: ss(lt, .1, .5) });

  stages.forEach((st, i) => {
    const k = E.out3(seg(lt, st.at, st.at + .75));
    if (k <= 0) return;
    const ch = st.h * k;
    const cg = fr.grad(st.x, baseY - ch, st.x, baseY, [[0, COL.redBright], [1, '#4A120C']]);
    fr.rect(st.x - 75, baseY - ch, 150, ch, { r: 8, fill: cg, color: '#FF9E8A', w: 2 });
    fr.text(st.yr, st.x, baseY + 34, { font: 'mono', size: 20, color: '#C8B9A1' });

    if (k > .35) {
      const la = ss(k, .35, .85);
      fr.rect(st.x - 95, baseY - ch - 62, 190, 48, { r: 8, fill: '#4A1510', color: COL.redBright, w: 2, a: la });
      fr.text(`-${st.amt}`, st.x, baseY - ch - 38, { font: 'sansh', size: 25, color: '#FFE4DC', a: la });
    }
    if (i < stages.length - 1 && lt > stages[i + 1].at - .2) {
      fr.text('加仓翻倍 ↗', (st.x + stages[i + 1].x) / 2, baseY - ch - 32, { font: 'sans', size: 18, color: COL.gold, a: ss(lt, stages[i + 1].at - .2, stages[i + 1].at + .3) });
    }
  });
};

/* ---------- 镜头 5 (18.4–25.4s)：1995 神户大地震断崖暴跌 → -£8.27 亿 → £1 清零 ---------- */
CH.s5 = function (fr, t, t0) {
  const lt = t - t0;
  const quakeT = 1.4; // t = 19.8s 地震裂屏
  const collapseT = 3.8; // t = 22.2s 切回大楼挂 £1

  const shake = lt >= quakeT && lt < quakeT + .75
    ? Math.sin((lt - quakeT) * 75) * 10 * (1 - (lt - quakeT) / .75)
    : 0;

  fr.g({ at: [shake, shake * .6] }, () => {
    if (lt < collapseT) {
      // 日经 225 交易监控屏
      fr.rect(0, 0, W, H, { fill: '#100E12' });
      fr.rect(240, 105, W - 480, 625, { r: 14, fill: '#161B22', color: lt >= quakeT ? COL.redBright : '#3F4B5C', w: 4 });
      fr.text('1995.01.17 · 日经 225 指数期货', 300, 154, { font: 'sans', size: 24, color: COL.gold, align: 'l' });

      // K线：前平稳，19.8s 垂直地震裂纹劈下，K 线断崖暴跌
      [280, 420, 560].forEach(gy => fr.line(310, gy, 1610, gy, { w: 1, color: '#2F3A48', dash: [6, 6] }));
      const dropK = E.in3(seg(lt, quakeT, quakeT + 1.2));
      const pts = [[320, 275], [560, 268], [780, 282], [960, 265]];
      if (lt >= quakeT) {
        pts.push([1080, lerp(265, 455, dropK)], [1280, lerp(270, 585, dropK)], [1560, lerp(272, 650, dropK)]);
      } else {
        pts.push([lerp(960, 1120, seg(lt, 0, quakeT)), 272]);
      }
      fr.poly(pts, { color: lt >= quakeT ? COL.redBright : '#79C482', w: 6.5 });

      if (lt >= quakeT) {
        // 垂直地震裂纹标出时间震点 1995.01.17
        const ck = E.out2(seg(lt, quakeT, quakeT + .4));
        fr.poly([[960, 185], [938, 280], [982, 375], [945, 475], [972, 655]].slice(0, Math.max(2, Math.ceil(5 * ck))), {
          color: COL.gold, w: 3.5, dash: [6, 5],
        });
        fr.rect(330, 465, 510, 134, { r: 12, fill: '#4F1610', color: COL.redBright, w: 4, a: ss(lt, quakeT + .2, quakeT + .7) });
        fr.text('神户大地震 · 账面累计巨亏', 585, 505, { font: 'sansm', size: 21, color: '#FFD8CE', a: ss(lt, quakeT + .2, quakeT + .7) });
        fr.text('-£8.27 亿（家底 2 倍）', 585, 554, { font: 'sansh', size: 38, color: '#FFF5F2', a: ss(lt, quakeT + .2, quakeT + .7) });
      }
    } else {
      // 切回崩裂的 233 年大楼与刺眼售价 £1
      const cLt = lt - collapseT;
      fr.rect(0, 0, W, H, { fill: '#120C09' });
      CH.bankBuilding(fr, W / 2, 745, 1.30, { crack: 1, priceTag: 1, lit: 0 });
      fr.text('荷兰 ING 收购价：£1', W / 2, 112, { font: 'sansh', size: 34, color: COL.redBright, a: ss(cLt, .2, .65) });
    }
  });
};

/* ---------- 镜头 6 (25.4–29.5s)：沉水 £2 万错单拉住 £8.27 亿雪球 ---------- */
CH.s6 = function (fr, t, t0) {
  const lt = t - t0;
  CH.darkDesk(fr);

  const waterK = E.out3(seg(lt, .1, 1.0));
  const waterY = lerp(805, 560, waterK);

  // 右上方巨大暗红赤字雪球 -£8.27 亿
  const sx = 1280, sy = 365;
  fr.glow(sx, sy, 260, COL.redBright, .28);
  fr.circle(sx, sy, 152, { fill: '#4A1510', color: COL.redBright, w: 4.5 });
  fr.text('88888 最终崩盘', sx, sy - 44, { font: 'sansm', size: 21, color: '#F0B6AB' });
  fr.text('-£8.27 亿', sx, sy + 14, { font: 'sansh', size: 54, color: '#FFEAE6' });

  // 满屏沉水暗水层
  const wg = fr.grad(0, waterY, 0, H, [[0, 'rgba(16, 28, 38, .66)'], [.35, 'rgba(10, 17, 24, .88)'], [1, 'rgba(8, 10, 14, .96)']]);
  fr.rect(0, waterY, W, H - waterY, { fill: wg });
  fr.line(0, waterY, W, waterY, { w: 2.5, color: '#79A8BA', a: .68 });

  // 水底沉没的 -£20,000 错单 + 拉向雪球的紧绷红绳
  CH.errorSlip(fr, 540, 682, .85, { rot: -.05, a: .78 });
  const ropeK = ss(lt, .3, .95);
  if (ropeK > 0) {
    const x0 = 670, y0 = 660;
    const x1 = lerp(x0, sx - 142, ropeK), y1 = lerp(y0, sy + 52, ropeK);
    fr.line(x0, y0, x1, y1, { w: 6, color: COL.redBright });
    fr.line(x0, y0, x1, y1, { w: 2, color: '#FFD8CC', a: .7 });
    fr.circle(x0, y0, 7, { fill: COL.redBright });
  }
  fr.text('放不下这 2 万小亏', 540, 795, { font: 'sans', size: 22, color: '#F2A396', a: ss(lt, .5, 1.0) });
};

/* ---------- 镜头 7 (29.5–36.5s)：暗场金字片名卡（无字幕） ---------- */
CH.s7_title = function (fr, t, t0) {
  const lt = t - t0;
  fr.rect(0, 0, W, H, { fill: '#080708' });
  fr.look.bloom = .38;
  K.titleGilt(fr, lt - .35, {
    la: 'SUNK COST FALLACY · COGNITIVE TRAPS 02',
    zh: '沉没成本陷阱',
    tag: '七大认知陷阱 · 第 2 集',
    cy: 405,
    size: 164,
    track: 20,
    tagDy: 350,
    motif(fr, mlt, a) {
      const ma = ss(mlt, .7, 1.45) * a;
      if (ma <= 0) return;
      fr.g({ at: [W / 2, 608], a: ma }, () => {
        // 极简金色巴林柱廊剪影 + 88888 红章
        fr.path('M -125,-8 L 0,-42 L 125,-8 Z', { color: '#DDBD74', w: 2.5 });
        fr.line(-118, 30, 118, 30, { w: 3, color: '#DDBD74' });
        [-82, -32, 32, 82].forEach(px => fr.line(px, -8, px, 30, { w: 4, color: '#DDBD74' }));
        fr.rect(86, -24, 92, 38, { r: 6, fill: '#3B1410', color: COL.redBright, w: 2 });
        fr.text('88888', 132, -5, { font: 'mono', size: 17, color: '#FFE4DC', track: 2 });
      });
    },
  });
};

})();
