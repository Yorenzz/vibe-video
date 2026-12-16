/* 第 1 章：2018《Science》老鼠美食街实验（36.5–63.5s）
 *   s8_maze (36.5–46.5s)  俯拍木质四餐厅迷宫：白色小实验鼠跑入等 28 秒餐厅 vs 隔壁 5 秒
 *   s9_wait (46.5–56.0s)  近景对比：老鼠尾拴红锚不走 + 小鼠/大鼠/人类三柱同款死等率曲线
 *   s10_bug (56.0–63.5s)  机制定性纸卡：这是刻在哺乳动物基因里的出厂 BUG
 */
(function () {
'use strict';
const { W, H, clamp, lerp, seg, ss, E, rgba, mix } = VK;
const CH = window.CH = window.CH || {};
const COL = CH.COL;

/** 绘制可爱清晰的白色实验鼠（朝向 angle 弧度，圆耳、粉鼻、小眼、弯尾） */
function labMouse(fr, cx, cy, angle = 0, s = 1, o = {}) {
  fr.g({ at: [cx, cy], rot: angle, s }, () => {
    // 投影
    fr.ellipse(2, 6, 34, 20, { fill: '#080503', a: .34 });
    // 长细粉红尾巴（可微摆）
    const wag = o.wag || 0;
    fr.path(`M -28,0 Q -54,${-12 + wag} -74,${6 - wag}`, { color: '#EAA7A0', w: 4.5 });
    // 椭圆毛茸白躯干
    fr.ellipse(-4, 0, 28, 18, { fill: '#F4EDE0', color: '#C7BA9E', w: 2 });
    // 尖圆小头与粉红鼻尖
    fr.ellipse(24, 0, 15, 12, { fill: '#FAF4E8', color: '#C7BA9E', w: 1.8 });
    fr.circle(39, 0, 4.2, { fill: '#EE827C' });
    // 两只圆圆粉色大耳
    fr.circle(16, -12, 8.5, { fill: '#F2D2CE', color: '#C7BA9E', w: 1.6 });
    fr.circle(16, 12, 8.5, { fill: '#F2D2CE', color: '#C7BA9E', w: 1.6 });
    // 乌黑小眼珠
    fr.circle(28, -5.5, 2.5, { fill: '#221B17' });
    fr.circle(28, 5.5, 2.5, { fill: '#221B17' });
  });
}

/* ---------- 镜头 8 (36.5–46.5s)：俯拍《Science》四餐厅迷宫 ---------- */
CH.s8_maze = function (fr, t, t0) {
  const lt = t - t0;
  CH.darkDesk(fr);

  fr.text('2018 · 《Science》· 明尼苏达大学', 110, 88, { font: 'sans', size: 26, color: COL.gold, align: 'l', a: ss(lt, .1, .5), shadow: .5 });
  fr.text('Restaurant Row 动物经济学实验', 1810, 88, { font: 'mono', size: 17, color: '#9E8D78', align: 'r', a: ss(lt, .2, .6) });

  // 居中俯拍木质方形回字赛道迷宫 (cy=430, 边长 540)
  const mx = W / 2, my = 445;
  fr.g({ at: [mx, my] }, () => {
    // 外墙木框
    fr.rect(-290, -290, 580, 580, { r: 22, fill: '#2D1D14', color: '#8A6741', w: 6 });
    // 回字走廊轨道
    fr.rect(-235, -235, 470, 470, { r: 12, fill: '#473121', color: '#705234', w: 3 });
    // 中央实心天井岛（写实验名）
    fr.rect(-140, -140, 280, 280, { r: 16, fill: '#1B120C', color: '#6E553A', w: 3 });
    fr.text('老鼠美食街', 0, -24, { font: 'serifh', size: 32, color: COL.gold });
    fr.text('四家不同口味餐厅', 0, 22, { font: 'sansm', size: 18, color: '#B5A68E' });

    // 四角四家餐厅隔间 + 等候时间标牌
    const stalls = [
      { x: -335, y: -235, nm: '① 巧克力味', wait: '需等 28 秒', col: COL.redBright, bg: '#4E1912', hi: true },
      { x:  335, y: -235, nm: '② 香蕉味',   wait: '仅需 5 秒',  col: '#79C482',     bg: '#213B26', hi: false },
      { x: -335, y:  235, nm: '③ 葡萄味',   wait: '需等 18 秒', col: COL.gold,      bg: '#2E2216', hi: false },
      { x:  335, y:  235, nm: '④ 原味粮',   wait: '需等 12 秒', col: COL.gold,      bg: '#2E2216', hi: false },
    ];
    stalls.forEach((st, i) => {
      const a = ss(lt, .3 + i * .25, .8 + i * .25);
      fr.g({ at: [st.x, st.y], a }, () => {
        fr.rect(-125, -48, 250, 96, { r: 12, fill: st.bg, color: st.col, w: st.hi ? 3.5 : 2 });
        fr.text(st.nm, 0, -18, { font: 'sans', size: 22, color: '#FFF6E8' });
        fr.text(st.wait, 0, 20, { font: 'sansh', size: 22, color: st.col });
      });
    });

    // 小白鼠沿着走廊跑进左上①巧克力餐厅门口（0..4.5s 跑动，然后停住蹲等）
    const runK = E.io3(seg(lt, .8, 4.4));
    const mouseX = lerp(0, -188, runK);
    const mouseY = runK < .5 ? lerp(188, 188, runK * 2) : lerp(188, -188, (runK - .5) * 2);
    const mAng = runK < .48 ? Math.PI : -Math.PI / 2;
    labMouse(fr, mouseX, mouseY, mAng, 1.05, { wag: Math.sin(lt * 12) * 5 });

    // 左上餐厅门口 28s 红色等待环（置在走廊拐角上方，不压通道边框）
    if (lt > 4.2) {
      const wa = ss(lt, 4.2, 4.8);
      fr.circle(-188, -242, 20, { fill: '#4A1510', color: COL.redBright, w: 2.5, a: wa });
      fr.text('28s', -188, -242, { font: 'mono', size: 14, color: '#FFE4DC', a: wa });
    }
  });
};

/* ---------- 镜头 9 (46.5–56.0s)：近景蹲等红锚 + 小鼠/大鼠/人类同款数据对比 ---------- */
CH.s9_wait = function (fr, t, t0) {
  const lt = t - t0;
  CH.darkDesk(fr);

  // 左半区：巧克力餐厅等待实景特写（x=120..890）
  fr.rect(110, 125, 780, 625, { r: 16, fill: '#221510', color: '#5A4430', w: 2.5 });
  fr.text('① 巧克力餐厅等待区', 500, 175, { font: 'sans', size: 26, color: COL.gold });

  // 红锚桩 + 拴住鼠尾的红线（已等 15 秒）
  const waited = Math.round(lerp(10, 22, seg(lt, 0, 7)));
  fr.circle(250, 480, 44, { fill: '#4A1510', color: COL.redBright, w: 3 });
  fr.text(`已等`, 250, 466, { font: 'sansm', size: 16, color: '#F0B6AB' });
  fr.text(`${waited}s`, 250, 495, { font: 'mono', size: 24, color: '#FFE8E2' });

  // 小白鼠面对美食门框，死等不转身
  const tug = Math.sin(lt * 5) * 3;
  fr.line(294, 480, 470, 480, { w: 4.5, color: COL.redBright, dash: [8, 6] });
  labMouse(fr, 530 + tug, 480, 0, 1.55, { wag: Math.sin(lt * 8) * 3 });
  fr.rect(655, 425, 165, 110, { r: 10, fill: '#362319', color: COL.goldDark, w: 2.5 });
  fr.text('出粮口', 737, 465, { font: 'sans', size: 20, color: '#D4C5AC' });
  fr.text('仍要等...', 737, 498, { font: 'mono', size: 18, color: COL.redBright });

  // 右下诱惑提示：隔壁仅需 5 秒，老鼠就是不走
  fr.rect(240, 625, 520, 74, { r: 10, fill: '#1C2E20', color: '#79C482', w: 2 });
  fr.text('隔壁香蕉餐厅仅需 5 秒 →  它却死等不走！', 500, 662, { font: 'sans', size: 22, color: '#D7F5D9' });

  // 右半区（lt=1.8s 展开）：小鼠 / 大鼠 / 人类 三物种一致“已等越久越不放弃”
  const cA = ss(lt, 1.5, 2.2);
  if (cA > 0) {
    fr.g({ at: [1375, 435], a: cA }, () => {
      fr.rect(-420, -310, 840, 620, { r: 16, fill: '#1B130F', color: COL.goldDark, w: 2.5 });
      fr.text('《Science》三物种对照：已等待越久，越死扛不放', 0, -258, { font: 'sans', size: 23, color: COL.goldHi });

      const sp = [
        { x: -240, lb: '小鼠', sub: 'Mice',   h0: 145, h1: 270 },
        { x:    0, lb: '大鼠', sub: 'Rats',   h0: 140, h1: 265 },
        { x:  240, lb: '人类', sub: 'Humans', h0: 150, h1: 280 },
      ];
      const base = 175;
      fr.line(-340, base, 340, base, { w: 2.5, color: '#6E5B48' });
      const grow = E.out3(seg(lt, 2.0, 4.2));
      sp.forEach(s => {
        // 刚进门时容易放弃 vs 等久后极度死扛（坚持率飙升柱）
        fr.rect(s.x - 58, base - s.h0 * grow, 48, s.h0 * grow, { r: 5, fill: '#6E6354' });
        fr.rect(s.x + 10, base - s.h1 * grow, 48, s.h1 * grow, { r: 5, fill: COL.redBright, glow: 8, glowColor: COL.redBright });
        fr.text(s.lb, s.x, base + 34, { font: 'sansh', size: 24, color: '#F5EDE0' });
        fr.text(s.sub, s.x, base + 64, { font: 'mono', size: 15, color: '#9E8E78' });
      });

      // 图例
      fr.rect(-230, -206, 18, 18, { r: 4, fill: '#6E6354' });
      fr.text('刚排队时', -202, -197, { font: 'sansm', size: 18, color: '#B5A68E', align: 'l' });
      fr.rect(10, -206, 18, 18, { r: 4, fill: COL.redBright });
      fr.text('已等很久后（死扛到底）', 38, -197, { font: 'sans', size: 18, color: '#FFD8CE', align: 'l' });
    });
  }
};

/* ---------- 镜头 10 (56.0–63.5s)：倾斜机制纸卡 —— 刻在基因里的 BUG ---------- */
CH.s10_bug = function (fr, t, t0) {
  const lt = t - t0;
  CH.darkDesk(fr);
  const k = E.out3(seg(lt, 0, .65)), sc = lerp(.92, 1.0, k), cardA = ss(lt, 0, .45);
  fr.g({ at: [W / 2, 435], rot: -0.02, s: sc, a: cardA }, () => {
    fr.rect(-560 + 14, -265 + 18, 1120, 530, { r: 10, fill: '#0F0A07', a: .48 });
    fr.rect(-560, -265, 1120, 530, { r: 8, fill: '#DFD4BA', color: '#B4A482', w: 3 });
    for (let y = -150; y <= 190; y += 68) fr.line(-500, y, 500, y, { w: 1.5, color: '#BFB193', a: .55 });
    fr.text('RULE 02 · 协和谬误 · Sweis et al. (2018)', 0, -205, { font: 'mono', size: 20, color: '#7A684D', track: 3 });

    // 左：巴林 88888 赌注 + 右：老鼠等待锚
    fr.g({ at: [-185, -108] }, () => {
      fr.rect(-105, -34, 210, 68, { r: 8, fill: '#3B1410', color: COL.red, w: 2.5 });
      fr.text('88888 · £2万→£8亿', 0, 0, { font: 'sans', size: 20, color: '#FFE4DC' });
      fr.text('金融交易员', 0, 54, { font: 'sansm', size: 20, color: '#7D3226' });
    });
    fr.text('≡', 0, -108, { font: 'sansh', size: 44, color: '#8A7656' });
    fr.g({ at: [185, -108] }, () => {
      fr.rect(-105, -34, 210, 68, { r: 8, fill: '#2B323A', color: COL.gold, w: 2.5 });
      fr.text('美食街 · 死等不走', 0, 0, { font: 'sans', size: 20, color: COL.goldHi });
      fr.text('动物本能', 0, 54, { font: 'sansm', size: 20, color: '#4A5745' });
    });

    fr.text('已经花掉、收不回来的成本，', 0, 38, { font: 'serif', size: 50, color: '#2B2219', track: 3, a: ss(lt, .35, .9) });
    fr.text('叫沉没成本 —— 刻在基因里的 BUG', 0, 124, { font: 'serifh', size: 48, color: '#B53826', track: 3, a: ss(lt, .7, 1.2) });
  });
};

})();
