/* 第 0 章 V2：高能快节奏黄金 3 秒倒叙版（0.0–28.0s）
 * 1971 耶鲁大学「一美元拍卖」7 镜紧节奏重构：
 *   s1 (0.0–3.2s)   黄金 3 秒倒叙炸钩：0.35s 一锤砸出 $3.40 买走 $1
 *   s2 (3.2–6.0s)   倒带追问：硬币塔疾速坍缩，聚焦 $1 下方的“规则陷阱”封条
 *   s3 (6.0–9.8s)   纯动作演规则（无白底卡片）：第一名拿走 $1 vs 第二名钱照付、得 $0
 *   s4 (9.8–14.8s)  5 秒高速乒乓竞价：20¢ → 50¢ → 80¢ → 90¢ → 95¢，A 面临白亏 90¢
 *   s5 (14.8–19.6s) 暗场聚光实物生死二选一：放弃亏 -90¢ vs 喊 $1.05 只亏 -5¢
 *   s6 (19.6–24.2s) 失控雪崩撞破 $1 价值线，22.7s 砸槌闭环 $3.40 + 1.5s 纯画面震撼
 *   s7 (24.2–28.0s) 满屏暗水涌起 + 红绳硬扯手臂点破「不甘心」
 */
(function () {
'use strict';
const { W, H, clamp, lerp, seg, smooth, ss, E, hash, rng, rgba, mix } = VK;
const K = VKit;
const CH = window.CH = window.CH || {};

const COL = CH.COL = {
  bill: '#C5D6BE',
  billEdge: '#4B6B4E',
  billDark: '#334D36',
  billInk: '#243B27',
  paper: '#E4DAC2',
  paperEdge: '#C7BA9C',
  grid: '#B8AA8B',
  wood: '#3B2417',
  woodMid: '#593723',
  woodDark: '#23140C',
  gold: '#EEC672',
  goldHi: '#FFF1CC',
  goldDark: '#A8792A',
  red: '#E04632',
  redBright: '#FC593F',
  redDeep: '#8F2114',
  ink: '#221B17',
  suitA: '#2E3A47',
  suitB: '#442C2B',
};

/** 绘制复古 $1 美元纸币 */
CH.dollarBill = function (fr, cx, cy, s = 1, o = {}) {
  const rot = o.rot || 0, a = o.a == null ? 1 : o.a;
  fr.g({ at: [cx, cy], rot, s, a }, () => {
    const bw = 320, bh = 142, hw = bw / 2, hh = bh / 2;
    fr.rect(-hw + 8, -hh + 11, bw, bh, { r: 6, fill: '#080504', a: .36 });
    const bg = fr.grad(-hw, -hh, hw, hh, [[0, '#D4E1CC'], [.55, COL.bill], [1, '#B3C6AA']]);
    fr.rect(-hw, -hh, bw, bh, { r: 5, fill: bg, color: '#6E8C70', w: 2 });
    fr.rect(-hw + 12, -hh + 10, bw - 24, bh - 20, { r: 3, color: COL.billEdge, w: 3 });
    fr.rect(-hw + 18, -hh + 16, bw - 36, bh - 32, { r: 2, color: COL.billDark, w: 1, dash: [4, 3], a: .75 });
    fr.text('THE UNITED STATES', 0, -hh + 21, { font: 'mono', size: 9.5, color: COL.billInk, track: 1.4 });
    fr.text('ONE DOLLAR', 0, hh - 20, { font: 'latinm', size: 12.5, color: COL.billInk, track: 2.8 });
    fr.circle(-90, 2, 15, { fill: rgba(COL.billEdge, .22), color: COL.billEdge, w: 1.8 });
    fr.text('$1', -90, 3, { font: 'latinm', size: 15, color: COL.billInk });
    fr.circle(90, 2, 16, { fill: rgba('#58875E', .32), color: COL.billDark, w: 1.8, dash: [3, 2] });
    fr.text('1', 90, 3, { font: 'latinm', size: 17, color: COL.billDark });
    fr.ellipse(0, 1, 34, 36, { fill: '#DFE9D8', color: COL.billDark, w: 2.4 });
    fr.ellipse(0, 1, 28, 30, { color: COL.billEdge, w: 1.1 });
    fr.circle(0, -8, 10.5, { fill: COL.billInk, a: .86 });
    fr.path('M -16,22 C -14,8 -8,4 0,4 C 8,4 14,8 16,22 Z', { fill: COL.billInk, a: .86 });
    fr.ellipse(0, -9, 11, 4, { fill: '#D4E1CC', a: .18 });
    [[-hw + 27, -hh + 25], [hw - 27, -hh + 25], [-hw + 27, hh - 25], [hw - 27, hh - 25]].forEach(([qx, qy]) => {
      fr.ellipse(qx, qy, 13, 10, { fill: '#E2ECDC', color: COL.billEdge, w: 1.5 });
      fr.text('1', qx, qy + .5, { font: 'latinm', size: 14, color: COL.billInk });
    });
    if (o.glow > 0) {
      fr.rect(-hw - 4, -hh - 4, bw + 8, bh + 8, { r: 7, color: COL.gold, w: 2.5, a: o.glow, glow: 14, glowColor: COL.gold });
    }
  });
};

/** 绘制硬币叠柱（1 枚 = 10 美分） */
CH.coinStack = function (fr, cx, baseY, count, o = {}) {
  if (count <= 0.01) return;
  const rx = o.rx || 44, ry = o.ry || 13, step = o.step || 10.5;
  const full = Math.floor(count + 1e-4);
  const rem = count - full;
  const overAt = o.overAt == null ? 999 : o.overAt;
  const subAt = o.subAt == null ? -1 : o.subAt;
  const r = rng(o.seed || 1971);

  fr.ellipse(cx + 4, baseY + 5, rx * 1.1, ry * 1.15, { fill: '#070403', a: .42 });

  const total = rem > .1 ? full + 1 : full;
  for (let i = 0; i < total; i++) {
    const isHalf = i === full;
    const h = isHalf ? step * .58 : step;
    const jitter = (r() - .5) * (o.jitter == null ? 4.0 : o.jitter);
    const x = cx + jitter;
    const y = baseY - i * step - (isHalf ? h * .15 : 0);

    const isSub = i < subAt;
    const isOver = i >= overAt;

    let topC, sideL, sideR, rimC;
    if (isSub) {
      topC = '#7D2E24'; sideL = '#4B1913'; sideR = '#68241C'; rimC = '#BA4B3D';
    } else if (isOver) {
      topC = '#FF7E66'; sideL = '#9B2718'; sideR = '#D63D28'; rimC = '#FFC7BA';
    } else {
      topC = '#FCE097'; sideL = '#8B5F1D'; sideR = '#C79238'; rimC = '#FFF4CE';
    }

    const sg = fr.grad(x - rx, y, x + rx, y, [[0, sideL], [.35, sideR], [.7, sideL], [1, sideR]]);
    fr.path(
      `M ${x - rx},${y} L ${x - rx},${y - h} A ${rx} ${ry} 0 0 1 ${x + rx},${y - h} L ${x + rx},${y} A ${rx} ${ry} 0 0 1 ${x - rx},${y} Z`,
      { fill: sg, color: rgba('#1B0F08', .55), w: 1 }
    );
    for (let k = -3; k <= 3; k++) {
      const tx = x + k * (rx * .23);
      fr.line(tx, y - h + ry * .55, tx, y + ry * .45, { w: 1, color: rgba('#140B06', .25) });
    }
    fr.ellipse(x, y - h, rx, ry, { fill: topC, color: rimC, w: 1.3 });
    fr.ellipse(x, y - h, rx * .74, ry * .68, { color: rgba(sideL, .42), w: 1 });
  }
};

/** 竞拍者手臂 + 圆形拍卖号牌 */
CH.bidderArm = function (fr, side, lift, paddleLabel, bidStr, o = {}) {
  const isLeft = side === 'L';
  const dir = isLeft ? 1 : -1;
  const anchorX = isLeft ? -110 : W + 110;
  const anchorY = o.anchorY || 690;
  const armAngle = isLeft ? lerp(0.18, -0.44, lift) : lerp(-0.18, 0.44, lift);
  const suitCol = o.suit || (isLeft ? COL.suitA : COL.suitB);
  const badgeCol = o.badge || (isLeft ? COL.gold : COL.redBright);
  const active = o.active !== false;

  fr.g({ at: [anchorX, anchorY], rot: armAngle, a: o.a == null ? 1 : o.a }, () => {
    fr.rect(isLeft ? 0 : -460, -24, 460, 74, { r: 28, fill: '#060403', a: .3 });
    fr.rect(isLeft ? -20 : -410, -34, 430, 68, { r: 16, fill: suitCol, color: '#161210', w: 2 });
    fr.rect(isLeft ? 392 : -424, -27, 32, 54, { r: 5, fill: '#EDE4D2', color: '#B3A690', w: 1.5 });
    const handX = isLeft ? 432 : -432;
    fr.ellipse(handX, 0, 32, 24, { fill: '#E3B898', color: '#A37759', w: 2 });

    const pRot = isLeft ? lerp(-0.12, 0.25, lift) : lerp(0.12, -0.25, lift);
    fr.g({ at: [handX + dir * 8, -8], rot: pRot }, () => {
      fr.rect(-6, -150, 12, 165, { r: 5, fill: '#6E4528', color: '#331D0F', w: 1.5 });
      fr.ellipse(0, 4, 24, 15, { fill: '#DDA986', color: '#A37759', w: 1.5 });
      const py = -195;
      fr.circle(5, py + 7, 56, { fill: '#090604', a: .36 });
      fr.circle(0, py, 56, { fill: COL.paper, color: badgeCol, w: active ? 5 : 2.5, glow: active ? 16 : 0, glowColor: badgeCol });
      fr.circle(0, py, 46, { color: rgba(badgeCol, .4), w: 1.4 });
      fr.text(paddleLabel, 0, py - 15, { font: 'mono', size: 17, color: '#6E614E' });
      fr.text(bidStr, 0, py + 14, { font: 'latinm', size: 32, color: active ? (isLeft ? '#755013' : '#9B2718') : '#5D5244' });
    });
  });
};

CH.gavelBlock = function (fr, cx, cy, s = 1) {
  fr.g({ at: [cx, cy], s }, () => {
    fr.ellipse(4, 16, 86, 22, { fill: '#070403', a: .48 });
    const bg = fr.grad(-76, 0, 76, 0, [[0, '#2B190F'], [.45, '#593622'], [1, '#2B190F']]);
    fr.path('M -76,8 L -76,-8 A 76 18 0 0 1 76,-8 L 76,8 A 76 18 0 0 1 -76,8 Z', { fill: bg, color: '#1B0E07', w: 2 });
    fr.ellipse(0, -8, 76, 18, { fill: '#68412A', color: '#9E734A', w: 1.8 });
    fr.ellipse(0, -8, 56, 12, { color: rgba(COL.gold, .38), w: 1.2 });
  });
};

CH.gavel = function (fr, cx, cy, angle = 0, s = 1) {
  fr.g({ at: [cx, cy], rot: angle, s }, () => {
    const hg = fr.grad(0, -10, 0, 10, [[0, '#784D31'], [.5, '#4A2C1B'], [1, '#2B180E']]);
    fr.path('M 0,-7 L 195,-11 C 212,-11 215,11 195,11 L 0,7 Z', { fill: hg, color: '#1E1008', w: 1.8 });
    fr.rect(176, -10, 10, 20, { r: 3, fill: COL.gold, color: '#7D571D', w: 1 });
    const tg = fr.grad(-38, -46, 38, 46, [[0, '#73482E'], [.5, '#4A2B19'], [1, '#26140B']]);
    fr.rect(-34, -46, 68, 92, { r: 10, fill: tg, color: '#1A0D06', w: 2.2 });
    fr.rect(-36, -34, 72, 9, { r: 3, fill: COL.gold, color: '#7D571D', w: 1.2 });
    fr.rect(-36, 25, 72, 9, { r: 3, fill: COL.gold, color: '#7D571D', w: 1.2 });
  });
};

CH.auctionDesk = function (fr, a = 1) {
  fr.g({ a }, () => {
    const bg = fr.grad(0, 0, 0, H, [[0, '#241710'], [.42, COL.wood], [1, '#1A0F0A']]);
    fr.rect(0, 0, W, H, { fill: bg });
    for (let i = 0; i < 12; i++) fr.rect(0, i * 74 + 12, W, 3, { fill: COL.woodDark, a: .36 });
    const spot = fr.x.createRadialGradient(W / 2, 340, 60, W / 2, 410, 860);
    spot.addColorStop(0, 'rgba(238, 198, 114, .11)');
    spot.addColorStop(1, 'rgba(10, 6, 4, .42)');
    fr.rect(0, 0, W, H, { fill: spot });
  });
};

/* ---------- 镜头 1 (0.0–3.2s)：黄金 3 秒倒叙炸钩！0.35s 一锤砸出 $3.40 ---------- */
CH.s1 = function (fr, t) {
  const lt = t;
  const slamT = 0.35;
  const slamK = E.out3(seg(lt, slamT, slamT + .22));
  const shake = lt >= slamT && lt < slamT + .45
    ? Math.sin((lt - slamT) * 68) * 7 * (1 - (lt - slamT) / .45)
    : 0;

  CH.auctionDesk(fr);

  fr.g({ at: [0, shake] }, () => {
    const baseY = 768, step = 14.8, rx = 50, ry = 13.5;
    const oneDollarY = baseY - 10 * step; // 620
    const pulse = .55 + .45 * Math.sin(lt * 10);
    const lineCol = mix(COL.gold, COL.redBright, pulse);

    // $1.00 价值基准线
    fr.line(290, oneDollarY, W - 290, oneDollarY, { w: 3, color: lineCol, dash: [12, 8], a: .9 });
    fr.rect(W / 2 - 125, oneDollarY - 22, 250, 44, { r: 8, fill: '#1C110C', color: lineCol, w: 2 });
    fr.text('$1.00 纸币真实价值', W / 2, oneDollarY, { font: 'sansm', size: 20, color: '#FFD5CB' });

    // 开场即见已失控的双侧高塔：$3.40 vs $3.10
    CH.coinStack(fr, 560, baseY, 34, { rx, ry, step, overAt: 10, seed: 501 });
    CH.coinStack(fr, 1360, baseY, 31, { rx, ry, step, overAt: 10, seed: 502 });

    const tagAy = baseY - 34 * step - 52;
    const tagBy = baseY - 31 * step - 52;
    fr.rect(470, tagAy - 24, 180, 48, { r: 8, fill: '#5A1B12', color: COL.redBright, w: 2 });
    fr.text('$3.40', 560, tagAy, { font: 'latinm', size: 30, color: '#FFF4E8' });
    fr.rect(1270, tagBy - 24, 180, 48, { r: 8, fill: '#5A1B12', color: COL.redBright, w: 2 });
    fr.text('$3.10', 1360, tagBy, { font: 'latinm', size: 30, color: '#FFF4E8' });

    // 中央小小 $1 纸币
    CH.dollarBill(fr, W / 2, 185, .84, { glow: .25 });
    fr.text('标的：始终只有 1 美元', W / 2, 266, { font: 'sansm', size: 20, color: '#C8B9A1', track: 1.5 });

    // 左右举牌定格
    CH.bidderArm(fr, 'L', .9, 'BIDDER A', '$3.40', { anchorY: 660, active: true });
    CH.bidderArm(fr, 'R', .3, 'BIDDER B', '$3.10', { anchorY: 660, active: false });

    // 0.35s 落槌砸下
    CH.gavelBlock(fr, W / 2, 496, .88);
    const gavelDrop = seg(lt, 0.08, slamT);
    const gAngle = lt < 0.08 ? -0.58 : lerp(-0.58, 0.04, E.in3(gavelDrop));
    const gy = lt < 0.08 ? 398 : lerp(398, 448, E.in3(gavelDrop));
    CH.gavel(fr, W / 2 + 12, gy, gAngle, .9);

    if (lt >= slamT) {
      const ringK = seg(lt, slamT, slamT + .55);
      if (ringK < 1) {
        fr.circle(W / 2, 484, lerp(30, 280, E.out2(ringK)), { color: COL.gold, w: 4.5 * (1 - ringK), a: 1 - ringK });
      }
      const stScale = lerp(1.6, 1.0, E.outBack(slamK));
      fr.g({ at: [W / 2, 336], rot: -0.07, s: stScale, a: clamp(slamK * 2.5) }, () => {
        fr.rect(-120, -34, 240, 68, { r: 8, fill: '#F4E5DF', color: COL.red, w: 4.5 });
        fr.rect(-112, -26, 224, 52, { r: 4, color: rgba(COL.red, .45), w: 1.5 });
        fr.text('成交 $3.40', 0, 1, { font: 'sansh', size: 33, color: COL.red });
      });
    }
  });

  fr.text('1971 · 耶鲁大学课堂', 110, 88, { font: 'sansh', size: 28, color: COL.gold, align: 'l', a: ss(lt, .05, .35), shadow: .5 });
};

/* ---------- 镜头 2 (3.2–6.0s)：倒带坍缩 + 亮出“毒规则”封条 ---------- */
CH.s2 = function (fr, t, t0) {
  const lt = t - t0;
  CH.auctionDesk(fr);

  // 高塔在 0..1.1s 内倒带坍缩回桌面
  const rewind = E.in3(seg(lt, 0, 1.15));
  const cA = lerp(34, 0, rewind), cB = lerp(31, 0, rewind);
  if (cA > .2) CH.coinStack(fr, 560, 768, cA, { rx: 50, ry: 13.5, step: 14.8, overAt: 10, seed: 501 });
  if (cB > .2) CH.coinStack(fr, 1360, 768, cB, { rx: 50, ry: 13.5, step: 14.8, overAt: 10, seed: 502 });

  // 倒带符号提示
  if (lt < 1.35) {
    const rA = 1 - ss(lt, 1.0, 1.35);
    fr.text('◀◀  倒回开拍前', W / 2, 145, { font: 'mono', size: 22, color: COL.gold, a: rA, track: 2 });
  }

  // 中央 $1 纸币放大并亮起聚光灯
  const focusK = E.out3(seg(lt, .4, 1.4));
  const billY = lerp(220, 340, focusK);
  const billS = lerp(.88, 1.42, focusK);
  fr.glow(W / 2, billY, 340 * focusK, COL.gold, .22 * focusK);
  CH.dollarBill(fr, W / 2, billY, billS, { glow: .3 * focusK });

  // 1.1s 砸出暗红“毒规则”封条
  const sealK = E.outBack(seg(lt, 1.05, 1.65));
  if (sealK > 0) {
    const pulse = .65 + .35 * Math.sin(lt * 8);
    fr.g({ at: [W / 2, 565], s: lerp(1.3, 1.0, sealK), a: ss(lt, 1.05, 1.35) }, () => {
      fr.glow(0, 0, 180, COL.redBright, .28 * pulse);
      fr.rect(-230, -48, 460, 96, { r: 12, fill: '#4A1610', color: COL.redBright, w: 3.5 });
      fr.text('⚠ 规则陷阱：第二名也要付钱', 0, 0, { font: 'sansh', size: 28, color: '#FFE5DE' });
    });
  }
};

/* ---------- 镜头 3 (6.0–9.8s)：3.8 秒纯动作演规则（无白底卡片） ---------- */
CH.s3 = function (fr, t, t0) {
  const lt = t - t0;
  CH.auctionDesk(fr);

  // 中央竖向暗金分界线
  fr.line(W / 2, 110, W / 2, 770, { w: 2, color: rgba(COL.gold, .35), dash: [8, 8] });

  // 左半屏：第一名（lt: 0.1..1.4s 硬币推向中心，绿钞飞入，亮绿金标「拿走 $1」）
  const lK = E.out3(seg(lt, .15, 1.25));
  fr.g({ at: [480, 420] }, () => {
    fr.glow(0, -40, 260, COL.gold, .16);
    fr.rect(-340, -290, 680, 580, { r: 16, fill: 'rgba(28, 38, 28, .48)', color: '#6E9C72', w: 2.5 });
    fr.rect(-110, -255, 220, 50, { r: 10, fill: '#3E5E42' });
    fr.text('第一名（出价最高）', 0, -230, { font: 'sans', size: 22, color: '#F3F7EE' });

    // 硬币付出 → 交换得到飞来的 $1
    CH.coinStack(fr, -150, 95, 6, { rx: 40, ry: 11, step: 11, seed: 301 });
    fr.text('付出出价', -150, 145, { font: 'sansm', size: 20, color: '#C9BFA9' });

    // 箭头与飞入的 $1 纸币
    fr.line(-65, 20, 15, 20, { w: 4, color: COL.gold });
    fr.poly([[2, 10], [20, 20], [2, 30]], { color: COL.gold, w: 4 });
    const billX = lerp(220, 155, lK);
    CH.dollarBill(fr, billX, 15, .62, { a: clamp(lK * 1.4), glow: .35 });

    fr.rect(-155, 195, 310, 58, { r: 10, fill: '#2D4A31', color: '#8CC990', w: 2, a: ss(lt, .7, 1.2) });
    fr.text('✓ 拿走 $1 纸币', 0, 224, { font: 'sansh', size: 28, color: '#D7F5D9', a: ss(lt, .7, 1.2) });
  });

  // 右半屏：第二名（lt: 1.3..2.5s 同样交出硬币，却遭遇暗红闸口与大叉「钱照付 · 得 $0」）
  const rShow = ss(lt, 1.15, 1.55);
  const rFail = E.outBack(seg(lt, 1.55, 2.25));
  if (rShow > 0) {
    fr.g({ at: [1440, 420], a: rShow }, () => {
      fr.glow(0, -40, 260, COL.redBright, .18);
      fr.rect(-340, -290, 680, 580, { r: 16, fill: 'rgba(46, 20, 17, .55)', color: COL.redBright, w: 3 });
      fr.rect(-110, -255, 220, 50, { r: 10, fill: COL.red });
      fr.text('第二名（只差一点）', 0, -230, { font: 'sans', size: 22, color: '#FFF4F2' });

      // 硬币照样被收走
      const slide = E.out2(seg(lt, 1.35, 2.1));
      CH.coinStack(fr, lerp(-165, -135, slide), 95, 5.5, { rx: 40, ry: 11, step: 11, overAt: 0, seed: 302 });
      fr.text('钱照样扣走', -145, 145, { font: 'sansm', size: 20, color: '#F0B6AB' });

      fr.line(-60, 20, 20, 20, { w: 4, color: COL.redBright });
      fr.poly([[7, 10], [25, 20], [7, 30]], { color: COL.redBright, w: 4 });

      // 右手边：空空如也的虚线框 + 鲜红大叉 + $0
      fr.rect(55, -35, 200, 96, { r: 8, color: rgba(COL.redBright, .55), w: 2.5, dash: [7, 5] });
      fr.text('$0', 155, 13, { font: 'latinm', size: 46, color: COL.redBright });
      if (rFail > 0) {
        fr.line(105, -26, 205, 52, { w: 5, color: COL.redBright, a: clamp(rFail) });
        fr.line(205, -26, 105, 52, { w: 5, color: COL.redBright, a: clamp(rFail) });
      }

      fr.rect(-175, 195, 350, 58, { r: 10, fill: '#5E1810', color: COL.redBright, w: 2.5, a: ss(lt, 1.65, 2.1) });
      fr.text('✕ 钱照付 · 一无所有', 0, 224, { font: 'sansh', size: 28, color: '#FFDCD6', a: ss(lt, 1.65, 2.1) });
    });
  }
};

/* ---------- 镜头 4 (9.8–14.8s)：5 秒高速乒乓竞价（20¢→50¢→80¢→90¢→95¢） ---------- */
CH.s4 = function (fr, t, t0) {
  const lt = t - t0;
  CH.auctionDesk(fr);

  // 五连速切：0s=20¢(A), 0.85s=50¢(B), 1.7s=80¢(A), 2.5s=90¢(A/B推高), 3.4s=95¢(B)
  const kB1 = ss(lt, .75, 1.05);
  const kA2 = ss(lt, 1.6, 1.95);
  const kA3 = ss(lt, 2.4, 2.75);
  const kB2 = ss(lt, 3.3, 3.65);

  const curBid = lt >= 3.35 ? '95¢' : lt >= 2.45 ? '90¢' : lt >= 1.65 ? '80¢' : lt >= 0.8 ? '50¢' : '20¢';
  const bLead = (lt >= 3.35) || (lt >= 0.8 && lt < 1.65);
  const leadCol = bLead ? COL.redBright : COL.gold;
  const billShift = bLead ? 96 : -96;

  fr.glow(W / 2 + billShift, 196, 200, COL.gold, .2);
  CH.dollarBill(fr, W / 2 + billShift, 196, .95, { rot: bLead ? .04 : -.04, glow: .28 });

  fr.rect(W / 2 - 155, 310, 310, 86, { r: 12, fill: '#1B110B', color: leadCol, w: 2.5 });
  fr.text('当前最高出价', W / 2, 336, { font: 'sansm', size: 18, color: '#C8B9A1' });
  fr.text(`${curBid} · ${bLead ? 'B 领先' : 'A 领先'}`, W / 2, 369, { font: 'latinm', size: 32, color: leadCol });

  // 左右硬币快速拔高
  const coinsA = lerp(2, 8, kA2) + lerp(0, 1, kA3); // 到 9 枚 (90¢)
  const coinsB = lerp(0, 5, kB1) + lerp(0, 4.5, kB2); // 到 9.5 枚 (95¢)
  const aWarn = kB2;

  CH.coinStack(fr, 540, 742, coinsA, { rx: 50, ry: 14, step: 14, overAt: aWarn > .4 ? 0 : 999, seed: 101 });
  fr.rect(412, 760, 256, 46, { r: 8, fill: aWarn > .4 ? '#5E1810' : '#261810', color: aWarn > .4 ? COL.redBright : COL.gold, w: 2 });
  fr.text(aWarn > .4 ? 'A 面临白亏 90¢！' : `A 出价 ${lt >= 2.45 ? '90¢' : lt >= 1.65 ? '80¢' : '20¢'}`, 540, 783, {
    font: 'sansh', size: 19, color: aWarn > .4 ? '#FFE2DC' : COL.goldHi,
  });

  CH.coinStack(fr, 1380, 742, coinsB, { rx: 50, ry: 14, step: 14, seed: 202 });
  if (coinsB > .1) {
    fr.rect(1280, 760, 200, 46, { r: 8, fill: '#261810', color: COL.redBright, w: 2 });
    fr.text(`B 出价 ${lt >= 3.35 ? '95¢' : '50¢'}`, 1380, 783, { font: 'sans', size: 19, color: '#FFD6CC' });
  }

  const liftA = bLead ? .28 : .86;
  const liftB = bLead ? .88 : .26;
  CH.bidderArm(fr, 'L', liftA, 'BIDDER A', lt >= 2.45 ? '90¢' : lt >= 1.65 ? '80¢' : '20¢', { active: !bLead });
  CH.bidderArm(fr, 'R', liftB, 'BIDDER B', lt >= 3.35 ? '95¢' : (lt >= 0.8 ? '50¢' : '—'), { active: bLead });
};

/* ---------- 镜头 5 (14.8–19.6s)：暗场聚光实物生死二选一（无白底表格） ---------- */
CH.s5 = function (fr, t, t0) {
  const lt = t - t0;
  CH.auctionDesk(fr);

  // 中央细金竖分割线
  fr.line(W / 2, 115, W / 2, 780, { w: 2, color: rgba(COL.gold, .38) });
  fr.text('A 的生死抉择（对手已喊 95¢）', W / 2, 92, { font: 'sans', size: 28, color: '#E8DCC4', track: 2 });

  // 左半屏：直接放弃 → 9 枚红硬币被鲜红大叉劈开，净亏 -90¢
  const lA = ss(lt, .08, .55);
  const crossK = E.out3(seg(lt, .7, 1.35));
  fr.g({ at: [520, 455], a: lA }, () => {
    fr.glow(0, -10, 260, COL.redBright, .18);
    fr.rect(-320, -290, 640, 580, { r: 16, fill: 'rgba(42, 16, 13, .62)', color: COL.redBright, w: 2.5 });
    fr.rect(-115, -255, 230, 46, { r: 8, fill: COL.red });
    fr.text('选择一 · 直接放弃', 0, -232, { font: 'sans', size: 22, color: '#FFF6F2' });

    CH.coinStack(fr, 0, 56, 9, { rx: 52, ry: 14, step: 15, overAt: 0, seed: 41 });
    if (crossK > 0) {
      fr.line(-78, -110, -78 + 156 * crossK, -110 + 175 * crossK, { w: 9, color: COL.redBright });
      fr.line(78, -110, 78 - 156 * crossK, -110 + 175 * crossK, { w: 9, color: COL.redBright });
    }
    fr.text('已喊出的钱白白打水漂', 0, 128, { font: 'sansm', size: 22, color: '#E8B8AF' });
    fr.text('直接净亏  -90¢', 0, 198, { font: 'sansh', size: 50, color: COL.redBright });
  });

  // 右半屏（lt=1.85s 强对比亮起）：加注喊 $1.05 拿走 $1 → 貌似只亏 -5¢
  const rA = ss(lt, 1.8, 2.35);
  const rPop = E.outBack(seg(lt, 1.8, 2.45));
  if (rA > 0) {
    fr.g({ at: [1400, 455], s: lerp(.94, 1.0, rPop), a: rA }, () => {
      fr.glow(0, -20, 300, COL.gold, .22);
      fr.rect(-320, -290, 640, 580, { r: 16, fill: 'rgba(42, 31, 16, .68)', color: COL.gold, w: 3.5 });
      fr.rect(-125, -255, 250, 46, { r: 8, fill: '#A8792A' });
      fr.text('选择二 · 喊价 $1.05', 0, -232, { font: 'sans', size: 22, color: '#FFF8E8' });

      // 实物对比：$1 纸币压在右边，左边半枚硬币闪金代表 -5¢ 差价
      CH.dollarBill(fr, -70, -34, .76, { glow: .35 });
      fr.text('−', 80, -34, { font: 'sans', size: 36, color: '#D4C5AC' });
      CH.coinStack(fr, 165, 16, 10.5, { rx: 38, ry: 11, step: 11, overAt: 10, seed: 42 });
      fr.text('貌似赢回 1 美元，仅倒贴', 0, 128, { font: 'sansm', size: 22, color: '#E6D6B8' });
      fr.text('只亏  -5¢ ！', 0, 198, { font: 'sansh', size: 52, color: COL.goldHi, glow: 14, glowColor: COL.gold });
    });

    // 中央诱惑金箭头指向右侧
    fr.g({ at: [W / 2, 455], a: rA }, () => {
      fr.circle(0, 0, 32, { fill: '#2B1F10', color: COL.gold, w: 2.5 });
      fr.line(-14, 0, 12, 0, { w: 4, color: COL.goldHi });
      fr.poly([[2, -10], [16, 0], [2, 10]], { color: COL.goldHi, w: 4 });
    });
  }
};

/* ---------- 镜头 6 (19.6–24.2s)：失控狂飙闭环回到 $3.40（22.7s 砸槌 + 1.5s 纯画面） ---------- */
CH.s6 = function (fr, t, t0) {
  const lt = t - t0;
  const slamT = 3.1; // t = 22.7s 砸槌
  const slamK = E.out3(seg(lt, slamT, slamT + .22));
  const shake = lt >= slamT && lt < slamT + .45
    ? Math.sin((lt - slamT) * 68) * 7 * (1 - (lt - slamT) / .45)
    : 0;

  CH.auctionDesk(fr);

  fr.g({ at: [0, shake] }, () => {
    const esc = E.io3(seg(lt, 0, slamT - .1));
    const coinsA = lerp(10.5, 34, esc);
    const coinsB = lerp(9.5, 31, esc);

    const baseY = 768, step = 14.8, rx = 50, ry = 13.5;
    const oneDollarY = baseY - 10 * step;
    const pulse = .55 + .45 * Math.sin(lt * 11);
    const lineCol = mix(COL.gold, COL.redBright, pulse);

    fr.line(290, oneDollarY, W - 290, oneDollarY, { w: 3, color: lineCol, dash: [12, 8], a: .9 });
    fr.rect(W / 2 - 125, oneDollarY - 22, 250, 44, { r: 8, fill: '#1C110C', color: lineCol, w: 2 });
    fr.text('$1.00 纸币真实价值', W / 2, oneDollarY, { font: 'sansm', size: 20, color: '#FFD5CB' });

    CH.coinStack(fr, 560, baseY, coinsA, { rx, ry, step, overAt: 10, seed: 501 });
    CH.coinStack(fr, 1360, baseY, coinsB, { rx, ry, step, overAt: 10, seed: 502 });

    const bidA = lerp(1.05, 3.40, esc).toFixed(2);
    const bidB = lerp(0.95, 3.10, esc).toFixed(2);
    const tagAy = Math.max(120, baseY - coinsA * step - 52);
    const tagBy = Math.max(120, baseY - coinsB * step - 52);
    fr.rect(470, tagAy - 24, 180, 48, { r: 8, fill: '#5A1B12', color: COL.redBright, w: 2 });
    fr.text(`$${bidA}`, 560, tagAy, { font: 'latinm', size: 30, color: '#FFF4E8' });
    fr.rect(1270, tagBy - 24, 180, 48, { r: 8, fill: '#5A1B12', color: COL.redBright, w: 2 });
    fr.text(`$${bidB}`, 1360, tagBy, { font: 'latinm', size: 30, color: '#FFF4E8' });

    CH.dollarBill(fr, W / 2, 185, .84, { glow: .16 });
    fr.text('标的：始终只有 1 美元', W / 2, 266, { font: 'sansm', size: 20, color: '#C8B9A1', track: 1.5 });

    const alt = Math.sin(lt * 8.5);
    const liftA = lt >= slamT ? .9 : .5 + .35 * alt;
    const liftB = lt >= slamT ? .3 : .5 - .35 * alt;
    CH.bidderArm(fr, 'L', liftA, 'BIDDER A', `$${bidA}`, { anchorY: 660, active: true });
    CH.bidderArm(fr, 'R', liftB, 'BIDDER B', `$${bidB}`, { anchorY: 660, active: lt < slamT });

    CH.gavelBlock(fr, W / 2, 496, .88);
    const gavelDrop = seg(lt, slamT - .26, slamT);
    const gAngle = lt < slamT - .26 ? -0.58 : lerp(-0.58, 0.04, E.in3(gavelDrop));
    const gy = lt < slamT - .26 ? 398 : lerp(398, 448, E.in3(gavelDrop));
    CH.gavel(fr, W / 2 + 12, gy, gAngle, .9);

    if (lt >= slamT) {
      const ringK = seg(lt, slamT, slamT + .55);
      if (ringK < 1) {
        fr.circle(W / 2, 484, lerp(30, 260, E.out2(ringK)), { color: COL.gold, w: 4 * (1 - ringK), a: 1 - ringK });
      }
      const stScale = lerp(1.55, 1.0, E.outBack(slamK));
      fr.g({ at: [W / 2, 336], rot: -0.07, s: stScale, a: clamp(slamK * 2.5) }, () => {
        fr.rect(-120, -34, 240, 68, { r: 8, fill: '#F4E5DF', color: COL.red, w: 4.5 });
        fr.rect(-112, -26, 224, 52, { r: 4, color: rgba(COL.red, .45), w: 1.5 });
        fr.text('成交 $3.40', 0, 1, { font: 'sansh', size: 33, color: COL.red });
      });
    }
  });
};

/* ---------- 镜头 7 (24.2–28.0s)：沉水 90¢ 红绳拉扯点破真相 ---------- */
CH.s7 = function (fr, t, t0) {
  const lt = t - t0;
  CH.auctionDesk(fr);

  const waterK = E.out3(seg(lt, .08, 1.05));
  const waterY = lerp(805, 585, waterK);
  const baseY = 780, step = 14.2;
  const subCoins = clamp((baseY - waterY) / step, 0, 10);

  const towerX = 760;
  CH.coinStack(fr, towerX, baseY, 34, { rx: 66, ry: 17, step, overAt: 10, subAt: subCoins, seed: 601 });
  fr.rect(towerX - 118, 198, 236, 48, { r: 10, fill: '#4A1811', color: COL.redBright, w: 2, a: ss(lt, .18, .6) });
  fr.text('$3.40 越垒越高', towerX, 222, { font: 'sansh', size: 24, color: '#FFD6CC', a: ss(lt, .18, .6) });

  const pull = Math.sin(lt * 4.2) * .045;
  const liftR = .72 + pull, anchorY = 615;
  CH.bidderArm(fr, 'R', liftR, 'BIDDER', '$3.40', { anchorY, active: true });

  const armAngle = lerp(-0.18, 0.44, liftR);
  const pRot = lerp(0.12, -0.25, liftR);
  const px1 = -440 + (-78) * (-Math.sin(pRot)), py1 = -8 + (-78) * Math.cos(pRot);
  const tieX = (W + 110) + px1 * Math.cos(armAngle) - py1 * Math.sin(armAngle);
  const tieY = anchorY + px1 * Math.sin(armAngle) + py1 * Math.cos(armAngle);

  if (waterK > .02) {
    const wg = fr.grad(0, waterY, 0, H, [[0, 'rgba(16, 28, 38, .66)'], [.35, 'rgba(10, 17, 24, .88)'], [1, 'rgba(8, 10, 14, .96)']]);
    fr.rect(0, waterY, W, H - waterY, { fill: wg });
    fr.line(0, waterY, W, waterY, { w: 2.5, color: '#79A8BA', a: .68 });
    fr.line(towerX - 240, waterY + 26, towerX - 95, waterY + 26, { w: 1.8, color: '#8BBBD0', a: .26 });
    fr.line(towerX + 95, waterY + 42, towerX + 280, waterY + 42, { w: 1.8, color: '#8BBBD0', a: .22 });
  }

  const ropeK = ss(lt, .25, .95);
  if (ropeK > 0) {
    const x0 = towerX + 64, y0 = 696;
    const x1 = lerp(x0, tieX, ropeK), y1 = lerp(y0, tieY, ropeK);
    fr.glow((x0 + x1) * .5, (y0 + y1) * .5, 95, COL.redBright, .28 * ropeK);
    fr.line(x0, y0, x1, y1, { w: 6, color: COL.redBright, a: .95 });
    fr.line(x0, y0, x1, y1, { w: 2, color: '#FFD8CC', a: .7 });
    fr.ellipse(towerX, 696, 70, 18, { color: COL.redBright, w: 5.5, a: ropeK });
    if (ropeK > .92) {
      fr.circle(tieX, tieY, 8, { fill: COL.redBright, color: '#FFD8CC', w: 2 });
    }
  }

  const labA = ss(lt, .5, 1.05);
  if (labA > 0) {
    fr.g({ a: labA }, () => {
      fr.poly([[towerX - 72, 696], [towerX - 150, 696], [towerX - 180, 672]], { color: '#E88A7B', w: 2 });
      fr.circle(towerX - 72, 696, 4.5, { fill: '#E88A7B' });
      fr.text('已沉没的 90¢', towerX - 195, 656, { font: 'sans', size: 24, color: '#F5B5A9', align: 'r' });
      fr.text('拿不回来的代价', towerX - 195, 692, { font: 'sansm', size: 19, color: '#B89B92', align: 'r' });
    });
  }
};

/* ---------- 镜头 8 (28.0–34.0s)：暗场金字片名卡（无字幕） ---------- */
CH.s8_title = function (fr, t, t0) {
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
      // 极简金色细线母题：左侧微缩 $1 纸币轮廓 + 右侧沉水红绳硬币柱
      fr.g({ at: [W / 2, 608], a: ma }, () => {
        fr.rect(-155, -36, 130, 60, { r: 4, color: '#DDBD74', w: 2.5 });
        fr.ellipse(-90, -6, 16, 18, { color: '#DDBD74', w: 1.8 });
        fr.text('$1', -90, -5, { font: 'latinm', size: 18, color: '#DDBD74' });

        // 水平暗水线与沉底红绳硬币
        fr.line(-2, 4, 165, 4, { w: 2, color: '#79A8BA', a: .7 });
        for (let i = 0; i < 6; i++) {
          const yy = 28 - i * 8;
          const isSub = i < 3;
          fr.ellipse(62, yy, 24, 6.5, {
            fill: isSub ? '#5E2019' : '#1E1510',
            color: isSub ? COL.redBright : '#DDBD74',
            w: 1.8,
          });
        }
        fr.line(86, 22, 152, -16, { w: 2.8, color: COL.redBright, glow: 10, glowColor: COL.redBright });
        fr.circle(154, -17, 4.5, { fill: COL.redBright });
      });
    },
  });
};

