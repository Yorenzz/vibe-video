/* 第 3 章：三步反制（103.0–118.5s） + 回场剪断红绳（118.5–128.5s） + 片尾文献卡（128.5–136.0s） */
(function () {
'use strict';
const { W, H, clamp, lerp, seg, ss, E, rgba } = VK;
const CH = window.CH = window.CH || {};
const COL = CH.COL;

function stepPills(fr, activeIdx) {
  const items = ['01 归零重算', '02 旁观视角', '03 预设止损'];
  items.forEach((txt, i) => {
    const cx = 640 + i * 320, cy = 102, on = i === activeIdx, past = i < activeIdx;
    fr.rect(cx - 122, cy - 26, 244, 52, {
      r: 26,
      fill: on ? COL.gold : (past ? '#363C44' : '#22262C'),
      color: on ? '#FFF2CC' : (past ? COL.gold : '#474F5B'),
      w: on ? 3 : 2,
      glow: on ? 12 : 0, glowColor: COL.gold,
    });
    fr.text(txt, cx, cy, { font: 'sans', size: 22, color: on ? '#21190F' : (past ? COL.gold : '#86919E') });
  });
}

/** 绘制精致张合的鎏金剪刀 */
function goldScissors(fr, cx, cy, openAngle, rot, s = 1, a = 1) {
  fr.g({ at: [cx, cy], rot, s, a }, () => {
    // 上下两片刀刃围绕原点枢纽张合
    [-1, 1].forEach(dir => {
      fr.g({ rot: dir * openAngle }, () => {
        // 钢金刀刃
        fr.path(`M -12,0 L 145,${dir * -12} L 165,0 L -12,${dir * 12} Z`, { fill: '#F7E7BD', color: '#8C6220', w: 2 });
        // 手柄与指环
        fr.line(-12, 0, -96, dir * -22, { w: 12, color: COL.gold });
        fr.circle(-126, dir * -28, 32, { color: COL.gold, w: 10 });
        fr.circle(-126, dir * -28, 32, { color: COL.goldHi, w: 3 });
      });
    });
    fr.circle(0, 0, 10, { fill: '#6E4B18', color: COL.goldHi, w: 2 });
  });
}

/* ---------- 镜头 16 (103.0–118.5s)：三步具体反制动作 ---------- */
CH.s16_steps = function (fr, t, t0) {
  const lt = t - t0;
  fr.rect(0, 0, W, H, { fill: '#1A1614' });

  const idx = lt < 5.2 ? 0 : lt < 10.4 ? 1 : 2;
  stepPills(fr, idx);

  /* --- 01 归零重算（0..5.2s）：抹去沉没旧账，换算成“如果今天从零开始” --- */
  if (lt < 5.6) {
    const a = Math.min(ss(lt, 0, .35), 1 - ss(lt, 4.9, 5.4));
    const wipe = E.io3(seg(lt, 1.1, 2.9));
    fr.g({ at: [W / 2, 465], a }, () => {
      fr.rect(-460, -230, 920, 460, { r: 14, fill: '#221A14', color: COL.gold, w: 2.5 });
      // 左边旧账（随滑块抹淡划掉）
      fr.g({ at: [-230, -10], a: lerp(1, .28, wipe) }, () => {
        fr.rect(-155, -135, 310, 270, { r: 10, fill: '#3A1914', color: COL.redBright, w: 2 });
        fr.text('已投入成本', 0, -78, { font: 'sans', size: 22, color: '#F0B6AB' });
        fr.text('3 年 / 5 万', 0, -14, { font: 'sansh', size: 42, color: COL.redBright });
        fr.text('已沉没 · 设为零', 0, 58, { font: 'sansm', size: 20, color: '#D99E93' });
        if (wipe > .2) {
          fr.line(-120, -14, lerp(-120, 120, wipe), -14, { w: 6, color: COL.goldHi });
        }
      });

      // 中央金色复位指针
      fr.line(-35, 0, 35, 0, { w: 4, color: COL.gold });
      fr.poly([[20, -12], [42, 0], [20, 12]], { color: COL.gold, w: 4 });

      // 右边核心一问
      fr.g({ at: [220, -10] }, () => {
        fr.glow(0, 0, 210, COL.gold, .2 * wipe);
        fr.rect(-165, -135, 330, 270, { r: 10, fill: '#263829', color: COL.goldHi, w: 3 });
        fr.text('如果今天从零开始', 0, -68, { font: 'sansm', size: 22, color: '#D7F5D9' });
        fr.text('你还会再买吗？', 0, 2, { font: 'sansh', size: 36, color: COL.goldHi });
        fr.text('不买，立刻停手', 0, 74, { font: 'sans', size: 22, color: '#9BD6A2' });
      });
    });
  }

  /* --- 02 旁观视角（5.2..10.4s）：从红框当事者切向冷静好友视角 --- */
  if (lt >= 4.9 && lt < 10.8) {
    const slt = lt - 5.2;
    const a = Math.min(ss(lt, 5.0, 5.4), 1 - ss(lt, 10.1, 10.6));
    const sw = ss(slt, 1.3, 2.7);
    fr.g({ a }, () => {
      // 左框：当局者迷（缠满红绳）
      fr.g({ at: [580, 465], a: lerp(1, .36, sw) }, () => {
        fr.rect(-230, -210, 460, 420, { r: 14, fill: '#2E1613', color: COL.redBright, w: 2.5 });
        fr.text('当局者 · 我已投入太多', 0, -155, { font: 'sans', size: 22, color: '#F0B6AB' });
        fr.circle(0, -18, 46, { fill: '#4A241E', color: COL.redBright, w: 3 });
        fr.line(-140, 20, 140, -52, { w: 5, color: COL.redBright });
        fr.line(-120, -60, 130, 35, { w: 5, color: COL.redBright });
        fr.text('当局者迷', 0, 118, { font: 'sansh', size: 34, color: COL.redBright });
      });

      // 右框：朋友视角（清亮冷静）
      fr.g({ at: [1340, 465], a: .35 + .65 * sw }, () => {
        fr.glow(0, 0, 260, COL.gold, .22 * sw);
        fr.rect(-230, -210, 460, 420, { r: 14, fill: '#222B24', color: COL.goldHi, w: 3.5 });
        fr.text('假如是朋友遇到这事', 0, -155, { font: 'sans', size: 22, color: COL.goldHi });
        fr.circle(0, -18, 46, { fill: '#2E4533', color: '#9BD6A2', w: 3 });
        fr.text('劝他撤', 0, -18, { font: 'sansh', size: 24, color: '#E8F7EA' });
        fr.text('用别人的清醒救自己', 0, 118, { font: 'sansh', size: 32, color: COL.goldHi });
      });

      fr.line(835, 465, 1085, 465, { w: 4, color: COL.gold, dash: [8, 6], a: sw });
      fr.poly([[1068, 452], [1092, 465], [1068, 478]], { color: COL.gold, w: 4, a: sw });
    });
  }

  /* --- 03 预设止损（10.4..15.5s）：入场前先画好红线标尺「触线即退」 --- */
  if (lt >= 10.1) {
    const slt = lt - 10.4;
    const a = ss(lt, 10.2, 10.6);
    const drawLine = E.out2(seg(slt, 1.0, 2.6));
    fr.g({ at: [W / 2, 465], a }, () => {
      fr.rect(-460, -225, 920, 450, { r: 14, fill: COL.paper, color: '#B4A482', w: 3 });
      fr.text('PRE-COMMITMENT · 入场前约定', 0, -172, { font: 'mono', size: 18, color: '#6E614E', track: 3 });

      // 一条清晰刻度尺与止损红闸
      fr.line(-340, -10, 340, -10, { w: 6, color: '#6B5D4A' });
      // 发光金色止损闸门与红印（红线画在标牌上方，不穿过文字）
      if (drawLine > 0) {
        fr.line(240, -118, 240, lerp(-118, 8, drawLine), { w: 8, color: COL.redBright });
        fr.rect(182, 16, 116, 42, { r: 6, fill: COL.red, a: ss(drawLine, .4, .9) });
        fr.text('止损红线', 240, 37, { font: 'sansh', size: 20, color: '#FFF6F2', a: ss(drawLine, .4, .9) });
        fr.rect(-180, 96, 360, 72, { r: 10, fill: '#4A1811', color: COL.redBright, w: 3, a: ss(drawLine, .6, 1.0) });
        fr.text('到达底线 · 立刻离场', 0, 132, { font: 'sansh', size: 28, color: '#FFE4DC', a: ss(drawLine, .6, 1.0) });
      }
      // 前 3 项非红线标签
      [[-300, '起点'], [-100, '观察'], [100, '预警']].forEach(([tx, lb]) => {
        fr.line(tx, -28, tx, 8, { w: 2.5, color: '#6B5D4A' });
        fr.text(lb, tx, 37, { font: 'sansm', size: 20, color: '#4E4131' });
      });
    });
  }
};

/* ---------- 镜头 17 (118.5–128.5s)：回场 1971 拍卖台，金剪刀剪断沉水红绳 ---------- */
CH.s17_callback = function (fr, t, t0) {
  const lt = t - t0;
  CH.auctionDesk(fr);

  const snipT = 2.7; // t = 121.2s 剪断瞬间
  const snipped = lt >= snipT;
  const dropK = E.out3(seg(lt, snipT, snipT + 1.4));
  const waterY = 585;

  const towerX = 760, baseY = 780, step = 14.2;
  const subCoins = clamp((baseY - waterY) / step, 0, 10);
  CH.coinStack(fr, towerX, baseY, 34, { rx: 66, ry: 17, step, overAt: 10, subAt: subCoins, seed: 601 });

  // 右侧举牌手：剪断前紧绷，剪断后手臂放下退出、$1 纸币亮起
  const liftR = snipped ? lerp(.72, -.05, dropK) : .72 + Math.sin(lt * 4) * .03;
  const armAlpha = snipped ? 1 - ss(lt, snipT + .6, snipT + 1.6) : 1;
  if (armAlpha > 0) {
    CH.bidderArm(fr, 'R', liftR, 'BIDDER', '$3.40', { anchorY: 615, active: !snipped, a: armAlpha });
  }

  // 满屏沉水暗水层
  const wg = fr.grad(0, waterY, 0, H, [[0, 'rgba(16, 28, 38, .66)'], [.35, 'rgba(10, 17, 24, .88)'], [1, 'rgba(8, 10, 14, .96)']]);
  fr.rect(0, waterY, W, H - waterY, { fill: wg });
  fr.line(0, waterY, W, waterY, { w: 2.5, color: '#79A8BA', a: .68 });

  // 红绳（精确坐标计算，剪断前紧绷，剪断后两截迅速弹落消失）
  const armAngle = lerp(-0.18, 0.44, .72);
  const pRot = lerp(0.12, -0.25, .72);
  const px1 = -440 + (-78) * (-Math.sin(pRot)), py1 = -8 + (-78) * Math.cos(pRot);
  const tieX = (W + 110) + px1 * Math.cos(armAngle) - py1 * Math.sin(armAngle);
  const tieY = 615 + px1 * Math.sin(armAngle) + py1 * Math.cos(armAngle);
  const x0 = towerX + 64, y0 = 696;
  const cutX = lerp(x0, tieX, .55), cutY = lerp(y0, tieY, .55);

  if (!snipped) {
    fr.glow((x0 + tieX) * .5, (y0 + tieY) * .5, 85, COL.redBright, .28);
    fr.line(x0, y0, tieX, tieY, { w: 6, color: COL.redBright });
    fr.line(x0, y0, tieX, tieY, { w: 2, color: '#FFD8CC', a: .7 });
    fr.ellipse(towerX, 696, 70, 18, { color: COL.redBright, w: 5.5 });
  } else {
    const fallA = 1 - ss(lt, snipT, snipT + 1.1);
    if (fallA > 0) {
      fr.line(x0, y0, cutX - 40 * dropK, cutY + 120 * dropK, { w: 5, color: COL.redBright, a: fallA });
      fr.line(cutX + 40 * dropK, cutY + 90 * dropK, tieX, tieY + 180 * dropK, { w: 5, color: COL.redBright, a: fallA });
    }
  }

  // 金剪刀从上方飞入、张开、在 cutX/cutY 处咔嚓合拢剪断，然后先干脆退场！
  const scIn = E.out3(seg(lt, .7, 2.2));
  const scOut = 1 - ss(lt, snipT + .55, snipT + 1.25);
  const open = snipped ? 0.03 : lerp(0.42, 0.36, seg(lt, 2.0, snipT));
  const scY = lerp(cutY - 260, cutY, scIn);
  if (scOut > 0 && lt > .65) {
    fr.glow(cutX, scY, 150, COL.gold, .28 * scOut);
    goldScissors(fr, cutX, scY, open, Math.PI * .22, .95, scOut);
  }
  if (snipped && lt < snipT + .65) {
    const rk = seg(lt, snipT, snipT + .65);
    fr.circle(cutX, cutY, lerp(16, 150, E.out2(rk)), { color: COL.goldHi, w: 4 * (1 - rk), a: 1 - rk });
  }

  // 剪刀退场后，右侧清晰亮起自由的 $1 纸币与金句（零重叠）
  if (snipped) {
    const billA = ss(lt, snipT + 1.0, snipT + 1.85);
    fr.glow(1450, 290, 260, COL.gold, .25 * billA);
    CH.dollarBill(fr, 1450, 290, 1.18, { a: billA, glow: .45 * billA });
    fr.text('放下过去，才能保住未来', 1450, 425, { font: 'sans', size: 28, color: COL.goldHi, a: billA });
  }
};

/* ---------- 镜头 18 (128.5–136.0s)：片尾文献卡（无字幕） ---------- */
CH.s18_credits = function (fr, t, t0) {
  const lt = t - t0;
  fr.rect(0, 0, W, H, { fill: '#0A090B' });
  fr.glow(W / 2, 310, 620, '#6B4A1C', .18);
  const a = ss(lt, .4, 1.1);
  fr.g({ a }, () => {
    fr.text('七大认知陷阱 · 02 / 07', W / 2, 185, { font: 'mono', size: 20, color: '#9E8C6C', track: 6 });
    fr.text('沉没成本陷阱', W / 2, 275, { font: 'serifh', size: 104, color: COL.gold, track: 16, glow: 18, glowColor: '#B8873C', glowA: .38 });
    fr.text('SUNK COST FALLACY', W / 2, 355, { font: 'latinl', size: 24, color: '#7D766B', track: 12 });
    fr.line(W / 2 - 460, 420, W / 2 + 460, 420, { w: 1.5, color: '#6B5C43', a: .7 });

    fr.text('参考文献与数据来源', 340, 485, { font: 'sans', size: 24, color: '#D4C7AD', align: 'l' });
    const refs = [
      '1. Martin Shubik, "The Dollar Auction Game: A Paradox in Noncooperative Behavior and Escalation", J. Conflict Resolut., 1971.',
      '2. Hal R. Arkes & Catherine Blumer, "The Psychology of Sunk Cost", Organ. Behav. Hum. Decis. Process., 35(1), 124–140, 1985.',
      '3. Richard Dawkins & Tamsin R. Carlisle, "Parental investment, mate desertion and a fallacy", Nature, 262, 131–133, 1976.',
      '4. 图形说明：硬币高度比例（1 枚 = 10¢）、剧场座椅分布、影院铁球及生活切片均作原理可视化示意绘制。',
    ];
    refs.forEach((line, i) => {
      fr.text(line, 340, 548 + i * 54, { font: 'sansr', size: 20, color: '#8F8A80', align: 'l', a: ss(lt, .8 + i * .22, 1.4 + i * .22) });
    });
  });
};

})();
