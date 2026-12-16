/* 第 2 章：现代扎心三连暴击 + 昨天|明天机制天平（63.5–86.5s）
 *   s11_modern3 (63.5–76.0s)  手游抽卡 70/90 氪 ¥648 / 股票腰斩死扛补仓 / 烂关系熬 3 年
 *   s12_scale   (76.0–86.5s)  中央「昨天 | 明天」切分尺 + 沉水天平（昨天死死压垮明天）
 */
(function () {
'use strict';
const { W, H, clamp, lerp, seg, ss, E, rgba } = VK;
const CH = window.CH = window.CH || {};
const COL = CH.COL;

/* ---------- 镜头 11 (63.5–76.0s)：现代生活三大沉没成本陷阱 ---------- */
CH.s11_modern3 = function (fr, t, t0) {
  const lt = t - t0;
  CH.darkDesk(fr);
  fr.text('而今天，这个古老 BUG 正在掏空你的钱包和时间', W / 2, 92, {
    font: 'sans', size: 28, color: '#E8DCC4', track: 1.5, a: ss(lt, .1, .5),
  });

  const cw = 490, ch = 540, cy = 435;
  const cards = [
    { cx: 390,  at: .15,  end: 4.3, tag: '① 手游抽卡保底', big: '垫了 70 抽再氪 ¥648', sub: '“不拿大保底，前面就白抽了”' },
    { cx: 960,  at: 4.2,  end: 8.3, tag: '② 暴跌死扛补仓', big: '腰斩 -50% 继续加仓', sub: '“不回本，绝对不卖”' },
    { cx: 1530, at: 8.2,  end: 13., tag: '③ 消耗型烂关系', big: '熬过 3 年不敢转身', sub: '“青春都搭进去了，怎么舍得”' },
  ];

  cards.forEach((c, idx) => {
    const k = ss(lt, c.at, c.at + .5);
    if (k <= 0) return;
    const active = lt >= c.at && lt < c.end;
    const dim = lt >= c.end ? .65 : 1;

    fr.g({ at: [c.cx, cy], a: k * dim }, () => {
      fr.rect(-cw / 2, -ch / 2, cw, ch, { r: 16, fill: '#1B130F', color: active ? COL.redBright : '#5A4834', w: active ? 3.5 : 2 });
      fr.rect(-130, -ch / 2 + 26, 260, 44, { r: 8, fill: active ? COL.red : '#3B2B22' });
      fr.text(c.tag, 0, -ch / 2 + 48, { font: 'sans', size: 21, color: '#FFF6F0' });

      if (idx === 0) {
        // 抽卡进度条 70/90 → 亮金大保底虚影 + 闪烁红钮 ¥648
        const gachaK = seg(lt, .3, 3.6);
        const pulls = Math.round(lerp(62, 70, gachaK));
        fr.rect(-185, -135, 370, 86, { r: 10, fill: '#261D2E', color: '#8A6AB5', w: 2 });
        fr.text(`卡池进度：${pulls} / 90 抽`, 0, -108, { font: 'sans', size: 22, color: '#EFE4FF' });
        fr.rect(-155, -80, 310, 14, { r: 7, fill: '#150F1A' });
        fr.rect(-155, -80, 310 * (pulls / 90), 14, { r: 7, fill: COL.gold });
        // 闪烁 ¥648 按钮被按下
        const press = Math.sin(lt * 7) * .04;
        fr.g({ at: [0, 36], s: 1 + press }, () => {
          fr.glow(0, 0, 110, COL.redBright, .28);
          fr.rect(-140, -34, 280, 68, { r: 12, fill: COL.red, color: '#FFD8CC', w: 2.5 });
          fr.text('再氪一单 ¥648', 0, 0, { font: 'sansh', size: 26, color: '#FFF6F2' });
        });
      } else if (idx === 1) {
        // 跌穿 -50% K线 + 不断往下砸入红金币补仓
        fr.line(-175, -105, 175, -105, { w: 2, color: COL.gold, dash: [6, 5], a: .75 });
        fr.text('买入成本线', -120, -124, { font: 'sansm', size: 15, color: COL.gold });
        const dropK = E.out2(seg(lt, 4.4, 7.6));
        fr.poly([[-165, -105], [-75, -72], [-10, -24], [75, 45 * dropK - 18], [165, 86 * dropK]], { color: COL.redBright, w: 5.5 });
        // 堆叠 4 枚红币补仓
        const cnt = Math.round(lerp(1, 5, dropK));
        for (let m = 0; m < cnt; m++) {
          fr.ellipse(122, 72 - m * 12, 26, 8, { fill: '#FF7E66', color: '#8F2114', w: 1.5 });
        }
      } else {
        // 狂翻的 3 年日历 + 红绳把人绑在暗门前
        const yrs = Math.min(3, Math.floor(lerp(1, 3.8, seg(lt, 8.4, 11.4))));
        fr.rect(-72, -135, 144, 136, { r: 10, fill: '#EFE5D0', color: COL.red, w: 3 });
        fr.rect(-72, -135, 144, 34, { r: 10, fill: COL.red });
        fr.text('已熬过去', 0, -118, { font: 'sans', size: 16, color: '#FFF5F0' });
        fr.text(`第 ${yrs} 年`, 0, -48, { font: 'sansh', size: 42, color: COL.ink });
        fr.line(-130, 52, 130, 52, { w: 5, color: COL.redBright, dash: [8, 5] });
      }

      fr.text(c.big, 0, 152, { font: 'sansh', size: 30, color: active ? '#FFDCD4' : '#D9CCBA' });
      fr.text(c.sub, 0, 202, { font: 'sansm', size: 19, color: '#A89B8B' });
    });
  });
};

/* ---------- 镜头 12 (76.0–86.5s)：全片机制天平「昨天 | 明天」 ---------- */
CH.s12_scale = function (fr, t, t0) {
  const lt = t - t0;
  CH.darkDesk(fr);

  const waterY = 585;
  const tilt = lerp(0.02, -0.32, E.out3(seg(lt, .5, 2.6)));

  fr.line(W / 2, 74, W / 2, 795, { w: 3, color: COL.gold, dash: [12, 8], a: .82 });
  fr.rect(W / 2 - 220, 62, 185, 52, { r: 10, fill: '#4A1811', color: COL.redBright, w: 2 });
  fr.text('昨天 · 已沉没', W / 2 - 127, 88, { font: 'sans', size: 22, color: '#FFD8CE' });
  fr.rect(W / 2 + 35, 62, 185, 52, { r: 10, fill: '#263829', color: '#79B581', w: 2 });
  fr.text('明天 · 未来净值', W / 2 + 127, 88, { font: 'sans', size: 22, color: '#D7F5D9' });

  // 黄铜天平立柱
  fr.rect(W / 2 - 110, 742, 220, 24, { r: 6, fill: '#7D571D', color: COL.gold, w: 2 });
  fr.rect(W / 2 - 10, 320, 20, 422, { fill: fr.grad(W / 2 - 10, 0, W / 2 + 10, 0, [[0, '#7D571D'], [.5, COL.gold], [1, '#6E4A14']]) });
  fr.circle(W / 2, 320, 22, { fill: COL.goldHi, color: '#6E4A14', w: 3 });

  const armLen = 400;
  const lx = W / 2 - Math.cos(tilt) * armLen, ly = 320 - Math.sin(tilt) * armLen;
  const rx = W / 2 + Math.cos(tilt) * armLen, ry = 320 + Math.sin(tilt) * armLen;
  fr.line(lx, ly, rx, ry, { w: 12, color: COL.gold });
  fr.circle(lx, ly, 10, { fill: COL.goldHi });
  fr.circle(rx, ry, 10, { fill: COL.goldHi });

  // 右盘：更好选择高高悬空
  const rPanY = ry + 175;
  fr.line(rx, ry, rx - 90, rPanY, { w: 2.5, color: COL.gold, a: .85 });
  fr.line(rx, ry, rx + 90, rPanY, { w: 2.5, color: COL.gold, a: .85 });
  fr.rect(rx - 105, rPanY, 210, 16, { r: 6, fill: COL.gold });
  fr.rect(rx - 82, rPanY - 56, 164, 52, { r: 8, fill: '#2B422F', color: '#8CC990', w: 2 });
  fr.text('更好的选择 ✓', rx, rPanY - 30, { font: 'sans', size: 20, color: '#D7F5D9' });

  // 左盘：沉进暗水里的昨日重负（88888 / 等待锚 / ¥648）
  const lPanY = ly + 175;
  fr.line(lx, ly, lx - 125, lPanY, { w: 2.5, color: COL.redBright, a: .85 });
  fr.line(lx, ly, lx + 125, lPanY, { w: 2.5, color: COL.redBright, a: .85 });
  fr.rect(lx - 140, lPanY, 280, 16, { r: 6, fill: COL.red });

  const wg = fr.grad(0, waterY, 0, H, [[0, 'rgba(16, 28, 38, .66)'], [.35, 'rgba(10, 17, 24, .88)'], [1, 'rgba(8, 10, 14, .96)']]);
  fr.rect(0, waterY, W, H - waterY, { fill: wg });
  fr.line(0, waterY, W, waterY, { w: 2.5, color: '#79A8BA', a: .68 });

  // 左盘上的三块沉重标签：88888 + 等28s + ¥648
  fr.rect(lx - 125, lPanY - 56, 120, 50, { r: 6, fill: '#4A1510', color: COL.redBright, w: 2 });
  fr.text('88888', lx - 65, lPanY - 31, { font: 'mono', size: 22, color: '#FFE4DC' });
  fr.rect(lx + 5, lPanY - 56, 120, 50, { r: 6, fill: '#4A1510', color: COL.redBright, w: 2 });
  fr.text('¥648', lx + 65, lPanY - 31, { font: 'latinm', size: 24, color: '#FFE4DC' });
  fr.rect(lx - 65, lPanY - 108, 130, 44, { r: 6, fill: '#3B1512', color: COL.redBright, w: 2 });
  fr.text('已等 28s', lx, lPanY - 86, { font: 'sans', size: 18, color: '#FFD8CE' });

  const trapA = ss(lt, 4.0, 5.0);
  if (trapA > 0) {
    fr.text('已沉没的昨天，死死压住整杆天平', lx + 10, waterY + 125, { font: 'sans', size: 24, color: '#F5B5A9', a: trapA });
    fr.text('理性，应该只看这一刻之后的得失', W / 2 + 280, 548, { font: 'sansh', size: 26, color: COL.goldHi, a: trapA });
  }
};

})();
