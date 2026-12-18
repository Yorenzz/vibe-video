/* ch2_commerce.js — 第 2 章：顶级商业收割（51.11–76.62s）
 * s13: 锚连向三大商业战场 | s14: 2010乔布斯巨幕 $999 | s15: 砸碎变 $499
 * s16: 1998超市货架+限购12罐 | s17: 3.3罐 vs 7.0罐 | s18: 划线原价 / 天价菜单 / 谈薪
 */
(function (G) {
'use strict';
const { W, H, clamp, lerp, ss, E, rng, rgba } = G.VK;
const CH = G.CH;
const COL = CH.COL;

/* s13 (51.11 - 55.36s): 锚连向三大商业收割战场 */
CH.s13 = function (fr, t, t0) {
  CH.darkDesk(fr, 1);
  const lt = t - t0;
  const k = ss(lt, 0, 0.70, E.o3);

  fr.text('COMMERCIAL ANCHORING · 最狠的商业定价术', W / 2, 92, {
    font: 'mono', size: 17, color: COL.gold, track: 2.8, a: k,
  });

  CH.bronzeAnchor(fr, W / 2, 250, 0.68, { a: k });

  const targets = [
    { x: 390, tag: '01 · KEYNOTE', title: '科技发布会', sub: '先抛高锚再降价' },
    { x: 960, tag: '02 · RETAIL',  title: '超市限购牌', sub: '用限购数字抬销量' },
    { x: 1530, tag: '03 · PRICING', title: '日常消费锚', sub: '划线原价 / 菜单诱饵' },
  ];
  targets.forEach((tg, i) => {
    const tk = clamp((lt - 0.35 - i * 0.45) * 2.2);
    if (tk <= 0.01) return;
    fr.line(W / 2, 345, lerp(W / 2, tg.x, tk), lerp(345, 455, tk), { color: COL.goldDark, w: 3, dash: [8, 6], a: tk * 0.8 });
    fr.g({ at: [tg.x, 565 + lerp(28, 0, tk)], a: tk }, () => {
      CH.parchmentCard(fr, -220, -105, 440, 210);
      fr.text(tg.tag, 0, -56, { font: 'mono', size: 15, color: '#7D5E2A', track: 2 });
      fr.text(tg.title, 0, -6, { font: 'sansh', size: 32, color: COL.ink });
      fr.text(tg.sub, 0, 48, { font: 'sansm', size: 21, color: '#5E503F' });
    });
  });
};

/* s14 (55.36 - 59.61s): 2010 年 1 月 27 日 乔布斯初代 iPad 发布会 $999 巨幕高锚 */
CH.s14 = function (fr, t, t0) {
  CH.darkDesk(fr, 1);
  const lt = t - t0;
  const scrK = ss(lt, 0, 0.50, E.o3);
  const numK = ss(lt, 0.65, 1.35, E.o3);

  fr.text('2010.01.27 · SAN FRANCISCO · APPLE SPECIAL EVENT', W / 2, 86, {
    font: 'mono', size: 16, color: '#9D8E75', track: 2.5, a: scrK,
  });

  // 暗黑发布会巨幕框架 + 顶部冷光聚光
  fr.g({ at: [W / 2, 430], a: scrK }, () => {
    fr.rect(-640, -280, 1280, 560, { r: 16, fill: '#0A0D14', color: '#454C59', w: 4 });
    fr.rect(-612, -252, 1224, 504, {
      r: 10,
      fill: fr.rgrad(0, -20, 40, 650, [[0, '#1C2536', 1], [1, '#06080D', 1]]),
      color: '#2B3342',
      w: 1.5,
    });
    // 银白高冷锚定数字 $999
    if (numK > 0.02) {
      fr.text('“业界猜测初代 iPad 售价将高达……”', 0, -148, { font: 'sansm', size: 24, color: '#9EB0C7', a: numK });
      fr.text('$999', 0, 12, {
        font: 'mono',
        size: 148,
        color: '#EEF6FF',
        glow: 22,
        glowColor: '#7CB8FF',
        s: lerp(1.18, 1, numK),
        a: numK,
      });
      CH.priceTag(fr, 0, 178, '全场倒吸一口凉气', '心理高锚已重重落下', {
        w: 330, h: 72, tone: 'dull', priceSize: 21, a: ss(lt, 1.5, 2.2),
      });
    }
  });
};

/* s15 (59.61 - 63.86s): 59.75s 闪白砸碎 $999，露出璀璨鎏金 $499 */
CH.s15 = function (fr, t, t0) {
  CH.darkDesk(fr, 1);
  const lt = t - t0;
  const smashK = ss(lt, 0.14, 1.15, E.o3); // 59.75s 碎裂飞散
  const revealK = ss(lt, 0.25, 0.85, E.o3);
  const shake = lt >= 0.14 && lt < 0.42 ? Math.sin((lt - 0.14) * 70) * 8 * (1 - (lt - 0.14) / 0.28) : 0;

  fr.g({ at: [W / 2 + shake, 430 + shake * 0.5] }, () => {
    fr.rect(-640, -280, 1280, 560, { r: 16, fill: '#0A0D14', color: COL.goldDark, w: 4 });
    fr.rect(-612, -252, 1224, 504, {
      r: 10,
      fill: fr.rgrad(0, 0, 30, 620, [[0, '#2B2012', 1], [1, '#080709', 1]]),
      color: '#4F3C20',
      w: 1.5,
    });

    // $999 确定性碎片向外飞溅消散
    const shardA = 1 - smashK;
    if (shardA > 0.02) {
      const r = rng(20100127);
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2 + (r() - 0.5) * 0.35;
        const dist = lerp(40, 460 + r() * 140, smashK);
        const sx = Math.cos(ang) * dist;
        const sy = Math.sin(ang) * dist * 0.6;
        fr.g({ at: [sx, sy], rot: smashK * (r() - 0.5) * 4, a: shardA }, () => {
          fr.poly([[-24, -14], [28, -8], [14, 20], [-18, 12]], { fill: '#DDF0FF', color: '#7BB6F0', w: 1.5 });
        });
      }
    }

    // 鎏金 $499 强势落定
    fr.glow(0, -10, 320, COL.gold, 0.30 * revealK);
    fr.text('NOT $999  ·  BUT JUST', 0, -155, { font: 'mono', size: 21, color: '#D7B97E', track: 3.5, a: revealK });
    const goldGrad = [[0, '#FFF5D6'], [0.45, '#F2C35B'], [1, '#B37A22']];
    fr.text('$499', 0, -8, {
      font: 'mono', size: 156, grad: goldGrad, glow: 22, glowColor: COL.gold, a: revealK,
    });

    fr.rect(-310, 134, 620, 74, { r: 10, fill: '#2B1610', color: COL.redBright, w: 2.4, a: ss(lt, 0.75, 1.35) });
    fr.text('先挂 $999 高锚 → 实际 $499 瞬间觉得血赚！', 0, 171, {
      font: 'sansh', size: 24, color: '#FFF0EC', a: ss(lt, 0.75, 1.35),
    });
  });
};

/* s16 (63.86 - 68.12s): 1998 超市木质货架 + 12罐红白浓汤 + 65.00s 插立牌限购12罐 */
CH.s16 = function (fr, t, t0) {
  CH.darkDesk(fr, 1);
  const lt = t - t0;
  const inK = ss(lt, 0, 0.50, E.o3);
  const signK = ss(lt, 1.12, 1.55, E.o3); // 65.00s 朱红牌啪地插上

  fr.text('1998 · 《JOURNAL OF MARKETING RESEARCH》 · 实地超市实验', W / 2, 86, {
    font: 'mono', size: 17, color: COL.gold, track: 2.2, a: inK,
  });

  // 超市胡桃木双层货架（整齐陈列 12 罐浓汤）
  fr.g({ at: [W / 2, 445], a: inK }, () => {
    fr.rect(-620, -285, 1240, 560, { r: 14, fill: '#1A110C', color: '#5A3E24', w: 3 });
    // 两层木板
    [-20, 215].forEach(sy => {
      fr.rect(-580, sy, 1160, 22, { r: 4, fill: '#5E3D22', color: '#2B190B', w: 2 });
    });
    // 上下两排各 6 罐浓汤
    for (let row = 0; row < 2; row++) {
      const cy = row === 0 ? -78 : 156;
      for (let col = 0; col < 6; col++) {
        const cx = lerp(-435, 435, col / 5);
        CH.soupCan(fr, cx, cy, 1.05);
      }
    }

    // 朱红抢眼立牌「每人限购 12 罐」啪地弹入中央前沿
    if (signK > 0.02) {
      fr.g({ at: [0, lerp(-140, 12, signK)], s: lerp(1.3, 1.0, signK), a: signK }, () => {
        fr.rect(-235, -78, 470, 156, { r: 12, fill: '#3B0E0A', color: COL.redBright, w: 4, glow: 22, glowColor: COL.red });
        fr.text('SPECIAL OFFER · $0.79 / 罐', 0, -42, { font: 'mono', size: 16, color: '#FFB8AC', track: 2 });
        fr.text('每人限购 12 罐！', 0, 16, { font: 'sansh', size: 46, color: '#FFF4EE', track: 2 });
      });
    }
  });
};

/* s17 (68.12 - 72.37s): 3.3 罐 vs 7.0 罐 真实堆叠视觉对照 */
CH.s17 = function (fr, t, t0) {
  CH.darkDesk(fr, 1);
  const lt = t - t0;
  const k1 = ss(lt, 0.05, 0.55, E.o3);
  const k2 = ss(lt, 0.65, 1.25, E.o3);

  fr.text('同一款 $0.79 浓汤，仅仅多了一句“限购 12 罐”', W / 2, 92, {
    font: 'sansh', size: 32, color: COL.goldHi, track: 2, a: k1,
  });

  // 左卡：无限购对照组 3.3 罐
  fr.g({ at: [535, 442], a: k1 }, () => {
    CH.parchmentCard(fr, -310, -245, 620, 490);
    fr.text('对照组：不限购', 0, -186, { font: 'sansh', size: 28, color: COL.ink });
    fr.line(-220, -150, 220, -150, { color: '#A3947A', w: 1.5 });
    for (let i = 0; i < 3; i++) CH.soupCan(fr, -110 + i * 95, -20, 0.92);
    // 第4罐虚线示意 0.3
    CH.soupCan(fr, 175, -20, 0.92, { a: 0.35 });
    CH.priceTag(fr, 0, 138, '人均实际购买', '3.3 罐', { w: 260, h: 86, tone: 'dull', priceSize: 34 });
  });

  // 右卡：限购12罐实验组 7.0 罐
  fr.g({ at: [1385, 442], a: k2 }, () => {
    CH.parchmentCard(fr, -310, -245, 620, 490);
    fr.text('实验组：牌子写「每人限购 12 罐」', 0, -186, { font: 'sansh', size: 26, color: COL.redDeep });
    fr.line(-240, -150, 240, -150, { color: '#A3947A', w: 1.5 });
    // 上下错落放满 7 罐！
    for (let i = 0; i < 4; i++) CH.soupCan(fr, -145 + i * 96, -54, 0.78);
    for (let i = 0; i < 3; i++) CH.soupCan(fr, -96 + i * 96, 36, 0.78);
    CH.priceTag(fr, 0, 148, '人均狂买（销量 +112%）', '7.0 罐！', { w: 290, h: 86, tone: 'red', priceSize: 34 });
  });

  fr.text('Wansink, Kent & Hoch (1998), Journal of Marketing Research', W / 2, 742, {
    font: 'mono', size: 16, color: '#B3A186', track: 1.5, a: k2,
  });
};

/* s18 (72.37 - 76.62s): 日常三联收割 —— 划线原价 / 天价菜单 / 谈薪首锚 */
CH.s18 = function (fr, t, t0) {
  CH.darkDesk(fr, 1);
  const lt = t - t0;

  fr.text('你的钱包，每天都在被这样“下锚”', W / 2, 92, { font: 'sansh', size: 34, color: COL.goldHi, track: 2 });

  // 卡 1：电商划线原价
  const k1 = ss(lt, 0.05, 0.50, E.o3);
  if (k1 > 0.01) {
    fr.g({ at: [360, 440 + lerp(28, 0, k1)], a: k1 }, () => {
      CH.parchmentCard(fr, -240, -240, 480, 480);
      fr.text('01 · 电商划线价', 0, -176, { font: 'sansh', size: 27, color: COL.ink });
      fr.rect(-175, -108, 350, 96, { r: 8, fill: '#2B241D', color: '#7D6D58', w: 1.5 });
      fr.text('日常原价 ¥1999', 0, -60, { font: 'mono', size: 32, color: '#B5AAA0' });
      fr.line(-140, -48, 140, -72, { color: COL.redBright, w: 5 });
      CH.priceTag(fr, 0, 58, '限时抢购价', '¥299', { w: 280, h: 92, tone: 'red', priceSize: 42 });
      fr.text('用虚拟高锚衬托“捡大漏”', 0, 178, { font: 'sansm', size: 20, color: '#5E5140' });
    });
  }

  // 卡 2：餐厅菜单天价招牌菜
  const k2 = ss(lt, 1.05, 1.50, E.o3);
  if (k2 > 0.01) {
    fr.g({ at: [960, 440 + lerp(28, 0, k2)], a: k2 }, () => {
      CH.parchmentCard(fr, -240, -240, 480, 480);
      fr.text('02 · 餐厅天价菜', 0, -176, { font: 'sansh', size: 27, color: COL.ink });
      fr.rect(-185, -110, 370, 86, { r: 8, fill: '#331210', color: COL.redBright, w: 2 });
      fr.text('镇店极品菜  ¥688', 0, -78, { font: 'sansh', size: 24, color: '#FFE8E0' });
      fr.text('（根本不指望你点 · 纯当锚点）', 0, -46, { font: 'sansm', size: 15, color: '#FFB0A0' });
      CH.priceTag(fr, 0, 58, '主推高利润菜', '¥198 突然真香', { w: 280, h: 92, tone: 'gold', priceSize: 28 });
      fr.text('高价诱导你选中档高毛利菜', 0, 178, { font: 'sansm', size: 20, color: '#5E5140' });
    });
  }

  // 卡 3：谈薪 / 议价谁先开口
  const k3 = ss(lt, 2.05, 2.50, E.o3);
  if (k3 > 0.01) {
    fr.g({ at: [1560, 440 + lerp(28, 0, k3)], a: k3 }, () => {
      CH.parchmentCard(fr, -240, -240, 480, 480);
      fr.text('03 · 谈薪与砍价', 0, -176, { font: 'sansh', size: 27, color: COL.ink });
      CH.bronzeAnchor(fr, 0, -42, 0.56);
      CH.priceTag(fr, 0, 92, '谁先开口报数', '谁就锁死心理区间', { w: 290, h: 86, tone: 'red', priceSize: 23 });
      fr.text('第一口低锚会锁死后续涨幅', 0, 178, { font: 'sansm', size: 20, color: '#5E5140' });
    });
  }
};

})(window);
