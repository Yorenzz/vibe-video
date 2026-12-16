/* 第 2 章：转向你身边（71.0–113.0s）
 * - s12_shops (71.0–84.0s): 100 家新店十年存活（BLS BED 长期均值：1年约79%、5年约50%、10年约35%）
 * - s13_phone (84.0–98.0s): 手机爆款信息流对数拉远，露出周围 120+ 张灰暗停更卡片
 * - s14_filter (98.0–113.0s): 筛子机制总结图（沉默大多数 vs 拿走麦克风的幸存者）
 */
(function () {
'use strict';
const { W, H, clamp, lerp, seg, ss, E, hash, rng, rgba } = VK;
const CH = window.CH = window.CH || {};
const COL = CH.COL;

/* ---------- 微缩扁平小店（亮灯营业 vs 拉卷门倒闭） ---------- */
function shopIcon(fr, cx, cy, s, lit, a = 1) {
  fr.g({ at: [cx, cy], s, a }, () => {
    fr.rect(-26, -22, 52, 46, { r: 3, fill: lit ? '#5A4A3D' : '#26292E', color: lit ? '#362B22' : '#181A1E', w: 1.5 });
    // 雨棚
    fr.path('M -30,-22 L 30,-22 L 26,-10 L -26,-10 Z', { fill: lit ? '#D95B3E' : '#3C4148' });
    if (lit) {
      fr.rect(-28, -22, 10, 12, { fill: '#F4EAE0', a: .85 });
      fr.rect(-8, -22, 10, 12, { fill: '#F4EAE0', a: .85 });
      fr.rect(12, -22, 10, 12, { fill: '#F4EAE0', a: .85 });
      // 暖黄亮灯橱窗
      fr.rect(-20, -4, 40, 22, { r: 2, fill: '#FFD875', glow: 8, glowColor: '#FFBF47' });
    } else {
      // 拉下灰色铁卷门
      fr.rect(-20, -4, 40, 22, { r: 2, fill: '#353A42' });
      fr.line(-18, 3, 18, 3, { w: 1.2, color: '#21252B' });
      fr.line(-18, 10, 18, 10, { w: 1.2, color: '#21252B' });
    }
  });
}

// 100 家店铺按确定性洗牌关闭顺序（0..20 第1年关，21..49 第5年关，50..64 第10年关，65..99 保留35家亮灯）
const SHOP_ORDER = (() => {
  const r = rng(198710), arr = Array.from({ length: 100 }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  const rank = new Int32Array(100);
  arr.forEach((idx, rk) => { rank[idx] = rk; });
  return rank;
})();

/* ---------- 镜头 12：100 家新店十年存活（71.0–84.0s） ---------- */
CH.s12_shops = function (fr, t, t0) {
  const lt = t - t0;
  fr.rect(0, 0, W, H, { fill: '#18151A' });

  // 时间推移进度（1.2..7.6s 对应第 0 年 -> 第 10 年，关掉 65 家）
  const prog = seg(lt, 1.4, 7.6);
  const closed = Math.floor(65 * E.out2(prog));
  const alive = 100 - closed;
  const yr = prog <= 0 ? 0 : prog < .32 ? lerp(0, 1, prog / .32) : prog < .76 ? lerp(1, 5, (prog - .32) / .44) : lerp(5, 10, (prog - .76) / .24);

  // 顶部年份与存活数仪表
  fr.g({ at: [240, 108] }, () => {
    fr.text(`第 ${Math.round(yr)} 年`, 0, 0, { font: 'sansh', size: 42, color: COL.gold, align: 'l' });
    fr.rect(0, 34, 760, 10, { r: 5, fill: '#2B2830' });
    fr.rect(0, 34, 760 * prog, 10, { r: 5, fill: COL.gold });
  });
  fr.g({ at: [1480, 118] }, () => {
    fr.text('存活店铺', -140, -14, { font: 'sansr', size: 22, color: '#9DA6B0' });
    fr.text(`${alive} / 100`, 55, 0, { font: 'latinm', size: 52, color: alive > 50 ? '#F2ECE1' : COL.gold });
  });

  // 10×10 微缩店铺阵列
  const bookFocus = ss(lt, 8.0, 9.2);
  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 10; col++) {
      const idx = row * 10 + col;
      const lit = SHOP_ORDER[idx] >= closed;
      const sx = 258 + col * 102, sy = 212 + row * 60;
      const dim = lit ? 1 : lerp(1, .35, bookFocus);
      shopIcon(fr, sx, sy, .92, lit, dim);
    }
  }

  // 右侧：8.0s 起聚光灯打向那 35 家亮店，升起《成功秘诀》金装书
  const bkA = ss(lt, 7.8, 8.8);
  if (bkA > 0) {
    fr.g({ at: [1520, 470 - lerp(40, 0, E.out3(bkA))], a: bkA }, () => {
      fr.glow(0, -10, 230, COL.gold, .36);
      fr.rect(-118 + 12, -165 + 16, 236, 330, { r: 10, fill: '#000', a: .42 });
      fr.rect(-118, -165, 236, 330, { r: 10, fill: '#8B2E22', color: COL.gold, w: 4 });
      fr.rect(-118, -165, 26, 330, { r: 4, fill: '#5C1B13' });
      fr.rect(-72, -110, 166, 220, { r: 4, color: COL.gold, w: 2, a: .7 });
      fr.text('成功秘诀', 12, -32, { font: 'serifh', size: 38, color: COL.gold });
      fr.text('仅 35 家幸存者合著', 12, 34, { font: 'sansr', size: 18, color: '#F3DFB6' });
    });
  }
  fr.text('数据：美国劳工统计局 BLS BED 长期均值', 1520, 775, { font: 'sansr', size: 19, color: '#8A8F99', a: ss(lt, 2.0, 3.0) });
};

/* ---------- 手机四周密布的 120+ 灰暗失败卡片（确定性布局） ---------- */
const GREY_CARDS = (() => {
  const r = rng(202612);
  const list = [];
  for (let row = -5; row <= 5; row++) {
    for (let col = -8; col <= 8; col++) {
      if (Math.abs(col) <= 1 && Math.abs(row) <= 1) continue; // 避开中央手机
      const x = col * 310 + (r() - .5) * 44;
      const y = row * 210 + (r() - .5) * 32;
      const likes = Math.floor(r() * 4);
      list.push({ x, y, likes, dead: r() > .35 });
    }
  }
  return list;
})();

/* ---------- 镜头 13：手机爆款信息流对数拉远露出沉默灰卡（84.0–98.0s） ---------- */
CH.s13_phone = function (fr, t, t0) {
  const lt = t - t0;
  fr.rect(0, 0, W, H, { fill: '#0E1016' });

  // 4.5s 起对数级拉远（scale 1.0 -> 0.30），手机变成夜海里一小块亮屏
  const zoomOut = E.io3(seg(lt, 4.5, 11.0));
  const sc = Math.exp(lerp(Math.log(1.0), Math.log(.30), zoomOut));
  const greyA = ss(lt, 4.6, 8.0);

  fr.g({ at: [960, 425], s: sc }, () => {
    // 四周密密麻麻的停更/无人问津灰卡片
    if (greyA > 0) {
      GREY_CARDS.forEach((c, idx) => {
        const ka = greyA * ss(lt, 4.6 + (idx % 12) * .12, 5.4 + (idx % 12) * .12);
        if (ka <= 0) return;
        fr.g({ at: [c.x, c.y], a: ka * .72 }, () => {
          fr.rect(-132, -84, 264, 168, { r: 12, fill: '#1C2028', color: '#2F3642', w: 2 });
          fr.rect(-108, -56, 150, 14, { r: 4, fill: '#353C47' });
          fr.rect(-108, -28, 210, 12, { r: 4, fill: '#2B313B' });
          fr.text(c.dead ? '已停更 · 0 曝光' : `${c.likes} 赞 · 无人问津`, 0, 38, { font: 'sansr', size: 22, color: '#68717D' });
        });
      });
    }

    // 中央黑色竖屏手机（在拉远时发着暖亮孤光）
    fr.glow(0, 0, 520, '#F5C46E', .28 * (1 - zoomOut * .4));
    fr.rect(-195, -365, 390, 730, { r: 38, fill: '#161920', color: '#4A5260', w: 5 });
    fr.rect(-176, -340, 352, 680, { r: 26, fill: '#F4EDE0' });
    fr.rect(-55, -328, 110, 14, { r: 7, fill: '#1D2026' }); // 听筒槽

    // 手机内丝滑上滑的 3 张金红爆款卡片
    const scroll = E.io3(seg(lt, .6, 4.2)) * 210;
    const posts = [
      { title: '辞职做副业', sub: '三个月赚 10 万', tag: '10w+ 赞' },
      { title: '零基础起号', sub: '90 天涨粉 50 万', tag: '8.6w 赞' },
      { title: '25 岁提前退休', sub: '靠这招月入过万', tag: '12w+ 赞' },
    ];
    fr.g({ clip: [-176, -304, 352, 636] }, () => {
      posts.forEach((p, idx) => {
        const py = -175 + idx * 215 - scroll;
        fr.rect(-154, py - 88, 308, 186, { r: 14, fill: '#FFFDF8', color: '#E0C795', w: 2.5 });
        fr.rect(-136, py - 68, 92, 28, { r: 6, fill: COL.redBright });
        fr.text('爆款经验', -90, py - 54, { font: 'sans', size: 15, color: '#FFFFFF' });
        fr.text(p.title, -136, py - 8, { font: 'sansh', size: 28, color: '#241C14', align: 'l' });
        fr.text(p.sub, -136, py + 32, { font: 'sans', size: 22, color: COL.red, align: 'l' });
        fr.text(`♥ ${p.tag}`, 136, py + 66, { font: 'mono', size: 17, color: '#C9442E', align: 'r' });
      });
    });
  });

  fr.rect(1380, 62, 326, 42, { r: 21, fill: '#12151C', color: '#39414F', w: 1.5, a: .92 * ss(lt, 5.5, 6.8) });
  fr.text('算法推荐 ≠ 全部样本 · 示意', 1543, 83, { font: 'sansr', size: 19, color: '#AAB4C2', a: ss(lt, 5.5, 6.8) });
};

/* ---------- 镜头 14：摆到一张图上——筛子机制图（98.0–113.0s） ---------- */
CH.s14_filter = function (fr, t, t0) {
  const lt = t - t0;
  // 左暗冷区（被筛掉的沉默大多数）vs 右暖金聚光灯区（幸存者台前）
  fr.rect(0, 0, 960, H, { fill: '#141B26' });
  fr.rect(960, 0, 960, H, { fill: '#221C16' });
  fr.glow(1420, 420, 560, '#F5C973', .22 * ss(lt, 1.5, 3.0));

  // 顶部两侧标题
  fr.text('看不见的沉默大多数', 460, 108, { font: 'sans', size: 32, color: '#8A9AB0', a: ss(lt, .3, 1.0) });
  fr.text('站在台前的幸存者', 1460, 108, { font: 'sans', size: 32, color: COL.gold, a: ss(lt, 1.5, 2.5) });

  // 中央铁灰“筛选之墙”（留 3 道窄缝）
  const wallX = 944, wallW = 34;
  [[140, 210], [390, 235], [665, 145]].forEach(([wy, wh]) => {
    fr.rect(wallX, wy, wallW, wh, { r: 6, fill: '#4A5563', color: '#242B33', w: 3 });
  });
  fr.rect(860, 72, 200, 44, { r: 8, fill: '#2B333E', color: '#7F8D9E', w: 2 });
  fr.text('筛选机制', 960, 94, { font: 'sans', size: 22, color: '#E2E9F0' });

  // 左侧：4 组被挡在墙后的人/物（虚线飞机、虚线猫、熄灯小店、停更灰卡）
  const leftA = ss(lt, .5, 1.4);
  const bump = Math.sin(lt * 1.8) * 10;
  if (leftA > 0) {
    fr.g({ at: [320 + bump, 240], rot: Math.PI / 2, s: .32, a: leftA * .9 }, () => CH.bomberTop(fr, 0, 0, 1.0, { ghost: true, lineColor: '#7B8CA3', w: 4 }));
    CH.catFlat(fr, 620 - bump * .6, 260, 1.15, { pose: 'ghost', a: leftA * .9 });
    shopIcon(fr, 340, 520, 1.5, false, leftA * .9);
    fr.g({ at: [620, 520], a: leftA * .9 }, () => {
      fr.rect(-95, -58, 190, 116, { r: 10, fill: '#1D2430', color: '#455163', w: 2.5 });
      fr.text('已停更 · 0 赞', 0, 0, { font: 'sansr', size: 22, color: '#8A97A8' });
    });
    // 撞墙挡回红色箭头
    [350, 625].forEach(yy => fr.line(760, yy, 910, yy, { w: 4, color: COL.redBright, dash: [10, 8], a: leftA * .85 }));
    fr.text('被筛掉 / 没发出声音', 460, 745, { font: 'sans', size: 26, color: COL.redBright, a: ss(lt, 7.5, 8.8) });
  }

  // 右侧：少数穿过窄缝到台前的幸存者 + 金色麦克风
  const rightA = ss(lt, 2.2, 3.6);
  if (rightA > 0) {
    fr.g({ at: [1280, 260], rot: Math.PI / 2, s: .34, a: rightA }, () => CH.bomberTop(fr, 0, 0, 1.0, { holeReveal: 10 }));
    CH.catFlat(fr, 1610, 265, 1.2, { pose: 'walk', phase: lt * .8, a: rightA });
    shopIcon(fr, 1280, 515, 1.5, true, rightA);
    fr.g({ at: [1600, 515], a: rightA }, () => {
      fr.rect(-95, -58, 190, 116, { r: 10, fill: '#F7EFE0', color: COL.gold, w: 3 });
      fr.text('10w+ 爆款', 0, 0, { font: 'sans', size: 24, color: COL.red });
    });
    // 金色大麦克风（拿走全部麦克风）
    const micA = ss(lt, 4.2, 5.2);
    fr.g({ at: [1450, 710], a: micA }, () => {
      fr.glow(0, -10, 110, COL.gold, .4);
      fr.rect(-18, -46, 36, 54, { r: 18, fill: COL.gold });
      fr.line(-28, -14, -28, 10, { w: 4, color: COL.gold });
      fr.line(28, -14, 28, 10, { w: 4, color: COL.gold });
      fr.arc(0, 10, 28, 0, Math.PI, { color: COL.gold, w: 4 });
      fr.line(0, 38, 0, 62, { w: 4, color: COL.gold });
      fr.line(-22, 62, 22, 62, { w: 4, color: COL.gold });
      fr.text('全部音量', 105, 8, { font: 'sans', size: 24, color: COL.gold });
    });
  }
};
})();
