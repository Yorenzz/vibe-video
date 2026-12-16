/* 第 3 章：三步反制（113.0–131.0s） + 回场（131.0–142.0s） + 片尾文献卡（142.0–150.0s） */
(function () {
'use strict';
const { W, H, clamp, lerp, seg, ss, E, rgba } = VK;
const CH = window.CH = window.CH || {};
const COL = CH.COL;

/* ---------- 顶部三格步骤药丸标签 ---------- */
function stepPills(fr, activeIdx) {
  const items = ['01 找分母', '02 问失败', '03 查盲区'];
  items.forEach((txt, i) => {
    const cx = 640 + i * 320, cy = 102, on = i === activeIdx, past = i < activeIdx;
    fr.rect(cx - 115, cy - 26, 230, 52, {
      r: 26,
      fill: on ? COL.gold : (past ? '#363C44' : '#22262C'),
      color: on ? '#FFF2CC' : (past ? COL.gold : '#474F5B'),
      w: on ? 3 : 2,
      glow: on ? 12 : 0, glowColor: COL.gold,
    });
    fr.text(txt, cx, cy, { font: 'sans', size: 22, color: on ? '#21190F' : (past ? COL.gold : '#86919E') });
  });
}

/* ---------- 镜头 15：三步具体动作（113.0–131.0s） ---------- */
CH.s15_steps = function (fr, t, t0) {
  const lt = t - t0;
  fr.rect(0, 0, W, H, { fill: '#1A1614' });

  const idx = lt < 6.0 ? 0 : lt < 12.0 ? 1 : 2;
  stepPills(fr, idx);

  /* --- 01 找分母（0..6s）：手拉开暗色挡板，露出下方巨大深红分母 --- */
  if (lt < 6.4) {
    const a = Math.min(ss(lt, 0, .4), 1 - ss(lt, 5.7, 6.2));
    const pull = E.io3(seg(lt, 1.5, 3.6));
    fr.g({ at: [W / 2, 465], a }, () => {
      fr.rect(-360 + 12, -230 + 16, 720, 460, { r: 12, fill: '#0A0807', a: .45 });
      fr.rect(-360, -230, 720, 460, { r: 10, fill: COL.paper, color: '#B4A482', w: 3 });
      fr.text('你看到的分子', 0, -165, { font: 'sansr', size: 24, color: '#6E614E' });
      fr.text('10 个爆款', 0, -95, { font: 'sansh', size: 68, color: '#B07B20' });
      fr.line(-240, -10, 240, -10, { w: 4, color: '#3E3328' });
      // 下方隐藏的真实分母
      fr.text('/ 10,000 次尝试', 0, 82, { font: 'sansh', size: 58, color: COL.red });
      fr.text('真正的成功率：0.1%（示意）', 0, 162, { font: 'sansm', size: 22, color: '#6B2F26' });
      // 暗色遮挡板（被向右拉开）
      const covX = lerp(0, 560, pull), covA = 1 - ss(pull, .6, 1.0);
      if (covA > 0) {
        fr.g({ at: [covX, 95], a: covA }, () => {
          fr.rect(-280, -88, 560, 176, { r: 10, fill: '#2B313B', color: '#515B6B', w: 3 });
          fr.text('未展示的背景样本', 0, 0, { font: 'sans', size: 26, color: '#8C96A6' });
        });
      }
    });
  }

  /* --- 02 问失败（6..12s）：并排两本摊开笔记本，《失败清单》被照亮 --- */
  if (lt >= 5.6 && lt < 12.4) {
    const slt = lt - 6.0;
    const a = Math.min(ss(lt, 5.7, 6.2), 1 - ss(lt, 11.7, 12.2));
    const litRight = ss(slt, 1.6, 3.2);
    fr.g({ a }, () => {
      // 左本：《赢家笔记》
      fr.g({ at: [620, 470] }, () => {
        fr.rect(-240 + 10, -220 + 14, 480, 440, { r: 10, fill: '#000', a: .36 });
        fr.rect(-240, -220, 480, 440, { r: 10, fill: '#F0E4C8', color: COL.gold, w: 3.5 });
        fr.text('赢家笔记', 0, -155, { font: 'serifh', size: 36, color: '#8C5E14' });
        [[-140, -70, '努力 · 坚持'], [-140, 0, '选对风口'], [-140, 70, '勇敢梭哈']].forEach(([lx, ly, tt]) => {
          fr.circle(lx - 18, ly, 8, { fill: '#D99E34' });
          fr.text(tt, lx, ly, { font: 'sans', size: 26, color: '#3F3223', align: 'l' });
        });
      });
      // 右本：《失败清单》（从灰暗中被照亮）
      fr.g({ at: [1300, 470] }, () => {
        fr.glow(0, 0, 320, COL.redBright, .28 * litRight);
        fr.rect(-240 + 10, -220 + 14, 480, 440, { r: 10, fill: '#000', a: .36 });
        const bg = litRight > .5 ? '#F7ECE6' : '#353940';
        fr.rect(-240, -220, 480, 440, { r: 10, fill: '#353940', color: '#58606D', w: 3 });
        fr.rect(-240, -220, 480, 440, { r: 10, fill: '#F7ECE6', color: COL.red, w: 3.5, a: litRight });
        fr.text('失败清单', 0, -155, { font: 'serifh', size: 36, color: litRight > .4 ? COL.red : '#78828E' });
        [[-140, -70, '现金流断裂'], [-140, 0, '同样努力却赔光'], [-140, 70, '无人知晓的坑']].forEach(([lx, ly, tt]) => {
          fr.line(lx - 24, ly - 8, lx - 10, ly + 8, { w: 3.5, color: COL.redBright, a: .35 + .65 * litRight });
          fr.line(lx - 10, ly - 8, lx - 24, ly + 8, { w: 3.5, color: COL.redBright, a: .35 + .65 * litRight });
          fr.text(tt, lx, ly, { font: 'sans', size: 26, color: litRight > .4 ? '#52221D' : '#6A727D', align: 'l' });
        });
      });
    });
  }

  /* --- 03 查盲区（12..18s）：手推黄铜放大镜滑入暗区，照亮隐藏的红叉盲区 --- */
  if (lt >= 11.6) {
    const slt = lt - 12.0;
    const a = ss(lt, 11.7, 12.2);
    const sweep = E.io3(seg(slt, 1.0, 4.2));
    const mx = lerp(640, 1290, sweep), my = 465 - Math.sin(sweep * Math.PI) * 35;

    fr.g({ a }, () => {
      // 左暖亮区 vs 右深暗盲区
      fr.rect(180, 185, 760, 560, { r: 10, fill: '#2B2620', color: '#4B4236', w: 2 });
      fr.rect(980, 185, 760, 560, { r: 10, fill: '#0E1218', color: '#242B36', w: 2 });
      fr.text('台前结论区', 560, 232, { font: 'sans', size: 24, color: COL.gold });
      fr.text('空白盲区', 1360, 232, { font: 'sans', size: 24, color: '#586475' });
      // 左区正常图表小框
      fr.rect(310, 325, 500, 280, { r: 10, fill: '#DFD4BA', color: COL.gold, w: 2 });
      fr.text('“顺理成章的结论”', 560, 465, { font: 'serif', size: 32, color: '#33281D' });

      // 暗区里原本极淡的隐形内容
      const blindMarks = [[1210, 410], [1420, 495], [1560, 390], [1310, 585]];
      blindMarks.forEach(([bx, by]) => {
        fr.circle(bx, by, 34, { color: '#222A36', w: 2.5, dash: [6, 5] });
      });

      // 放大镜内部亮区裁剪（照亮暗影中的红叉与未记录样本）
      const x = fr.x;
      x.save();
      x.beginPath();
      x.arc(mx, my, 132, 0, Math.PI * 2);
      x.clip();
      fr.rect(mx - 140, my - 140, 280, 280, { fill: '#2A1D1B' });
      fr.glow(mx, my, 140, '#FFD882', .38);
      blindMarks.forEach(([bx, by]) => {
        fr.circle(bx, by, 36, { fill: rgba(COL.redBright, .22), color: COL.redBright, w: 3.5 });
        fr.line(bx - 16, by - 16, bx + 16, by + 16, { w: 4.5, color: COL.redBright });
        fr.line(bx + 16, by - 16, bx - 16, by + 16, { w: 4.5, color: COL.redBright });
      });
      fr.text('被漏掉的样本', 1360, 465, { font: 'sansh', size: 26, color: '#FFE8D6' });
      x.restore();

      // 黄铜放大镜镜框与手柄
      fr.g({ at: [mx, my] }, () => {
        fr.circle(0, 0, 134, { color: COL.gold, w: 10, glow: 14, glowColor: COL.gold });
        fr.circle(0, 0, 126, { color: '#7D5C24', w: 3 });
        fr.arc(0, 0, 108, -2.5, -1.6, { color: '#FFF6DB', w: 4, a: .55 });
        fr.line(95, 95, 225, 225, { w: 20, color: '#8C6226' });
        fr.line(95, 95, 225, 225, { w: 8, color: COL.gold });
      });
    });
  }
};

/* ---------- 镜头 16：回场 1943 检伤图纸，推向未返航红叉（131.0–142.0s） ---------- */
CH.s16_callback = function (fr, t, t0) {
  const lt = t - t0;
  CH.blueprintDesk(fr);
  const push = E.io3(seg(lt, 4.2, 8.8));
  const sc = lerp(.70, 1.05, push);
  const cx = lerp(960, 680, push);

  fr.g({ at: [cx, 435], s: lerp(1.0, 1.38, push) }, () => {
    // 左侧返航飞机（随推近略暗退后）
    fr.g({ at: [-375, 0], s: .70, a: lerp(1, .35, push) }, () => {
      CH.bomberTop(fr, 0, 0, 1.42, { holeReveal: 10, holeDim: true });
      CH.armorPlate(fr, -195, -60, 102, 146, { goldEdge: true });
      CH.armorPlate(fr, 195, -60, 102, 146, { goldEdge: true });
    });
    // 中央分界线
    fr.line(0, -280, 0, 310, { w: 2, color: '#9E9074', dash: [10, 10], a: .7 * (1 - push * .6) });
    // 右侧：空白处淡金虚线高亮框（lt 0.4..4.4 期间亮出，推近前先淡出）
    const blankA = ss(lt, .4, 1.1) * (1 - ss(lt, 3.8, 4.4));
    if (blankA > 0) {
      fr.rect(30, -285, 690, 540, { r: 12, color: '#B8893A', w: 3, dash: [12, 8], fill: rgba(COL.gold, .07 * blankA), a: blankA });
      fr.text('图纸上的空白处', 375, -308, { font: 'sans', size: 22, color: '#8C6626', a: blankA });
    }
    // 右侧：未返航虚线轰炸机 + 亮红叉发动机
    fr.g({ at: [375, 0], s: .70 }, () => {
      CH.bomberTop(fr, 0, 0, 1.42, { ghost: true, lineColor: '#4F4236', w: 3.6 });
      [[-195, -60], [195, -60]].forEach(([ex, ey]) => {
        fr.glow(ex, ey, 125, COL.redBright, .55 + .15 * Math.sin(lt * 4));
        fr.circle(ex, ey, 48, { fill: rgba(COL.redBright, .26), color: COL.red, w: 4.5 });
        fr.line(ex - 22, ey - 22, ex + 22, ey + 22, { w: 6.5, color: COL.redBright });
        fr.line(ex + 22, ey - 22, ex - 22, ey + 22, { w: 6.5, color: COL.redBright });
      });
    });
  });

  fr.text('活下来的样本', 585, 735, { font: 'sans', size: 24, color: '#3F4B3B', a: 1 - push });
  fr.text('没飞回来的那一半', lerp(1335, 1190, push), lerp(735, 760, push), { font: 'sans', size: 28, color: COL.red });
  fr.text('Abraham Wald · SRG (1943)', 1685, 96, { font: 'mono', size: 18, color: '#6E614E', align: 'r', a: ss(lt, .4, 1.2) });
};

/* ---------- 镜头 17：片尾文献卡（142.0–150.0s，无字幕） ---------- */
CH.s17_credits = function (fr, t, t0) {
  const lt = t - t0;
  fr.rect(0, 0, W, H, { fill: '#0A090B' });
  fr.glow(W / 2, 310, 620, '#6B4A1C', .18);
  const a = ss(lt, .4, 1.2);
  fr.g({ a }, () => {
    fr.text('七大认知陷阱 · 01 / 07', W / 2, 185, { font: 'mono', size: 20, color: '#9E8C6C', track: 6 });
    fr.text('幸存者偏差', W / 2, 275, { font: 'serifh', size: 108, color: COL.gold, track: 18, glow: 18, glowColor: '#B8873C', glowA: .38 });
    fr.text('SURVIVORSHIP BIAS', W / 2, 355, { font: 'latinl', size: 24, color: '#7D766B', track: 12 });
    fr.line(W / 2 - 460, 420, W / 2 + 460, 420, { w: 1.5, color: '#6B5C43', a: .7 });

    fr.text('参考文献与数据来源', 480, 485, { font: 'sans', size: 24, color: '#D4C7AD', align: 'l' });
    const refs = [
      '1. Abraham Wald, "A Method of Estimating Plane Vulnerability Based on Damage of Survivors", SRG Columbia University, 1943.',
      '2. W. O. Whitney & C. J. Mehlhaff, "High-rise syndrome in cats", J. Am. Vet. Med. Assoc. (JAVMA), 1987.',
      '3. U.S. Bureau of Labor Statistics (BLS), Business Employment Dynamics (BED) — Establishment Survival Rates.',
      '4. 图形说明：片中飞机、高楼猫、店铺及信息流卡片与曲线后半段均为原理示意绘制。',
    ];
    refs.forEach((line, i) => {
      fr.text(line, 480, 548 + i * 54, { font: 'sansr', size: 21, color: '#8F8A80', align: 'l', a: ss(lt, 1.0 + i * .25, 1.6 + i * .25) });
    });
  });
};
})();
