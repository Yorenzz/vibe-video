/* 《七大认知陷阱 · 第 2 集：沉没成本陷阱》136 秒完整成片调度 · 寓言 B
 *   00.0–28.0s   第 0 章：黄金 3 秒倒叙炸钩 + 1971 耶鲁一美元拍卖（ch0_auction.js）
 *   28.0–39.5s   片名卡 + 规则卡（ch0_auction.js）
 *   39.5–70.0s   第 1 章：1985 滑雪票 54% 选择 + 俄亥俄剧场季票田野实验（ch1_exp.js）
 *   70.0–103.0s  第 2 章：影院烂片铁球 + 生活三连暴击 + 昨天|明天沉水天平（ch2_life.js）
 *   103.0–136.0s 第 3 章：三步反制 + 回场剪断红绳 + 片尾文献卡（ch3_end.js）
 */
(function () {
'use strict';
const { W, H, ss } = VK;
const K = VKit;
const CH = window.CH;

const T = {
  s2: 3.2, s3: 6.0, s4: 9.8, s5: 14.8, s6: 19.6, s7: 24.2,
  s8: 28.0, s9: 34.0,
  s10: 39.5, s11: 48.5, s12: 55.5,
  s13: 70.0, s14: 79.5, s15: 89.5,
  s16: 103.0, s17: 118.5, s18: 128.5,
  end: 136.0,
};

const SUBS = [
  // 第 0 章：黄金 3 秒 + 一美元拍卖（0–28s）
  { a: 0.2,  b: 3.0,  zh: '耶鲁高材生，竟花 {!3.40 美元} 抢一张 1 美元' },
  { a: 3.3,  b: 5.8,  zh: '不是他们傻，只因多了一条{!毒规则}' },
  { a: 6.2,  b: 9.5,  zh: '第一名拿钱，{!第二名}也必须按出价付钱' },
  { a: 10.0, b: 12.4, zh: '转眼喊到 90 美分' },
  { a: 12.6, b: 14.6, zh: '对手喊出 {!95 美分}，马上赢走' },
  { a: 15.0, b: 17.2, zh: '放弃，直接白亏 {!90 美分}' },
  { a: 17.4, b: 19.4, zh: '喊 1.05，反倒{只亏 5 美分}' },
  { a: 19.8, b: 22.6, zh: '为了少亏 5 美分，一路疯喊到 {!3.40 美元}' },
  { a: 24.5, b: 27.7, zh: '不是想赢，是{!不甘心}前面那点白亏', tone: 'gold' },

  // 规则卡（34.0–39.5s）
  { a: 34.5, b: 39.1, zh: '花出去收不回来的成本，不该决定你的下一步', tone: 'gold' },

  // 第 1 章：1985 滑雪票 & 剧场季票（39.5–70.0s）
  { a: 40.0, b: 43.2, zh: '1985 年心理学家问：同一周末两张不能退的雪票' },
  { a: 43.5, b: 48.0, zh: '100 美元那场无聊，50 美元更好玩，你去哪？' },
  { a: 49.0, b: 54.8, zh: '结果 {!54%} 的人，宁可忍痛去无聊的 100 美元场' },
  { a: 56.0, b: 60.4, zh: '同一出剧场季票，随机卖出 15、13、8 美元三档' },
  { a: 61.0, b: 65.4, zh: '看完全相同的戏，付原价 15 美元的人最勤快' },
  { a: 65.8, b: 69.5, zh: '仿佛多看几场，就能把门票{摊回本}' },

  // 第 2 章：生活三连 + 昨天|明天机制图（70.0–103.0s）
  { a: 70.6, b: 74.6, zh: '就像花 60 块买票看烂片，开场二十分钟想走' },
  { a: 75.0, b: 79.0, zh: '却被“钱都花了”按在座椅上，又赔进去两小时' },
  { a: 80.0, b: 83.0, zh: '等了半小时的公交车，舍不得换乘' },
  { a: 83.2, b: 86.2, zh: '腰斩的股票死扛，甚至不断向下补仓' },
  { a: 86.4, b: 89.1, zh: '明知早该停下，却因为投入太多不肯撒手' },
  { a: 90.2, b: 94.8, zh: '只要紧盯着“已经付出多少”，过去就会绑架现在' },
  { a: 95.4, b: 102.2, zh: '明明面前有更好的路，天平却被{!沉入水底}的昨天压死' },

  // 第 3 章：三步解法 + 回场剪断红绳（103.0–128.5s）
  { a: 103.5, b: 108.0, zh: '破局第一步：假装今天从零开始，你还选它吗？' },
  { a: 108.6, b: 113.0, zh: '第二步：换成旁观的朋友，你会不会劝他立刻走？' },
  { a: 113.6, b: 118.0, zh: '第三步：入场前先定死线，到达止损位直接离场' },
  { a: 119.0, b: 123.0, zh: '回到 1971 年那场拍卖，真正赢下全场的动作' },
  { a: 123.5, b: 128.0, zh: '不是喊出最高价，而是{现在就剪断}那根绳', tone: 'gold' },
];

const SHOTS = [
  [0,     T.s2,  (fr, t) => CH.s1(fr, t)],
  [T.s2,  T.s3,  (fr, t) => CH.s2(fr, t, T.s2)],
  [T.s3,  T.s4,  (fr, t) => CH.s3(fr, t, T.s3)],
  [T.s4,  T.s5,  (fr, t) => CH.s4(fr, t, T.s4)],
  [T.s5,  T.s6,  (fr, t) => CH.s5(fr, t, T.s5)],
  [T.s6,  T.s7,  (fr, t) => CH.s6(fr, t, T.s6)],
  [T.s7,  T.s8,  (fr, t) => CH.s7(fr, t, T.s7)],
  [T.s8,  T.s9,  (fr, t) => CH.s8_title(fr, t, T.s8)],
  [T.s9,  T.s10, (fr, t) => CH.s9_rule(fr, t, T.s9)],
  [T.s10, T.s11, (fr, t) => CH.s10_ski_choice(fr, t, T.s10)],
  [T.s11, T.s12, (fr, t) => CH.s11_ski_result(fr, t, T.s11)],
  [T.s12, T.s13, (fr, t) => CH.s12_theater(fr, t, T.s12)],
  [T.s13, T.s14, (fr, t) => CH.s13_movie(fr, t, T.s13)],
  [T.s14, T.s15, (fr, t) => CH.s14_life3(fr, t, T.s14)],
  [T.s15, T.s16, (fr, t) => CH.s15_scale(fr, t, T.s15)],
  [T.s16, T.s17, (fr, t) => CH.s16_steps(fr, t, T.s16)],
  [T.s17, T.s18, (fr, t) => CH.s17_callback(fr, t, T.s17)],
  [T.s18, T.end, (fr, t) => CH.s18_credits(fr, t, T.s18)],
];

VK.film({
  dur: T.end,
  theme: 'flat',
  meta: { title: '七大认知陷阱 · 沉没成本陷阱', root: 0 },
  draw(fr, t) {
    fr.look.bgo = { color: '#0B0A0B' };
    const sh = SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
    const isDarkCard = sh[0] === T.s8 || sh[0] === T.s18;
    const fin = sh[0] === 0 ? .10 : (isDarkCard ? .40 : .18);
    const fout = (sh[1] >= T.end || isDarkCard) ? .45 : .18;
    const cut = Math.min(ss(t, sh[0], sh[0] + fin), 1 - ss(t, sh[1] - fout, sh[1]));

    fr.g({ a: cut }, () => {
      sh[2](fr, t);
      if (!isDarkCard) {
        const x = fr.x;
        const g = x.createRadialGradient(W / 2, 520, H * .55, W / 2, 520, W * .72);
        g.addColorStop(0, 'rgba(18,12,10,0)');
        g.addColorStop(1, 'rgba(18,12,10,.45)');
        fr.rect(0, 0, W, H, { fill: g });

        const b = x.createLinearGradient(0, 820, 0, H);
        b.addColorStop(0, 'rgba(14,10,12,0)');
        b.addColorStop(.45, 'rgba(14,10,12,.78)');
        b.addColorStop(1, 'rgba(14,10,12,.94)');
        fr.rect(0, 820, W, 260, { fill: b });
      }
    });

    // 全片 55+ 个同步音效事件
    fr.sfx(0.35, 'thud', { gain: .95 });
    fr.sfx(0.37, 'stamp', { gain: .85 });
    fr.sfx(3.25, 'rise', { dur: 1.0, gain: .48 });
    fr.sfx(4.25, 'stamp', { gain: .80 });
    fr.sfx(6.25, 'tock', { pitch: 1, gain: .58 });
    fr.sfx(6.90, 'shimmer', { gain: .50 });
    fr.sfx(7.55, 'thud', { gain: .65 });
    fr.sfx(7.70, 'stamp', { gain: .78 });
    fr.sfx(9.90, 'tock', { pitch: 0, gain: .52 });
    fr.sfx(10.65, 'tock', { pitch: 1, gain: .58 });
    fr.sfx(11.45, 'tock', { pitch: 2, gain: .62 });
    fr.sfx(12.25, 'tock', { pitch: 2, gain: .68 });
    fr.sfx(13.15, 'tock', { pitch: 3, gain: .76 });
    fr.sfx(14.95, 'thud', { gain: .62 });
    fr.sfx(15.55, 'stamp', { gain: .72 });
    fr.sfx(16.65, 'tock', { pitch: 2, gain: .70 });
    fr.sfx(16.95, 'shimmer', { gain: .55 });
    for (let i = 0; i < 8; i++) fr.sfx(19.7 + i * .35, 'tick', { pitch: i % 4, gain: .38 + i * .04 });
    fr.sfx(20.6, 'rise', { dur: 1.9, gain: .55 });
    fr.sfx(22.7, 'thud', { gain: .96 });
    fr.sfx(22.72, 'stamp', { gain: .88 });
    fr.sfx(24.4, 'chord', { root: -5, gain: .72 });

    // 片名卡 & 规则卡
    K.flash(fr, t, 28.35, { rise: .25, fall: .42, peak: .72 });
    fr.sfx(28.35, 'bloom', { root: 0, gain: .85 });
    fr.sfx(34.3, 'tock', { pitch: 0, gain: .62 });

    // 第 1 章：滑雪票 & 剧场季票
    fr.sfx(39.8, 'soft', { pitch: 0, gain: .5 });
    fr.sfx(40.8, 'soft', { pitch: 1, gain: .5 });
    fr.sfx(42.8, 'stamp', { gain: .72 });
    fr.sfx(49.5, 'thud', { gain: .75 });
    for (let i = 0; i < 8; i++) fr.sfx(57.8 + i * .58, 'tick', { pitch: i % 3, gain: .28 });
    fr.sfx(63.2, 'shimmer', { gain: .6 });

    // 第 2 章：烂片铁球 + 三连切片 + 昨天|明天机制图
    fr.sfx(70.5, 'chord', { root: 2, gain: .55 });
    fr.sfx(72.6, 'thud', { gain: .78 });
    fr.sfx(79.8, 'tock', { pitch: 0, gain: .58 });
    fr.sfx(82.2, 'tock', { pitch: 1, gain: .62 });
    fr.sfx(84.6, 'tock', { pitch: 2, gain: .65 });
    fr.sfx(90.0, 'thud', { gain: .82 });
    fr.sfx(95.2, 'rise', { dur: 2.2, gain: .45 });

    // 第 3 章：三步解法 + 回场剪断红绳 + 文献卡
    fr.sfx(104.2, 'tock', { pitch: 0, gain: .65 });
    fr.sfx(109.6, 'tock', { pitch: 1, gain: .65 });
    fr.sfx(114.6, 'tock', { pitch: 2, gain: .68 });
    fr.sfx(118.8, 'chord', { root: 0, gain: .65 });
    fr.sfx(121.2, 'tock', { pitch: 3, gain: .95 });
    fr.sfx(121.25, 'shimmer', { gain: .85 });
    fr.sfx(128.8, 'soft', { pitch: 0, gain: .48 });

    K.subs(fr, t, SUBS, 'flat');
  },
});
})();
