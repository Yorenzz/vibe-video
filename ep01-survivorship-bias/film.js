/* 《七大认知陷阱 · 第 1 集：幸存者偏差》全片调度 · 寓言 B · 150 秒
 * 章节分布：
 *   00.0–33.0s  第 0 章（前半）：1943 年二战轰炸机检伤与反转（ch0_bomber.js）
 *   33.0–45.5s  片名卡 + 核心规则卡（ch0_bomber.js）
 *   45.5–71.0s  第 1 章：1987 年纽约 132 只高楼坠猫实验（ch1_cat.js）
 *   71.0–113.0s 第 2 章：100 家新店十年存活 + 手机信息流盲区 + 筛子机制图（ch2_life.js）
 *   113.0–150.0s 第 3 章：三步反制动作 + 回场 1943 图纸 + 片尾文献卡（ch3_end.js）
 */
(function () {
'use strict';
const { W, H, ss } = VK;
const K = VKit;
const CH = window.CH;

const T = {
  s2: 5.0, s3: 11.2, s4: 16.8, s5: 22.4, s6: 28.6,
  s7: 33.0, s8: 39.5,
  s9: 45.5, s10: 53.5, s11: 62.5,
  s12: 71.0, s13: 84.0, s14: 98.0,
  s15: 113.0, s16: 131.0, s17: 142.0,
  end: 150.0,
};

const SUBS = [
  // 第 0 章：1943 轰炸机（0–33s）
  { a: 0.4,  b: 4.4,  zh: '1943 年，一架轰炸机摇晃着飞回了基地' },
  { a: 5.4,  b: 8.6,  zh: '机翼和机身，被打成了筛子' },
  { a: 9.0,  b: 11.0, zh: '发动机，却几乎完好' },
  { a: 11.6, b: 14.7, zh: '军官决定，给{!弹孔最多}的地方加钢板' },
  { a: 15.0, b: 16.6, zh: '听起来合情合理，对吗？' },
  { a: 17.2, b: 20.4, zh: '数学家沃尔德，把钢板移到了{发动机}上' },
  { a: 20.8, b: 22.2, zh: '偏偏选了弹孔最少的地方' },
  { a: 22.8, b: 25.8, zh: '发动机中弹的飞机，根本{!没能飞回来}' },
  { a: 29.0, b: 32.5, zh: '你看见的弹孔，只是{活下来}的那一半' },

  // 规则卡（39.5–45.5s）
  { a: 40.2, b: 44.8, zh: '只统计活下来的，结论就会正好{反过来}', tone: 'gold' },

  // 第 1 章：1987 纽约高楼坠猫（45.5–71.0s）
  { a: 46.0, b: 49.4, zh: '1987 年，纽约统计了 132 只坠楼的猫' },
  { a: 49.8, b: 53.0, zh: '从 7 楼以上摔下来的猫，伤得居然更轻' },
  { a: 54.0, b: 57.6, zh: '高空下落的猫，竟像降落伞一样安全' },
  { a: 58.0, b: 62.0, zh: '可记录板里，只数了被送进医院的猫' },
  { a: 63.0, b: 66.6, zh: '当场摔死的猫，根本{!不会被送进医院}' },
  { a: 67.0, b: 70.2, zh: '漏掉的，又是那批最惨的样本' },

  // 第 2 章：身边与筛子机制（71.0–113.0s）
  { a: 71.6, b: 74.6, zh: '你的身边，每天也在发生同样的事' },
  { a: 75.0, b: 78.6, zh: '100 家新店，十年后只剩 35 家亮灯' },
  { a: 79.0, b: 83.2, zh: '可书架上，全是这 35 家写的{成功秘诀}' },
  { a: 84.6, b: 88.2, zh: '刷开手机，满屏都是“三月赚十万”' },
  { a: 88.6, b: 91.8, zh: '因为停更的账号，算法从不推给你' },
  { a: 92.2, b: 96.4, zh: '于是我们误以为，赢家的路其实很简单' },
  { a: 98.6, b: 102.2, zh: '只要中间隔着一道筛子，画面就会失真' },
  { a: 102.6, b: 106.4, zh: '跨过筛子的极少数，拿走了全部麦克风' },
  { a: 106.8, b: 111.6, zh: '沉默的绝大多数，被永远挡在了墙后' },

  // 第 3 章：三步解法 + 回场（113.0–142.0s）
  { a: 113.6, b: 118.4, zh: '看到惊人案例，先问一句：分母有多大？' },
  { a: 119.6, b: 124.4, zh: '不只听赢家怎么说，去查同路却输掉的人' },
  { a: 125.6, b: 130.2, zh: '越顺理成章的结论，越要查没上图的空白' },
  { a: 131.6, b: 135.4, zh: '回到 1943 年的图纸，答案一直藏在空白处' },
  { a: 135.8, b: 140.8, zh: '决定命运的，往往是{没飞回来}的那一半', tone: 'gold' },
];

const SHOTS = [
  [0,     T.s2,  (fr, t) => CH.s1(fr, t)],
  [T.s2,  T.s3,  (fr, t) => CH.s2(fr, t, T.s2)],
  [T.s3,  T.s4,  (fr, t) => CH.s3(fr, t, T.s3)],
  [T.s4,  T.s5,  (fr, t) => CH.s4(fr, t, T.s4)],
  [T.s5,  T.s6,  (fr, t) => CH.s5(fr, t, T.s5)],
  [T.s6,  T.s7,  (fr, t) => CH.s6(fr, t, T.s6)],
  [T.s7,  T.s8,  (fr, t) => CH.s7_title(fr, t, T.s7)],
  [T.s8,  T.s9,  (fr, t) => CH.s8_rule(fr, t, T.s8)],
  [T.s9,  T.s10, (fr, t) => CH.s9_cat_fall(fr, t, T.s9)],
  [T.s10, T.s11, (fr, t) => CH.s10_cat_clinic(fr, t, T.s10)],
  [T.s11, T.s12, (fr, t) => CH.s11_cat_hidden(fr, t, T.s11)],
  [T.s12, T.s13, (fr, t) => CH.s12_shops(fr, t, T.s12)],
  [T.s13, T.s14, (fr, t) => CH.s13_phone(fr, t, T.s13)],
  [T.s14, T.s15, (fr, t) => CH.s14_filter(fr, t, T.s14)],
  [T.s15, T.s16, (fr, t) => CH.s15_steps(fr, t, T.s15)],
  [T.s16, T.s17, (fr, t) => CH.s16_callback(fr, t, T.s16)],
  [T.s17, T.end, (fr, t) => CH.s17_credits(fr, t, T.s17)],
];

VK.film({
  dur: T.end, theme: 'flat', meta: { title: '七大认知陷阱 · 幸存者偏差', root: 0 },
  draw(fr, t) {
    fr.look.bgo = { color: '#0B0A0B' };
    const sh = SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
    const isDarkCard = sh[0] === T.s7 || sh[0] === T.s17;
    const fin = (sh[0] === 0 || isDarkCard) ? .45 : .24;
    const fout = (sh[1] >= T.end || isDarkCard) ? .55 : .24;
    const cut = Math.min(ss(t, sh[0], sh[0] + fin), 1 - ss(t, sh[1] - fout, sh[1]));

    fr.g({ a: cut }, () => {
      sh[2](fr, t);
      if (!isDarkCard) {
        const x = fr.x;
        const g = x.createRadialGradient(W / 2, 520, H * .55, W / 2, 520, W * .72);
        g.addColorStop(0, 'rgba(18,12,10,0)'); g.addColorStop(1, 'rgba(18,12,10,.45)');
        fr.rect(0, 0, W, H, { fill: g });
        const b = x.createLinearGradient(0, 820, 0, H);
        b.addColorStop(0, 'rgba(14,10,12,0)'); b.addColorStop(.45, 'rgba(14,10,12,.78)'); b.addColorStop(1, 'rgba(14,10,12,.92)');
        fr.rect(0, 820, W, 260, { fill: b });
      }
    });

    // 全片同步音效事件
    fr.sfx(0.3, 'chord', { root: 0, gain: .55 });
    for (let i = 0; i < 12; i++) fr.sfx(5.5 + i * .24, 'tick', { pitch: i % 3 === 0 ? 1 : 0, gain: .3 });
    fr.sfx(9.0, 'soft', { pitch: 0, gain: .4 });
    fr.sfx(12.8, 'thud', { gain: .48 });
    fr.sfx(18.8, 'tock', { pitch: 1, gain: .8 });
    fr.sfx(18.85, 'stamp', { gain: .75 });
    fr.sfx(23.5, 'thud', { gain: .75 });
    fr.sfx(23.7, 'rise', { dur: 2.8, gain: .45 });
    fr.sfx(26.8, 'thud', { gain: .9 });
    fr.sfx(29.0, 'chord', { root: -5, gain: .65 });

    // 片名卡与规则卡
    K.flash(fr, t, 33.35, { rise: .28, fall: .45, peak: .7 });
    fr.sfx(33.35, 'bloom', { root: 0, gain: .85 });
    fr.sfx(39.8, 'tock', { pitch: 0, gain: .6 });

    // 第 1 章：高楼坠猫
    fr.sfx(46.0, 'chord', { root: 2, gain: .45 });
    fr.sfx(55.0, 'soft', { pitch: 1, gain: .4 });
    fr.sfx(63.7, 'stamp', { gain: .85 });

    // 第 2 章：新店熄灯 + 手机拉远 + 筛子
    for (let i = 0; i < 10; i++) fr.sfx(72.6 + i * .58, 'tick', { pitch: i % 3, gain: .25 });
    fr.sfx(79.0, 'shimmer', { gain: .6 });
    fr.sfx(88.6, 'rise', { dur: 2.2, gain: .45 });
    fr.sfx(98.5, 'thud', { gain: .7 });
    fr.sfx(102.6, 'soft', { pitch: 2, gain: .5 });

    // 第 3 章：三步解法 + 回场 + 片尾
    fr.sfx(114.6, 'tock', { pitch: 0, gain: .65 });
    fr.sfx(120.6, 'tock', { pitch: 1, gain: .65 });
    fr.sfx(126.5, 'tock', { pitch: 2, gain: .65 });
    fr.sfx(131.3, 'chord', { root: 0, gain: .65 });
    fr.sfx(142.3, 'soft', { pitch: 0, gain: .45 });

    K.subs(fr, t, SUBS, 'flat');
  },
});
})();
