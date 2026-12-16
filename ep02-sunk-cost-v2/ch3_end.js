/* 第 3 章：两条破局铁律（86.5–97.5s） + 回场撕掉 £20,000 错单（97.5–107.0s） + 片尾文献卡（107.0–114.0s） */
(function () {
'use strict';
const { W, H, clamp, lerp, seg, ss, E, rgba } = VK;
const CH = window.CH = window.CH || {};
const COL = CH.COL;

function rulePills(fr, activeIdx) {
  ['01 归零重问', '02 预设红线'].forEach((txt, i) => {
    const cx = 780 + i * 360, cy = 102, on = i === activeIdx, past = i < activeIdx;
    fr.rect(cx - 135, cy - 26, 270, 52, {
      r: 26,
      fill: on ? COL.gold : (past ? '#363C44' : '#22262C'),
      color: on ? '#FFF2CC' : (past ? COL.gold : '#474F5B'),
      w: on ? 3 : 2,
      glow: on ? 12 : 0, glowColor: COL.gold,
    });
    fr.text(txt, cx, cy, { font: 'sans', size: 22, color: on ? '#21190F' : (past ? COL.gold : '#86919E') });
  });
}

/* ---------- 镜头 13 (86.5–97.5s)：两条破局铁律 ---------- */
CH.s13_rules = function (fr, t, t0) {
  const lt = t - t0;
  fr.rect(0, 0, W, H, { fill: '#171311' });
  const idx = lt < 5.5 ? 0 : 1;
  rulePills(fr, idx);

  /* --- 01 归零重问（0..5.5s） --- */
  if (lt < 5.8) {
    const a = Math.min(ss(lt, 0, .35), 1 - ss(lt, 5.1, 5.6));
    const wipe = E.io3(seg(lt, 1.0, 2.8));
    fr.g({ at: [W / 2, 465], a }, () => {
      fr.rect(-460, -230, 920, 460, { r: 14, fill: '#221A14', color: COL.gold, w: 2.5 });
      fr.g({ at: [-230, -10], a: lerp(1, .28, wipe) }, () => {
        fr.rect(-155, -135, 310, 270, { r: 10, fill: '#3A1914', color: COL.redBright, w: 2 });
        fr.text('已经付出的成本', 0, -78, { font: 'sans', size: 22, color: '#F0B6AB' });
        fr.text('70 抽 / 3 年', 0, -14, { font: 'sansh', size: 42, color: COL.redBright });
        fr.text('当场清零，不计入', 0, 58, { font: 'sansm', size: 20, color: '#D99E93' });
        if (wipe > .15) fr.line(-125, -14, lerp(-125, 125, wipe), -14, { w: 6, color: COL.goldHi });
      });

      fr.line(-35, 0, 35, 0, { w: 4, color: COL.gold });
      fr.poly([[20, -12], [42, 0], [20, 12]], { color: COL.gold, w: 4 });

      fr.g({ at: [220, -10] }, () => {
        fr.glow(0, 0, 210, COL.gold, .2 * wipe);
        fr.rect(-165, -135, 330, 270, { r: 10, fill: '#263829', color: COL.goldHi, w: 3 });
        fr.text('如果今天从零开始', 0, -68, { font: 'sansm', size: 22, color: '#D7F5D9' });
        fr.text('还愿意买单吗？', 0, 2, { font: 'sansh', size: 36, color: COL.goldHi });
        fr.text('不愿意，立刻止损', 0, 74, { font: 'sans', size: 22, color: '#9BD6A2' });
      });
    });
  }

  /* --- 02 预设红线（5.5..11.0s） --- */
  if (lt >= 5.2) {
    const slt = lt - 5.5;
    const a = ss(lt, 5.3, 5.7);
    const drawLine = E.out2(seg(slt, .8, 2.3));
    fr.g({ at: [W / 2, 465], a }, () => {
      fr.rect(-460, -225, 920, 450, { r: 14, fill: COL.paper, color: '#B4A482', w: 3 });
      fr.text('PRE-COMMITMENT · 入场前约定', 0, -172, { font: 'mono', size: 18, color: '#6E614E', track: 3 });

      fr.line(-340, -10, 340, -10, { w: 6, color: '#6B5D4A' });
      [[-300, '入场'], [-100, '观察'], [100, '预警']].forEach(([tx, lb]) => {
        fr.line(tx, -28, tx, 8, { w: 2.5, color: '#6B5D4A' });
        fr.text(lb, tx, 37, { font: 'sansm', size: 20, color: '#4E4131' });
      });

      if (drawLine > 0) {
        fr.line(240, -118, 240, lerp(-118, 8, drawLine), { w: 8, color: COL.redBright });
        fr.rect(182, 16, 116, 42, { r: 6, fill: COL.red, a: ss(drawLine, .4, .9) });
        fr.text('止损红线', 240, 37, { font: 'sansh', size: 20, color: '#FFF6F2', a: ss(drawLine, .4, .9) });
        fr.rect(-180, 96, 360, 72, { r: 10, fill: '#4A1811', color: COL.redBright, w: 3, a: ss(drawLine, .6, 1.0) });
        fr.text('触线即退 · 绝不加码', 0, 132, { font: 'sansh', size: 28, color: '#FFE4DC', a: ss(drawLine, .6, 1.0) });
      }
    });
  }
};

/* ---------- 镜头 14 (97.5–107.0s)：回场撕掉 £20,000 错单，保住完好巴林银行 ---------- */
CH.s14_callback = function (fr, t, t0) {
  const lt = t - t0;
  const tearT = 2.7; // t = 100.2s 刷地撕成两半

  fr.rect(0, 0, W, H, { fill: fr.grad(0, 0, 0, H, [[0, '#121014'], [.65, '#201812'], [1, '#120C08']]) });
  const cone = fr.grad(W / 2, 0, W / 2, 760, [[0, 'rgba(238,198,114,.16)'], [1, 'rgba(238,198,114,0)']]);
  fr.path(`M ${W / 2 - 190},0 L ${W / 2 + 190},0 L ${W / 2 + 500},760 L ${W / 2 - 500},760 Z`, { fill: cone });

  // 背景：完好灯亮的 233 年巴林银行（撕掉错单后亮度升至辉煌全亮）
  const glowUp = ss(lt, tearT, tearT + 1.4);
  const push = E.io3(seg(lt, tearT + .4, tearT + 3.2));
  CH.bankBuilding(fr, W / 2, 745, lerp(.92, 1.18, push), { crack: 0, lit: lerp(.45, 1.0, glowUp) });

  // 前景中央：1992 年那张 -£20,000 错单（2.7s 闪金刃切开撕裂飞散）
  const tear = E.out2(seg(lt, tearT, tearT + 1.4));
  if (tear < 1) {
    fr.rect(W / 2 - 220, 480, 440, 240, { r: 16, fill: 'rgba(18, 12, 9, .82)', color: COL.goldDark, w: 2, a: 1 - tear });
    CH.errorSlip(fr, W / 2, 600, 1.05, { tear });
  }
  // 撕裂瞬间金色光刃一闪
  if (lt >= tearT - .15 && lt < tearT + .55) {
    const sk = seg(lt, tearT - .15, tearT + .55);
    fr.line(W / 2, lerp(470, 725, sk), W / 2, 470, { w: 5 * (1 - sk), color: COL.goldHi, glow: 14, glowColor: COL.gold });
  }

  // 右上角极简回顾标识
  if (lt > tearT + 1.1) {
    const ba = ss(lt, tearT + 1.1, tearT + 2.0);
    fr.rect(W / 2 - 245, 108, 490, 54, { r: 10, fill: '#221810', color: COL.gold, w: 2, a: ba });
    fr.text('认赔 2 万 · 守住 233 年基业', W / 2, 135, { font: 'sansh', size: 25, color: COL.goldHi, a: ba });
  }
};

/* ---------- 镜头 15 (107.0–114.0s)：片尾文献卡（无字幕） ---------- */
CH.s15_credits = function (fr, t, t0) {
  const lt = t - t0;
  fr.rect(0, 0, W, H, { fill: '#0A090B' });
  fr.glow(W / 2, 310, 620, '#6B4A1C', .18);
  const a = ss(lt, .35, 1.0);
  fr.g({ a }, () => {
    fr.text('七大认知陷阱 · 02 / 07', W / 2, 185, { font: 'mono', size: 20, color: '#9E8C6C', track: 6 });
    fr.text('沉没成本陷阱', W / 2, 275, { font: 'serifh', size: 104, color: COL.gold, track: 16, glow: 18, glowColor: '#B8873C', glowA: .38 });
    fr.text('SUNK COST FALLACY', W / 2, 355, { font: 'latinl', size: 24, color: '#7D766B', track: 12 });
    fr.line(W / 2 - 460, 420, W / 2 + 460, 420, { w: 1.5, color: '#6B5C43', a: .7 });

    fr.text('参考文献与数据来源', 320, 485, { font: 'sans', size: 24, color: '#D4C7AD', align: 'l' });
    const refs = [
      '1. Board of Banking Supervision, "Report into the Circumstances of the Collapse of Barings" (HMSO, 1995); Nick Leeson 88888 Case.',
      '2. Brian M. Sweis et al., "Sensitivity to \'sunk costs\' in mice, rats, and humans", Science, 361(6398), 178–181, 2018.',
      '3. Richard Dawkins & Tamsin R. Carlisle, "Parental investment, mate desertion and a fallacy", Nature, 262, 131–133, 1976.',
      '4. 图形说明：大楼造型、错单票样、老鼠迷宫等待数值及游戏/股票卡片均为原理可视化示意绘制。',
    ];
    refs.forEach((line, i) => {
      fr.text(line, 320, 548 + i * 54, { font: 'sansr', size: 20, color: '#8F8A80', align: 'l', a: ss(lt, .75 + i * .22, 1.35 + i * .22) });
    });
  });
};

})();
