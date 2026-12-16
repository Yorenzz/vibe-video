/* 《七大认知陷阱 · 第 2 集：沉没成本陷阱》（高能重构版 · 114 秒）
 *   00.0–29.5s   第 0 章：1995 巴林银行 1 英镑贱卖惨案（ch0_barings.js）
 *   29.5–36.5s   暗场金字片名卡（ch0_barings.js）
 *   36.5–63.5s   第 1 章：2018《Science》老鼠美食街 + 机制卡（ch1_mouse.js）
 *   63.5–86.5s   第 2 章：抽卡70抽氪648 / 暴跌补仓 / 烂关系三连 + 天平（ch2_modern.js）
 *   86.5–114.0s  第 3 章：两条铁律 + 回场撕掉 £20,000 错单 + 文献卡（ch3_end.js）
 */
(function () {
'use strict';
const { W, H, ss } = VK;
const K = VKit;
const CH = window.CH;

const T = {
  s2: 3.6, s3: 7.4, s4: 12.0, s5: 18.4, s6: 25.4,
  s7: 29.5,
  s8: 36.5, s9: 46.5, s10: 56.0,
  s11: 63.5, s12: 76.0,
  s13: 86.5, s14: 97.5, s15: 107.0,
  end: 114.0,
};

const SUBS = [
  // 第 0 章：巴林银行 1 英镑崩盘（0–29.5s）
  { a: 0.2,  b: 3.4,  zh: '233 年的英国顶级银行，竟被 {!1 英镑} 贱卖' },
  { a: 3.8,  b: 7.1,  zh: '毁掉它的，最初只是下属一笔 {!2 万英镑} 的小错单' },
  { a: 7.6,  b: 11.6, zh: '交易员里森不甘心认错，把亏损藏进 {88888} 账户想翻本' },
  { a: 12.2, b: 15.2, zh: '越想把前面的亏回来，筹码越压越大' },
  { a: 15.4, b: 18.1, zh: '两年滚成 {!2.08 亿}，彻底停不下来' },
  { a: 18.6, b: 21.2, zh: '1995 年神户大地震，股市瞬间崩盘' },
  { a: 21.4, b: 23.5, zh: '最终巨亏 {!8.27 亿}，233 年帝国一夜清零' },
  // 23.6–25.4 留白纯画面
  { a: 25.7, b: 29.2, zh: '放不下一笔 2 万的小亏，最终赔光了整座银行', tone: 'gold' },

  // 第 1 章：2018《Science》老鼠美食街（36.5–63.5s）
  { a: 37.0, b: 41.2, zh: '别笑里森太蠢，2018 年《Science》发现连老鼠都这样' },
  { a: 41.6, b: 46.0, zh: '科学家搭了座老鼠美食街，有四家口味餐厅' },
  { a: 47.0, b: 51.2, zh: '老鼠只要已经等了一阵，哪怕隔壁更快也绝不转身' },
  { a: 51.6, b: 55.6, zh: '小鼠、大鼠和人类，掉进了{!一模一样的坑}' },
  { a: 56.5, b: 63.0, zh: '已经花掉收不回来的成本，叫{沉没成本}——它刻在基因里', tone: 'gold' },

  // 第 2 章：现代三连 + 天平（63.5–86.5s）
  { a: 64.0, b: 67.8, zh: '游戏垫了 70 抽没出金，咬牙再氪 {!648} 吃保底' },
  { a: 68.2, b: 71.8, zh: '股票腰斩死扛补仓，只为了回到成本价再卖' },
  { a: 72.2, b: 75.6, zh: '烂工作烂关系熬了三年，舍不得青春不敢转身' },
  { a: 76.5, b: 80.8, zh: '理性的天平，本该只称量明天的得失' },
  { a: 81.2, b: 86.0, zh: '可大脑总把{!已经沉没的昨天}，死死压在左盘' },

  // 第 3 章：两条铁律 + 回场撕单（86.5–107.0s）
  { a: 87.0, b: 91.8, zh: '破局第一招：假装今天从零开始，你还愿意买单吗？' },
  { a: 92.2, b: 97.0, zh: '第二招：入场前先写死{止损红线}，触线立刻离场' },
  { a: 98.0, b: 102.0, zh: '如果 1992 年，里森直接撕掉那张 2 万的错单' },
  { a: 102.4, b: 106.5, zh: '及时认赔转身，才是一个人最贵的{顶级理性}', tone: 'gold' },
];

const SHOTS = [
  [0,     T.s2,  (fr, t) => CH.s1(fr, t)],
  [T.s2,  T.s3,  (fr, t) => CH.s2(fr, t, T.s2)],
  [T.s3,  T.s4,  (fr, t) => CH.s3(fr, t, T.s3)],
  [T.s4,  T.s5,  (fr, t) => CH.s4(fr, t, T.s4)],
  [T.s5,  T.s6,  (fr, t) => CH.s5(fr, t, T.s5)],
  [T.s6,  T.s7,  (fr, t) => CH.s6(fr, t, T.s6)],
  [T.s7,  T.s8,  (fr, t) => CH.s7_title(fr, t, T.s7)],
  [T.s8,  T.s9,  (fr, t) => CH.s8_maze(fr, t, T.s8)],
  [T.s9,  T.s10, (fr, t) => CH.s9_wait(fr, t, T.s9)],
  [T.s10, T.s11, (fr, t) => CH.s10_bug(fr, t, T.s10)],
  [T.s11, T.s12, (fr, t) => CH.s11_modern3(fr, t, T.s11)],
  [T.s12, T.s13, (fr, t) => CH.s12_scale(fr, t, T.s12)],
  [T.s13, T.s14, (fr, t) => CH.s13_rules(fr, t, T.s13)],
  [T.s14, T.s15, (fr, t) => CH.s14_callback(fr, t, T.s14)],
  [T.s15, T.end, (fr, t) => CH.s15_credits(fr, t, T.s15)],
];

VK.film({
  dur: T.end,
  theme: 'flat',
  meta: { title: '七大认知陷阱 · 沉没成本陷阱', root: 0 },
  draw(fr, t) {
    fr.look.bgo = { color: '#0B0A0B' };
    const sh = SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
    const isDarkCard = sh[0] === T.s7 || sh[0] === T.s15;
    const fin = sh[0] === 0 ? .10 : (isDarkCard ? .40 : .16);
    const fout = (sh[1] >= T.end || isDarkCard) ? .45 : .16;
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
    fr.sfx(3.8, 'soft', { pitch: 0, gain: .5 });
    fr.sfx(5.6, 'tock', { pitch: 1, gain: .6 });
    fr.sfx(7.6, 'tock', { pitch: 2, gain: .65 });
    fr.sfx(10.0, 'stamp', { gain: .78 });

    // s4 阶梯飙升 + s5 神户地震崩盘
    [12.1, 13.4, 14.8, 16.2].forEach((at, i) => fr.sfx(at, 'tock', { pitch: i, gain: .68 + i * .05 }));
    fr.sfx(18.5, 'rise', { dur: 1.2, gain: .5 });
    fr.sfx(19.8, 'thud', { gain: .98 });
    fr.sfx(19.85, 'stamp', { gain: .88 });
    fr.sfx(22.2, 'thud', { gain: .9 });
    fr.sfx(25.6, 'chord', { root: -5, gain: .72 });

    // 片名卡
    K.flash(fr, t, 29.85, { rise: .25, fall: .42, peak: .72 });
    fr.sfx(29.85, 'bloom', { root: 0, gain: .85 });

    // 第 1 章：老鼠迷宫与实验对比
    fr.sfx(37.0, 'soft', { pitch: 1, gain: .5 });
    for (let i = 0; i < 6; i++) fr.sfx(38.0 + i * .5, 'tick', { pitch: i % 3, gain: .28 });
    fr.sfx(47.0, 'tock', { pitch: 2, gain: .62 });
    fr.sfx(48.8, 'thud', { gain: .72 });
    fr.sfx(56.2, 'tock', { pitch: 0, gain: .62 });

    // 第 2 章：现代三连 + 天平
    fr.sfx(63.8, 'tock', { pitch: 1, gain: .65 });
    fr.sfx(66.2, 'stamp', { gain: .72 });
    fr.sfx(67.8, 'tock', { pitch: 2, gain: .68 });
    fr.sfx(71.8, 'tock', { pitch: 0, gain: .68 });
    fr.sfx(76.4, 'thud', { gain: .85 });
    fr.sfx(81.0, 'rise', { dur: 1.8, gain: .45 });

    // 第 3 章：两条铁律 + 回场撕单
    fr.sfx(87.2, 'tock', { pitch: 1, gain: .68 });
    fr.sfx(92.4, 'tock', { pitch: 2, gain: .72 });
    fr.sfx(97.8, 'chord', { root: 0, gain: .62 });
    fr.sfx(100.2, 'tock', { pitch: 3, gain: .95 });
    fr.sfx(100.25, 'shimmer', { gain: .88 });
    fr.sfx(107.3, 'soft', { pitch: 0, gain: .48 });

    K.subs(fr, t, SUBS, 'flat');
  },
});
})();
