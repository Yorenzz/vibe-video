/* ch1_science.js — 第 1 章：顶刊实锤与大脑机制（21.35–51.11s）
 * s6: 2006 德国法庭引入 | s7: 52名专家同案卷掷骰 | s8: 灌铅3vs9 | s9: 5.28 vs 7.81个月+法槌
 * s10: 1974《Science》作弊转盘 | s11: 估价数轴铁锚机制 | s12: Study 4 选择性通达机制
 */
(function (G) {
'use strict';
const { W, H, clamp, lerp, seg, ss, E, rgba, mix } = G.VK;
const CH = G.CH;
const COL = CH.COL;

/* s6 (21.35 - 25.60s): 暖胡桃法庭桌 + 司法天平与卷宗，抛悬念 */
CH.s6 = function (fr, t, t0) {
  CH.darkDesk(fr, 1);
  const lt = t - t0;
  const inK = ss(lt, 0, 0.50, E.o3);
  const tagK = ss(lt, 1.35, 1.95, E.o3);

  fr.text('GERMANY · 2006 · JUDICIAL EXPERIMENT', W / 2, 88, {
    font: 'mono', size: 16, color: COL.gold, track: 2.5, a: inK,
  });

  // 居中司法天平（黄铜柱 + 横梁 + 双托盘）
  fr.g({ at: [640, 445], s: lerp(0.9, 1, inK), a: inK }, () => {
    fr.rect(-95, 175, 190, 20, { r: 6, fill: '#2B1A10', color: COL.goldDark, w: 2 });
    fr.rect(-12, -165, 24, 340, { r: 4, fill: fr.grad(-12, 0, 12, 0, [[0, '#78501A'], [0.45, COL.goldHi], [1, '#58380F']]), color: '#332008', w: 1.5 });
    fr.circle(0, -172, 16, { fill: COL.goldHi, color: '#58380F', w: 2 });

    const tilt = Math.sin(lt * 1.8) * 0.04;
    fr.g({ at: [0, -138], rot: tilt }, () => {
      fr.rect(-175, -7, 350, 14, { r: 6, fill: COL.gold, color: '#58380F', w: 2 });
      [-156, 156].forEach(px => {
        fr.line(px, 7, px - 42, 150, { color: COL.goldDark, w: 2 });
        fr.line(px, 7, px + 42, 150, { color: COL.goldDark, w: 2 });
        fr.path(`M ${px - 54},150 Q ${px},195 ${px + 54},150 Z`, { fill: '#B8883C', color: COL.goldHi, w: 1.6 });
      });
    });
  });

  // 右侧：厚重刑事卷宗封面 + 红金悬念标签
  fr.g({ at: [1260, 445 + lerp(28, 0, inK)], a: inK }, () => {
    CH.parchmentCard(fr, -250, -225, 500, 430);
    fr.rect(-250, -225, 34, 430, { r: 4, fill: '#5B1A14', color: '#300B08', w: 2 });
    fr.text('刑事案件卷宗', 18, -125, { font: 'serifh', size: 42, color: COL.ink, track: 3 });
    fr.text('CASE FILE · NO. 12', 18, -72, { font: 'mono', size: 17, color: '#6E5E48', track: 2.5 });
    fr.line(-150, -40, 190, -40, { color: '#A3947A', w: 1.5 });
    fr.text('严谨、客观、依法独立量刑？', 18, 22, { font: 'sans', size: 24, color: '#473D32' });

    if (tagK > 0.02) {
      CH.priceTag(fr, 18, 128, '看似绝对理性的判决', '竟也会被数字暗中左右？', {
        w: 360, h: 82, tone: 'red', priceSize: 24, s: lerp(1.16, 1, tagK), a: tagK,
      });
    }
  });
};

/* s7 (25.60 - 29.85s): 52名法律专家面对同一份超市盗窃卷宗 + 两颗骰子抛落 */
CH.s7 = function (fr, t, t0) {
  CH.darkDesk(fr, 1);
  const lt = t - t0;
  const cardK = ss(lt, 0, 0.45, E.o3);
  const dropK = ss(lt, 1.35, 2.35, E.o3);
  const bounce = lt >= 1.35 && lt < 2.45 ? Math.abs(Math.sin((lt - 1.35) * 8.5)) * (1 - clamp((lt - 1.35) / 1.1)) * 55 : 0;

  // 左侧展开的同一份刑事卷宗卡
  fr.g({ at: [600, 442], a: cardK }, () => {
    CH.parchmentCard(fr, -370, -255, 740, 510);
    fr.text('2006 · 德国法庭模拟量刑实验', 0, -196, { font: 'sansh', size: 28, color: COL.ink, track: 2 });
    fr.line(-280, -162, 280, -162, { color: '#A3947A', w: 1.5 });

    fr.rect(-290, -135, 580, 96, { r: 8, fill: '#281E17', color: COL.gold, w: 2 });
    fr.text('受试者：52 名法律专业人员', 0, -104, { font: 'sansh', size: 26, color: COL.goldHi });
    fr.text('（正在受训的法官与检察官）', 0, -68, { font: 'sansm', size: 19, color: '#D4C2A3' });

    fr.text('同一份案卷：第 12 次超市盗窃案', 0, 12, { font: 'sans', size: 25, color: '#2F261E' });
    fr.text('要求：依据案情，独立判处缓刑月数', 0, 62, { font: 'sansm', size: 22, color: '#5A4D3E' });
    fr.text('Englich, Mussweiler & Strack (2006) PSPB', 0, 198, { font: 'mono', size: 15, color: '#786A56', track: 1.5 });
  });

  // 右侧宣判前亲手掷下的两颗立体象牙骰子
  fr.g({ at: [1420, 442], a: cardK }, () => {
    fr.rect(-260, -255, 520, 510, { r: 16, fill: '#1C130E', color: COL.goldDark, w: 2.5 });
    fr.text('宣判前，必须亲手掷骰子', 0, -196, { font: 'sansh', size: 26, color: COL.goldHi });

    const yOff = lerp(-150, 0, dropK) - bounce;
    const rot1 = lerp(-1.2, -0.14, dropK);
    const rot2 = lerp(1.6, 0.22, dropK);
    CH.ivoryDie(fr, -74, -20 + yOff, 108, 4, { rot: rot1, a: clamp(dropK * 2 + 0.15) });
    CH.ivoryDie(fr, 74, 24 + yOff, 108, 5, { rot: rot2, a: clamp(dropK * 2 + 0.15) });

    fr.rect(-200, 138, 400, 68, { r: 8, fill: '#2B1B12', color: '#7D6038', w: 1.5 });
    fr.text('将掷出的点数，作为假设求刑月数', 0, 172, { font: 'sansm', size: 20, color: '#E8D8BE' });
  });
};

/* s8 (29.85 - 34.10s): 左右并排揭晓灌铅玄机 —— 只能停在 3 或 9 */
CH.s8 = function (fr, t, t0) {
  CH.darkDesk(fr, 1);
  const lt = t - t0;
  const inK = ss(lt, 0, 0.45, E.o3);
  const rigK = ss(lt, 1.35, 1.85, E.o3);

  fr.text('明知完全随机 · 却被暗中灌铅的骰子', W / 2, 92, {
    font: 'sansh', size: 33, color: COL.goldHi, track: 2.5, a: inK,
  });

  // 左台：低锚组 1 + 2 = 3
  fr.g({ at: [530, 440], a: inK }, () => {
    fr.rect(-320, -245, 640, 470, { r: 16, fill: '#141B26', color: '#5D8AA8', w: 2.5 });
    fr.text('低锚组（LOW ANCHOR）', 0, -196, { font: 'mono', size: 17, color: '#9BC4E2', track: 2.5 });
    CH.ivoryDie(fr, -84, -42, 106, 1, { rot: -0.08 });
    fr.text('+', 0, -42, { font: 'sansh', size: 36, color: '#9BC4E2' });
    CH.ivoryDie(fr, 84, -42, 106, 2, { rot: 0.09 });
    fr.text('掷出总和：3 点', 0, 92, { font: 'sansh', size: 34, color: '#E5F2FF' });
    CH.priceTag(fr, 0, 174, '受试者亲手掷出', '仅作随机参考', { w: 280, h: 68, tone: 'dull', priceSize: 21 });
  });

  // 右台：高锚组 4 + 5 = 9
  fr.g({ at: [1390, 440], a: inK }, () => {
    fr.rect(-320, -245, 640, 470, { r: 16, fill: '#261212', color: COL.redBright, w: 2.5 });
    fr.text('高锚组（HIGH ANCHOR）', 0, -196, { font: 'mono', size: 17, color: '#FFB0A3', track: 2.5 });
    CH.ivoryDie(fr, -84, -42, 106, 4, { rot: -0.06, pipColor: COL.red });
    fr.text('+', 0, -42, { font: 'sansh', size: 36, color: '#FFB0A3' });
    CH.ivoryDie(fr, 84, -42, 106, 5, { rot: 0.11, pipColor: COL.red });
    fr.text('掷出总和：9 点', 0, 92, { font: 'sansh', size: 34, color: '#FFE5DE' });
    CH.priceTag(fr, 0, 174, '受试者亲手掷出', '同样明知纯属随机', { w: 280, h: 68, tone: 'red', priceSize: 21 });
  });

  if (rigK > 0.02) {
    CH.stamp(fr, W / 2, 438, '灌铅改造 · 非 3 即 9', {
      w: 310, h: 68, size: 24, rot: 0, s: lerp(1.4, 1, rigK), a: rigK,
    });
  }
};

/* s9 (34.10 - 38.35s): 双刑期柱冲顶 5.28 vs 7.81 个月 + 法槌重砸 */
CH.s9 = function (fr, t, t0) {
  CH.darkDesk(fr, 1);
  const lt = t - t0;
  const barK = ss(lt, 0.15, 1.05, E.o3);
  const hitK = ss(lt, 1.05, 1.40, E.o3); // 35.15s 法槌落锤
  const gavelRot = lt < 1.05 ? lerp(-0.85, -0.04, ss(lt, 0.65, 1.05, E.i3)) : -0.04;
  const wave = lt >= 1.05 ? clamp((lt - 1.05) / 0.55) : 0;

  CH.parchmentCard(fr, 230, 88, 1460, 675);
  fr.text('同一桩盗窃案，最终平均缓刑判决对比', 960, 148, { font: 'sansh', size: 34, color: COL.ink, track: 2 });
  fr.line(420, 188, 1500, 188, { color: '#9D8E74', w: 1.5 });

  // 左柱：3点组 -> 5.28个月
  const h1 = 235 * barK;
  fr.rect(420, 608 - h1, 160, h1, { r: 6, fill: '#3E5E7A', color: '#223648', w: 2 });
  fr.text('5.28 个月', 500, 575 - h1, { font: 'sansh', size: 32, color: '#26435C', a: barK });
  fr.text('掷出 3 点组', 500, 650, { font: 'sansh', size: 24, color: COL.ink });

  // 右柱：9点组 -> 7.81个月
  const h2 = 348 * barK;
  fr.rect(940, 608 - h2, 160, h2, { r: 6, fill: COL.red, color: '#7D190E', w: 2, glow: 14, glowColor: COL.red });
  fr.text('7.81 个月', 1020, 575 - h2, { font: 'sansh', size: 34, color: COL.redDeep, a: barK });
  fr.text('掷出 9 点组', 1020, 650, { font: 'sansh', size: 24, color: COL.redDeep });

  // 差额高亮标签（居中于两柱空隙 x=760，左右不压柱子）
  if (hitK > 0.02) {
    fr.line(595, 372, 925, 260, { color: COL.red, w: 3.5, dash: [8, 6], a: hitK });
    CH.priceTag(fr, 760, 296, '凭空多判刑期', '+2.53 个月 (+48%)', {
      w: 248, h: 76, tone: 'red', priceSize: 22, s: lerp(1.2, 1, hitK), a: hitK,
    });
  }

  // 右侧胡桃木法槌砸落底座
  CH.gavel(fr, 1410, 495, 1.38, { rot: gavelRot, hit: wave });
  fr.text('N = 52 名法律专业人员  |  Englich et al. (2006) PSPB', 960, 718, {
    font: 'mono', size: 16, color: '#6E5E48', track: 1.5,
  });
};

/* s10 (38.35 - 42.61s): 1974《Science》作弊幸运转盘 10 vs 65（精准对齐顶部指针） */
CH.s10 = function (fr, t, t0) {
  CH.darkDesk(fr, 1);
  const lt = t - t0;
  const step = (Math.PI * 2) / 20;
  const phase2 = lt >= 2.12;
  const angle = !phase2
    ? lerp(-Math.PI * 2 - 2 * step, -2 * step, ss(lt, 0.05, 1.45, E.o3))
    : lerp(-2 * step, -13 * step, ss(lt, 2.12, 3.05, E.io3));
  const hi = !phase2 ? 10 : 65;
  const k1 = ss(lt, 0.3, 0.9, E.o3);
  const k2 = ss(lt, 2.12, 2.75, E.o3);

  fr.text('1974 · 《SCIENCE》 · TVERSKY & KAHNEMAN', 960, 88, {
    font: 'mono', size: 17, color: COL.gold, track: 2.8,
  });

  // 左侧：复古 0-100 幸运转盘
  CH.fortuneWheel(fr, 540, 455, 210, angle, { highlight: hi });
  fr.text('当众转动 0–100 作弊转盘（只停 10 或 65）', 540, 742, {
    font: 'sansm', size: 22, color: '#DFCDAE',
  });

  // 右侧：两张估算结果对比卡
  fr.text('猜题：非洲国家占联合国席位的百分比？', 1350, 178, { font: 'sansh', size: 27, color: COL.goldHi });

  fr.g({ at: [1350, 330], a: k1 }, () => {
    CH.parchmentCard(fr, -320, -96, 640, 192);
    fr.rect(-286, -54, 150, 108, { r: 10, fill: '#2E2318', color: COL.gold, w: 2 });
    fr.text('转盘停在', -211, -22, { font: 'sansm', size: 17, color: '#D7C4A1' });
    fr.text('10', -211, 20, { font: 'mono', size: 42, color: COL.goldHi });
    fr.text('受试者平均猜测', 70, -28, { font: 'sansm', size: 20, color: '#5E5140' });
    fr.text('25%', 70, 22, { font: 'sansh', size: 54, color: '#2F4F6F' });
  });

  fr.g({ at: [1350, 566], a: k2 }, () => {
    CH.parchmentCard(fr, -320, -96, 640, 192);
    fr.rect(-286, -54, 150, 108, { r: 10, fill: '#3A1310', color: COL.redBright, w: 2.2 });
    fr.text('转盘停在', -211, -22, { font: 'sansm', size: 17, color: '#FFBCB0' });
    fr.text('65', -211, 20, { font: 'mono', size: 42, color: '#FFF0EC' });
    fr.text('受试者平均猜测', 70, -28, { font: 'sansm', size: 20, color: '#5E5140' });
    fr.text('45%', 70, 22, { font: 'sansh', size: 54, color: COL.red });
  });
};

/* s11 (42.61 - 46.86s): 核心机制图 —— 青铜巨锚砸进估价数轴，调整永远不足 */
CH.s11 = function (fr, t, t0) {
  CH.darkDesk(fr, 1);
  const lt = t - t0;
  const anchorDrop = ss(lt, 0.08, 0.65, E.o3);
  const pullK = ss(lt, 0.90, 2.50, E.io3);
  const shake = lt >= 0.58 && lt < 0.88 ? Math.sin((lt - 0.58) * 70) * 6 * (1 - (lt - 0.58) / 0.30) : 0;

  fr.g({ at: [shake, shake * 0.5] }, () => {
    CH.parchmentCard(fr, 160, 105, 1600, 650);
    fr.text('锚定与调整（Anchoring & Adjustment）', 960, 168, { font: 'sansh', size: 36, color: COL.ink, track: 2 });
    fr.text('BRAIN HAS NO ABSOLUTE INTERNAL SCALE', 960, 212, { font: 'mono', size: 16, color: '#786953', track: 3 });

    // 数轴横线
    const axisY = 535, xL = 330, xR = 1560;
    fr.line(xL, axisY, xR, axisY, { color: '#3B2F24', w: 5 });
    for (let i = 0; i <= 10; i++) {
      const tx = lerp(xL, xR, i / 10);
      fr.line(tx, axisY - 14, tx, axisY + 14, { color: '#5A4B3C', w: 2.5 });
    }

    // 真实价值区（左）与第一眼高锚点（右）
    fr.circle(460, axisY, 13, { fill: COL.green, color: '#1F4B26', w: 2.5 });
    fr.text('客观真实价值', 460, axisY + 46, { font: 'sansh', size: 22, color: '#27592F' });

    const anchorX = 1430;
    fr.circle(anchorX, axisY, 14, { fill: COL.red, color: '#5E1109', w: 2.5 });
    fr.text('第一眼锚点', anchorX, axisY + 46, { font: 'sansh', size: 22, color: COL.redDeep });

    // 青铜巨锚砸落高锚端
    CH.bronzeAnchor(fr, anchorX, lerp(160, 382, anchorDrop), 0.72, { a: anchorDrop });

    // 估价游标往左回拉，但被铁链死死拽在半路（~1060），标注向左够不到的真实区
    const ptrX = lerp(1410, 1060, pullK);
    fr.line(482, axisY - 26, ptrX - 28, axisY - 26, { color: COL.green, w: 2.5, dash: [6, 8], a: 0.65 * pullK });
    fr.text('调整目标（始终拽不到）', lerp(482, ptrX - 28, 0.5), axisY - 50, {
      font: 'sansm', size: 17, color: '#27592F', a: pullK,
    });
    fr.line(anchorX - 18, axisY - 26, ptrX + 18, axisY - 26, { color: '#5A3A15', w: 6, dash: [14, 8], a: anchorDrop });
    fr.poly([[ptrX, axisY - 6], [ptrX - 24, axisY - 56], [ptrX + 24, axisY - 56]], { fill: COL.redBright, color: '#5E1109', w: 2.5 });
    fr.rect(ptrX - 135, axisY - 138, 270, 70, { r: 8, fill: '#2B110E', color: COL.redBright, w: 2.2 });
    fr.text('大脑最终估值', ptrX, axisY - 114, { font: 'sansm', size: 17, color: '#FFB8AB' });
    fr.text('拽不动 · 调整永远不足', ptrX, axisY - 84, { font: 'sansh', size: 20, color: '#FFF0EC' });
  });
};

/* s12 (46.86 - 51.11s): Study 4 —— 锚光照亮支持锚点的记忆与证据 */
CH.s12 = function (fr, t, t0) {
  CH.darkDesk(fr, 1);
  const lt = t - t0;
  const scanK = ss(lt, 0.25, 1.50, E.o3);

  fr.text('SELECTIVE ACCESSIBILITY · 选择性信息提取（实验四实锤）', 960, 88, {
    font: 'mono', size: 17, color: COL.gold, track: 2.5,
  });

  // 左侧卷宗卡，右侧青铜锚射出聚光束
  CH.parchmentCard(fr, 180, 140, 1040, 585);
  fr.text('大脑会自动在记忆里，只提取“符合锚点”的证据', 700, 206, { font: 'sansh', size: 28, color: COL.ink });

  // 聚光束从锚（x=1520, y=420）射向红框词条
  if (scanK > 0.02) {
    fr.poly([[1480, 395], [1480, 445], [760, 520], [760, 270]], {
      fill: fr.grad(1480, 420, 760, 400, [[0, COL.goldHi, 0.28 * scanK], [1, COL.gold, 0.03]]),
    });
  }

  const items = [
    { y: 315, hot: true,  title: '“第 12 次累犯 · 毫无悔意”', sub: '高锚「9」激活从重记忆 → 极速放大' },
    { y: 445, hot: true,  title: '“必须严惩 · 提高震慑力”', sub: '主动替荒谬数字编造合理辩护' },
    { y: 585, hot: false, title: '“涉案金额较小 / 属轻微初衷”', sub: '与锚点矛盾的细节 → 被大脑自动屏蔽' },
  ];
  items.forEach(it => {
    if (it.hot) {
      fr.rect(240, it.y - 48, 920, 96, { r: 10, fill: '#33110F', color: COL.redBright, w: 2.5, a: 0.92, glow: 12 * scanK, glowColor: COL.red });
      fr.text(it.title, 275, it.y - 14, { font: 'sansh', size: 24, color: '#FFF0EC', align: 'l' });
      fr.text(it.sub, 275, it.y + 20, { font: 'sansm', size: 18, color: '#FFB8AC', align: 'l' });
    } else {
      fr.rect(240, it.y - 44, 920, 88, { r: 10, fill: '#CCC1AA', color: '#9E927B', w: 1.5, a: 0.45 });
      fr.text(it.title, 275, it.y - 12, { font: 'sansm', size: 22, color: '#6E6352', align: 'l' });
      fr.text(it.sub, 275, it.y + 18, { font: 'sansm', size: 17, color: '#827664', align: 'l' });
    }
  });

  // 右侧青铜巨锚 + 高锚「9」挂牌
  CH.bronzeAnchor(fr, 1540, 400, 0.95);
  CH.priceTag(fr, 1540, 625, '第一眼高锚', '先入为主 · 找理由', { w: 260, h: 80, tone: 'red', priceSize: 23 });
};

})(window);
