/* 第 2 章：生活暴击与全片统一机制图（70.0–103.0s）
 *   s13_movie  (70.0–79.5s)  电影院烂片：00:20 想走却被拴着「已付 ¥60」铁球拉回坐到 02:00
 *   s14_life3  (79.5–89.5s)  生活三格切片：已等 40 分钟公交 / 跌穿 -45% 补仓 / 流尽却不放手的沙漏
 *   s15_scale  (89.5–103.0s) 全片统一机制图：「昨天 | 明天」切分尺 + 沉水天平（昨天绑架明天）
 */
(function () {
'use strict';
const { W, H, clamp, lerp, seg, ss, E, rng, rgba, mix } = VK;
const CH = window.CH = window.CH || {};
const COL = CH.COL;

/* ---------- 镜头 13 (70.0–79.5s)：影院烂片“已付 ¥60”铁球锁脚 ---------- */
CH.s13_movie = function (fr, t, t0) {
  const lt = t - t0;
  // 极暗影院室内
  fr.rect(0, 0, W, H, { fill: fr.grad(0, 0, 0, H, [[0, '#0C0A0D'], [.6, '#181113'], [1, '#0B080A']]) });

  // 上方影院银幕（y=75..345）：闪烁噪点与“烂片”提示
  const flick = .85 + .15 * Math.sin(lt * 19);
  fr.rect(520, 72, 880, 260, { r: 8, fill: '#22262E', color: '#4A4E57', w: 4 });
  fr.rect(532, 84, 856, 236, { r: 4, fill: '#2C323B', a: flick });
  // 银幕光束投向观影人
  const beam = fr.grad(W / 2, 330, W / 2, 740, [[0, 'rgba(180, 200, 225, .14)'], [1, 'rgba(180, 200, 225, 0)']]);
  fr.rect(460, 330, 1000, 410, { fill: beam });

  // 银幕内进度条与差评标志
  fr.text('烂片进行中 · 评分 3.1', W / 2, 178, { font: 'sansh', size: 38, color: '#9DA7B5', a: .88 });
  fr.rect(620, 254, 680, 12, { r: 6, fill: '#16191F' });
  const progK = seg(lt, 0, 8.8);
  const barW = lerp(110, 680, progK); // 00:20 -> 02:00
  fr.rect(620, 254, barW, 12, { r: 6, fill: COL.redBright });
  const mins = Math.round(lerp(20, 120, progK));
  const hh = String(Math.floor(mins / 60)).padStart(2, '0');
  const mm = String(mins % 60).padStart(2, '0');
  fr.text(`${hh}:${mm} / 02:00`, 620 + barW, 288, { font: 'mono', size: 18, color: '#E8B8AF' });

  // 影院红绒座椅（居中靠左）与试图起身又被拽回的观影人剪影
  const standTry = Math.sin(clamp(seg(lt, 1.2, 3.6), 0, 1) * Math.PI); // 1.2..3.6s 起身前倾试图离开，随后被拽坐回
  const seatX = 835, floorY = 740;

  // 右侧复古时钟：00:20 飞转到 02:00
  fr.g({ at: [1580, 215], a: ss(lt, .4, 1.0) }, () => {
    fr.circle(0, 0, 72, { fill: '#1B1410', color: COL.gold, w: 3 });
    fr.circle(0, 0, 60, { color: rgba(COL.gold, .35), w: 1.5 });
    const ang = lerp(Math.PI * .3, Math.PI * 3.8, progK);
    fr.line(0, 0, Math.cos(ang - Math.PI / 2) * 48, Math.sin(ang - Math.PI / 2) * 48, { w: 3.5, color: COL.redBright });
    fr.circle(0, 0, 5, { fill: COL.goldHi });
    fr.text(`煎熬 ${mins} 分钟`, 0, 102, { font: 'sans', size: 22, color: '#E8C5B8' });
  });

  // 影院地板线
  fr.line(220, floorY, W - 220, floorY, { w: 2.5, color: '#47362D' });

  // 座椅侧影
  fr.rect(seatX - 65, floorY - 175, 28, 175, { r: 8, fill: '#6B211B', color: '#9E382F', w: 2 });
  fr.rect(seatX - 42, floorY - 78, 92, 24, { r: 6, fill: '#872A22' });
  fr.rect(seatX - 18, floorY - 54, 18, 54, { fill: '#332522' });

  // 人物剪影（前倾想走 -> 被硬拉回）
  const bodyLean = lerp(0.02, 0.36, standTry);
  const bodyY = floorY - 82 - standTry * 34;
  fr.g({ at: [seatX + 8, bodyY], rot: bodyLean }, () => {
    fr.circle(6, -112, 24, { fill: '#E8DCC6' });
    fr.path('M -18,-82 C -18,-86 24,-86 26,-82 L 32,4 L -16,4 Z', { fill: '#4A5B6E', color: '#242D38', w: 2 });
    // 双腿到脚踝
    fr.line(18, 2, 42, 74, { w: 18, color: '#2B3540' });
  });

  // 沉重铁球（刻着「已付 ¥60」）与紧绷红铁链拴住脚踝
  const ballX = seatX - 245, ballY = floorY - 52;
  const ankleX = seatX + 52 + standTry * 22, ankleY = floorY - 12 - standTry * 20;
  fr.glow(ballX, ballY, 135, COL.redBright, .28);
  // 铁链一节节扣紧
  const links = 7;
  for (let i = 0; i < links; i++) {
    const u = (i + .5) / links;
    const lx = lerp(ballX + 46, ankleX, u);
    const ly = lerp(ballY + 10, ankleY, u) + (1 - standTry) * Math.sin(u * Math.PI) * 18;
    fr.ellipse(lx, ly, 16, 8, { rot: .05, color: COL.redBright, w: 4 });
  }
  fr.circle(ballX, ballY, 54, { fill: '#3B1512', color: COL.redBright, w: 3.5 });
  fr.text('已付', ballX, ballY - 14, { font: 'sansm', size: 18, color: '#F5B5A9' });
  fr.text('¥60', ballX, ballY + 15, { font: 'latinm', size: 32, color: '#FFE8E2' });
};

/* ---------- 镜头 14 (79.5–89.5s)：生活三连切片（等车 / 套牢补仓 / 消耗型沙漏） ---------- */
CH.s14_life3 = function (fr, t, t0) {
  const lt = t - t0;
  CH.auctionDesk(fr);
  fr.text('同一个剧本，每天都在重演', W / 2, 92, { font: 'sans', size: 30, color: '#E8DCC4', track: 2, a: ss(lt, .1, .5) });

  const cw = 490, ch = 530, topY = 165;
  const panels = [
    { cx: 390,  at: .2,  tag: '① 死等公交车', big: '已等 40 分钟', sub: '舍不得走，结果又多等半小时' },
    { cx: 960,  at: 2.6, tag: '② 亏损股票死扛', big: '跌穿 -45% 补仓', sub: '只为了“回到买入价再卖”' },
    { cx: 1530, at: 5.0, tag: '③ 消耗型投入', big: '舍不得多年付出', sub: '流尽的昨天，拴住不放的明天' },
  ];

  panels.forEach((p, idx) => {
    const k = ss(lt, p.at, p.at + .55);
    const dim = idx === 0 && lt > 3.2 ? .68 : (idx === 1 && lt > 5.6 ? .68 : 1);
    const active = (idx === 0 && lt < 3.2) || (idx === 1 && lt >= 2.6 && lt < 5.6) || (idx === 2 && lt >= 5.0);
    if (k <= 0) return;

    fr.g({ at: [p.cx, topY + ch / 2], a: k * dim }, () => {
      fr.rect(-cw / 2, -ch / 2, cw, ch, { r: 16, fill: '#1C130E', color: active ? COL.redBright : '#5A4834', w: active ? 3 : 2 });
      fr.rect(-125, -ch / 2 + 26, 250, 44, { r: 8, fill: active ? COL.red : '#3B2B22' });
      fr.text(p.tag, 0, -ch / 2 + 48, { font: 'sans', size: 21, color: '#FFF6F0' });

      // 各自专属生动画法（不用通用点线替代）
      if (idx === 0) {
        // 公交站牌 + 渐长红线时钟
        fr.rect(-12, -135, 10, 210, { fill: '#7D705F' });
        fr.rect(-46, -145, 78, 52, { r: 8, fill: '#2B3A4A', color: COL.gold, w: 2 });
        fr.text('BUS', -7, -119, { font: 'mono', size: 22, color: COL.goldHi });
        const waitK = ss(lt, .4, 2.8);
        fr.circle(92, -30, 56, { fill: '#15100D', color: COL.redBright, w: 3 });
        const ang = lerp(0, Math.PI * 1.4, waitK);
        fr.arc(92, -30, 40, -Math.PI / 2, -Math.PI / 2 + ang, { color: COL.redBright, w: 8 });
        fr.text(`${Math.round(lerp(10, 40, waitK))}m`, 92, -30, { font: 'latinm', size: 26, color: '#FFD8CE' });
      } else if (idx === 1) {
        // 红色跌穿 K 线 + 不断往下砸红币补仓
        fr.line(-175, -90, 175, -90, { w: 2, color: COL.gold, dash: [6, 5], a: .7 });
        fr.text('成本线', -135, -108, { font: 'sansm', size: 15, color: COL.gold });
        const dropK = E.out2(seg(lt, 2.8, 5.2));
        fr.poly([[-165, -90], [-75, -55], [-10, -15], [75, 45 * dropK - 15], [165, 80 * dropK]], { color: COL.redBright, w: 5 });
        CH.coinStack(fr, 115, 75, Math.round(lerp(1, 5, dropK)), { rx: 28, ry: 8, step: 8, overAt: 0, seed: 801 });
      } else {
        // 底部积红砂的复古沙漏 + 红绳绕腕
        const sandK = ss(lt, 5.2, 8.2);
        fr.path('M -58,-135 L 58,-135 L 12,-32 L 58,72 L -58,72 L -12,-32 Z', { fill: 'rgba(228,218,194,.12)', color: COL.gold, w: 3 });
        fr.path(`M -42,70 L 42,70 L ${lerp(6, 22, sandK)},${lerp(70, 26, sandK)} L ${-lerp(6, 22, sandK)},${lerp(70, 26, sandK)} Z`, { fill: COL.redBright, a: .85 });
        fr.line(-120, 56, 120, 56, { w: 4, color: COL.redBright, dash: [8, 5] });
      }

      fr.text(p.big, 0, 148, { font: 'sansh', size: 34, color: active ? '#FFDCD4' : '#D9CCBA' });
      fr.text(p.sub, 0, 198, { font: 'sansm', size: 19, color: '#A89B8B' });
    });
  });
};

/* ---------- 镜头 15 (89.5–103.0s)：全片统一机制图「昨天 | 明天」沉水天平 ---------- */
CH.s15_scale = function (fr, t, t0) {
  const lt = t - t0;
  CH.auctionDesk(fr);

  const waterY = 585;
  const tilt = lerp(0.02, -0.32, E.out3(seg(lt, .6, 2.8))); // 左侧越来越重下沉！

  // 中央「昨天 | 明天」鎏金垂直切分尺
  fr.line(W / 2, 74, W / 2, 795, { w: 3, color: COL.gold, dash: [12, 8], a: .82 });
  fr.rect(W / 2 - 220, 62, 185, 52, { r: 10, fill: '#4A1811', color: COL.redBright, w: 2 });
  fr.text('昨天 · 已花掉', W / 2 - 127, 88, { font: 'sans', size: 22, color: '#FFD8CE' });
  fr.rect(W / 2 + 35, 62, 185, 52, { r: 10, fill: '#263829', color: '#79B581', w: 2 });
  fr.text('明天 · 未来净值', W / 2 + 127, 88, { font: 'sans', size: 22, color: '#D7F5D9' });

  // 黄铜天平底座与立柱
  fr.rect(W / 2 - 110, 742, 220, 24, { r: 6, fill: '#7D571D', color: COL.gold, w: 2 });
  fr.rect(W / 2 - 10, 320, 20, 422, { fill: fr.grad(W / 2 - 10, 0, W / 2 + 10, 0, [[0, '#7D571D'], [.5, COL.gold], [1, '#6E4A14']]) });
  fr.circle(W / 2, 320, 22, { fill: COL.goldHi, color: '#6E4A14', w: 3 });

  // 倾斜横梁与左右吊盘精确坐标
  const armLen = 400;
  const lx = W / 2 - Math.cos(tilt) * armLen, ly = 320 - Math.sin(tilt) * armLen;
  const rx = W / 2 + Math.cos(tilt) * armLen, ry = 320 + Math.sin(tilt) * armLen;
  fr.line(lx, ly, rx, ry, { w: 12, color: COL.gold });
  fr.circle(lx, ly, 10, { fill: COL.goldHi });
  fr.circle(rx, ry, 10, { fill: COL.goldHi });

  // 右盘：未来净收益（高高悬空、轻盈却被压制）
  const rPanY = ry + 175;
  fr.line(rx, ry, rx - 90, rPanY, { w: 2.5, color: COL.gold, a: .85 });
  fr.line(rx, ry, rx + 90, rPanY, { w: 2.5, color: COL.gold, a: .85 });
  fr.rect(rx - 105, rPanY, 210, 16, { r: 6, fill: COL.gold });
  fr.rect(rx - 80, rPanY - 56, 160, 52, { r: 8, fill: '#2B422F', color: '#8CC990', w: 2 });
  fr.text('更好的选择 ✓', rx, rPanY - 30, { font: 'sans', size: 20, color: '#D7F5D9' });

  // 左盘：沉进暗水里的“昨日重负”（$1 拍卖币 + $100 滑雪票 + ¥60 电影铁球）
  const lPanY = ly + 175; // 随倾斜向下沉进水线之下！
  fr.line(lx, ly, lx - 115, lPanY, { w: 2.5, color: COL.redBright, a: .85 });
  fr.line(lx, ly, lx + 115, lPanY, { w: 2.5, color: COL.redBright, a: .85 });
  fr.rect(lx - 135, lPanY, 270, 16, { r: 6, fill: COL.red });

  // 满屏沉没暗水层
  const wg = fr.grad(0, waterY, 0, H, [[0, 'rgba(16, 28, 38, .66)'], [.35, 'rgba(10, 17, 24, .88)'], [1, 'rgba(8, 10, 14, .96)']]);
  fr.rect(0, waterY, W, H - waterY, { fill: wg });
  fr.line(0, waterY, W, waterY, { w: 2.5, color: '#79A8BA', a: .68 });

  // 左盘上堆叠的四集/本片道具集合
  CH.coinStack(fr, lx - 58, lPanY - 2, 8, { rx: 34, ry: 9, step: 9, overAt: 0, seed: 901 });
  fr.rect(lx + 4, lPanY - 56, 112, 52, { r: 6, fill: '#4A1811', color: COL.redBright, w: 2 });
  fr.text('$100 票', lx + 60, lPanY - 30, { font: 'sans', size: 18, color: '#FFD8CE' });
  fr.circle(lx + 8, lPanY - 82, 26, { fill: '#3B1512', color: COL.redBright, w: 2.5 });
  fr.text('¥60', lx + 8, lPanY - 82, { font: 'latinm', size: 18, color: '#FFE8E2' });

  // 后半段醒目红色警报弧线：昨天绑架了明天
  const trapA = ss(lt, 5.2, 6.2);
  if (trapA > 0) {
    const pulse = .6 + .4 * Math.sin(lt * 6);
    fr.glow(lx, lPanY - 30, 180, COL.redBright, .28 * pulse * trapA);
    fr.text('沉没成本拽住整杆天平', lx - 20, waterY + 115, { font: 'sans', size: 24, color: '#F5B5A9', a: trapA });
    fr.text('昨天不该绑架明天', W / 2 + 230, 560, { font: 'sansh', size: 30, color: COL.goldHi, a: trapA });
  }
};

})();