/* ---------- 镜头 9 (34.0–39.5s)：倾斜规则纸卡（协和谬误） ---------- */
CH.s9_rule = function (fr, t, t0) {
  const lt = t - t0;
  CH.auctionDesk(fr);
  const k = E.out3(seg(lt, 0, .65)), sc = lerp(.92, 1.0, k), cardA = ss(lt, 0, .45);
  fr.g({ at: [W / 2, 435], rot: -0.02, s: sc, a: cardA }, () => {
    fr.rect(-560 + 14, -265 + 18, 1120, 530, { r: 10, fill: '#0F0A07', a: .48 });
    fr.rect(-560, -265, 1120, 530, { r: 8, fill: '#DFD4BA', color: '#B4A482', w: 3 });
    for (let y = -150; y <= 190; y += 68) fr.line(-500, y, 500, y, { w: 1.5, color: '#BFB193', a: .55 });
    fr.text('RULE 02 · 协和谬误 · Dawkins & Carlisle (1976)', 0, -205, { font: 'mono', size: 20, color: '#7A684D', track: 3 });

    // 顶部对比图标：沉没的过去 ✕ vs 未来的收益 ✓
    fr.g({ at: [-185, -108] }, () => {
      fr.rect(-95, -34, 190, 68, { r: 8, fill: '#F7E7E2', color: COL.red, w: 2.5 });
      fr.text('已沉没成本 ✕', 0, 0, { font: 'sans', size: 22, color: COL.red });
      fr.text('已经花掉 · 收不回来', 0, 54, { font: 'sansm', size: 21, color: '#7D3226' });
    });
    fr.text('≠', 0, -108, { font: 'sansh', size: 44, color: '#8A7656' });
    fr.g({ at: [185, -108] }, () => {
      fr.rect(-95, -34, 190, 68, { r: 8, fill: '#2B3A2E', color: COL.gold, w: 2.5 });
      fr.text('未来净收益 ✓', 0, 0, { font: 'sans', size: 22, color: COL.gold });
      fr.text('唯一该看的依据', 0, 54, { font: 'sansm', size: 21, color: '#4A5745' });
    });

    fr.text('花出去收不回来的成本，', 0, 38, { font: 'serif', size: 52, color: '#2B2219', track: 3, a: ss(lt, .4, .95) });
    fr.text('不该决定你的下一步', 0, 124, { font: 'serifh', size: 58, color: '#B53826', track: 5, a: ss(lt, .75, 1.25) });
  });
};

})();
