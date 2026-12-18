/* shared_visuals.js — 《七大认知陷阱 · 03 锚定效应》暖胡桃典藏档案风 + 高精 3D 物理珠宝与青铜锚组件库 */
(function (G) {
'use strict';
const { W, H, clamp, lerp, seg, smooth, ss, E, rng, rgba, mix } = G.VK;

const CH = G.CH = G.CH || {};

const COL = CH.COL = {
  // 系列一：暖胡桃羊皮纸典藏色板
  stone: '#CFC3A9',
  stoneLight: '#E5DAC2',
  stoneDark: '#8F8268',
  stoneDeep: '#5C5240',
  paper: '#E4DAC2',
  paperEdge: '#C7BA9C',
  grid: '#B8AA8B',
  wood: '#332016',
  woodDark: '#1A100B',
  gold: '#EEC672',
  goldHi: '#FFF1CC',
  goldDark: '#A8792A',
  red: '#E04632',
  redBright: '#FC593F',
  redDeep: '#7A1B12',
  ink: '#221B17',
  green: '#62A86C',

  // 高精珠宝与金属补充色板
  velvet: '#0B111C',
  velvetDeep: '#060A12',
  pearlDark: '#11161F',
  peacock: '#38D4B2',
  iris: '#7D72FF',
  diamond: '#EAF5FF',
  emerald: '#18A868',
  ruby: '#D8223A',
  bronze: '#C2944B',
};

/** 暖胡桃木暗场桌面与顶部柔金聚光 */
CH.darkDesk = function (fr, a = 1) {
  if (a <= 0.01) return;
  fr.g({ a }, () => {
    const bg = fr.grad(0, 0, 0, H, [[0, '#1D130E'], [0.46, COL.wood], [1, '#120A07']]);
    fr.rect(0, 0, W, H, { fill: bg });
    for (let i = 0; i < 13; i++) {
      fr.rect(0, i * 74 + 12, W, 3, { fill: COL.woodDark, a: 0.36 });
    }
    fr.rect(0, 0, W, H, {
      fill: fr.rgrad(W / 2, 360, 50, 880, [
        [0, '#EEC672', 0.11],
        [0.55, '#6B4625', 0.05],
        [1, '#080504', 0.48],
      ]),
    });
  });
};

/** 复古羊皮纸档案卡（带阴影、工程网格、边框、四角铜钉） */
CH.parchmentCard = function (fr, bx, by, bw, bh, o = {}) {
  const a = o.a == null ? 1 : clamp(o.a);
  if (a <= 0.01) return;
  fr.g({ a }, () => {
    fr.rect(bx + 12, by + 16, bw, bh, { r: 8, fill: '#080503', a: 0.52 });
    fr.rect(bx, by, bw, bh, { r: 6, fill: o.paper || COL.paper, color: '#BDAC8A', w: 2.5 });
    const step = o.gridStep || 52;
    for (let x = bx + step; x < bx + bw; x += step) {
      fr.line(x, by + 14, x, by + bh - 14, { w: 1, color: COL.grid, a: 0.34 });
    }
    for (let y = by + step; y < by + bh; y += step) {
      fr.line(bx + 14, y, bx + bw - 14, y, { w: 1, color: COL.grid, a: 0.34 });
    }
    fr.rect(bx + 20, by + 18, bw - 40, bh - 36, { color: '#9E9074', w: 1.4, a: 0.65 });
    [[bx + 26, by + 24], [bx + bw - 26, by + 24], [bx + 26, by + bh - 24], [bx + bw - 26, by + bh - 24]].forEach(([px, py]) => {
      fr.circle(px + 2, py + 2.5, 7.5, { fill: '#000', a: 0.25 });
      fr.circle(px, py, 6.5, { fill: '#B58E4A', color: '#6E5020', w: 1.2 });
    });
  });
};

/** 精致珠宝价签牌（支持 dull / gold / red 三种情绪态） */
CH.priceTag = function (fr, cx, cy, sub, price, o = {}) {
  const a = o.a == null ? 1 : clamp(o.a);
  if (a <= 0.01) return;
  const tone = o.tone || 'gold';
  const w = o.w || 226;
  const h = o.h || 84;
  const rot = o.rot || 0;
  const bg = tone === 'dull' ? '#242933' : (tone === 'red' ? '#331110' : '#251D13');
  const border = tone === 'dull' ? '#586272' : (tone === 'red' ? COL.redBright : COL.gold);
  const subCol = tone === 'dull' ? '#95A1B2' : (tone === 'red' ? '#FFB5A8' : '#E7D1A4');
  const priceCol = tone === 'dull' ? '#C7D0DC' : (tone === 'red' ? '#FFF1EC' : COL.goldHi);

  fr.g({ at: [cx, cy], rot, s: o.s || 1, a }, () => {
    fr.rect(-w / 2 + 5, -h / 2 + 8, w, h, { r: 8, fill: '#000', a: 0.45 });
    fr.rect(-w / 2, -h / 2, w, h, {
      r: 8,
      fill: bg,
      color: border,
      w: tone === 'dull' ? 2 : 2.6,
      glow: tone === 'dull' ? 0 : 12,
      glowColor: border,
    });
    // 左上金/银孔眼
    if (o.hole !== false) {
      fr.circle(-w / 2 + 16, 0, 4.5, { fill: '#0B0C10', color: border, w: 1.5 });
    }
    fr.text(sub, 6, -h * 0.21, { font: 'sansm', size: o.subSize || 17, color: subCol, track: 1 });
    fr.text(price, 6, h * 0.19, {
      font: o.priceFont || 'sansh',
      size: o.priceSize || 28,
      color: priceCol,
      track: 1,
      glow: tone === 'dull' ? 0 : 8,
      glowColor: border,
    });
  });
};

/** 倾斜朱红印章 */
CH.stamp = function (fr, cx, cy, label, o = {}) {
  const a = o.a == null ? 1 : clamp(o.a);
  if (a <= 0.01) return;
  const w = o.w || 250;
  const h = o.h || 62;
  fr.g({ at: [cx, cy], rot: o.rot == null ? -0.09 : o.rot, s: o.s || 1, a }, () => {
    fr.rect(-w / 2, -h / 2, w, h, { r: 8, fill: '#2B0B08', color: COL.redBright, w: 3.5, a: 0.92, glow: 14, glowColor: COL.red });
    fr.rect(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12, { r: 5, color: COL.redBright, w: 1.4, a: 0.6 });
    fr.text(label, 0, 1, { font: o.font || 'sansh', size: o.size || 25, color: '#FFE6DF', track: 2.5 });
  });
};

/** 高精 3D 大溪地黑珍珠项链（含孔雀绿/紫蓝虹彩晕光、接触投影、悬链珠串与可选展托） */
CH.blackPearlStrand = function (fr, cx, cy, s = 1, o = {}) {
  const a = o.a == null ? 1 : clamp(o.a);
  if (a <= 0.01) return;
  const t = o.t || 0;
  const lustre = o.lustre == null ? 0.85 : clamp(o.lustre);
  const showBust = o.bust !== false;

  fr.g({ at: [cx, cy], s, a }, () => {
    // 丝绒半身展示托座
    if (showBust) {
      fr.path('M -110,122 L -78,-94 Q 0,-116 78,-94 L 110,122 Z', {
        fill: fr.grad(0, -108, 0, 122, [[0, '#1C2434'], [0.5, '#0F1521'], [1, '#080B12']]),
        color: '#3A465C',
        w: 1.8,
      });
      // 底座鎏金阶梯盘
      fr.ellipse(0, 122, 118, 22, {
        fill: fr.grad(-118, 0, 118, 0, [[0, '#5A3D15'], [0.45, COL.gold], [1, '#4A3110']]),
        color: '#2A1B08',
        w: 1.5,
      });
      fr.ellipse(0, 118, 108, 17, { fill: '#121824', color: COL.goldDark, w: 1 });
    }

    // 17 颗黑珍珠悬链线坐标
    const n = 17;
    const pts = [];
    for (let i = 0; i < n; i++) {
      const u = (i / (n - 1)) * 2 - 1; // -1 .. +1
      const ang = u * 1.18;
      const px = Math.sin(ang) * 92;
      const py = -12 + Math.cos(ang) * 92 - 42;
      const r = lerp(17.5, 11.2, Math.abs(u) * 0.92);
      pts.push({ x: px, y: py, r, u });
    }

    // 顶部细金搭扣链
    fr.path(`M ${pts[0].x},${pts[0].y - 6} Q 0,-106 ${pts[n - 1].x},${pts[n - 1].y - 6}`, {
      color: COL.goldDark,
      w: 2.4,
      a: 0.7 + lustre * 0.3,
    });
    fr.circle(0, -82, 5.5, { fill: COL.gold, color: '#6E4C1B', w: 1.4, a: 0.7 + lustre * 0.3 });

    // 先绘制投影与细金串绳
    pts.forEach((p, idx) => {
      if (idx > 0) {
        fr.line(pts[idx - 1].x, pts[idx - 1].y, p.x, p.y, { color: '#6A5328', w: 2 });
      }
      fr.circle(p.x + 3.5, p.y + 6.5, p.r * 1.02, { fill: '#000', a: 0.45 });
    });

    // 再逐颗绘制 3D 珠体与孔雀绿/紫蓝虹彩
    pts.forEach((p, idx) => {
      const shimmer = 0.85 + 0.15 * Math.sin(t * 2.8 + idx * 0.55);
      // 珠体暗球面渐变
      fr.circle(p.x, p.y, p.r, {
        fill: fr.rgrad(p.x - p.r * 0.32, p.y - p.r * 0.32, p.r * 0.08, p.r * 1.08, [
          [0, mix('#4A5568', '#687C94', lustre), 1],
          [0.32, mix('#232B38', '#263448', lustre), 1],
          [0.72, '#10151E', 1],
          [1, '#05070B', 1],
        ]),
        color: '#070A0F',
        w: 0.8,
      });

      // 大溪地标志性孔雀绿 + 紫蓝虹彩环（随光强显影）
      if (lustre > 0.08) {
        const irisColor = idx % 2 === 0 ? COL.peacock : COL.iris;
        fr.circle(p.x, p.y, p.r * 0.9, {
          fill: fr.rgrad(p.x + p.r * 0.15, p.y + p.r * 0.18, p.r * 0.05, p.r * 0.85, [
            [0, irisColor, 0.48 * lustre * shimmer],
            [0.55, COL.peacock, 0.22 * lustre * shimmer],
            [1, '#000', 0],
          ]),
        });
      }

      // 偏左上镜面主高光 + 微弱右下环境反光
      fr.ellipse(p.x - p.r * 0.33, p.y - p.r * 0.34, p.r * 0.26, p.r * 0.17, {
        rot: -0.65,
        fill: '#FFFFFF',
        a: (0.28 + 0.64 * lustre) * shimmer,
      });
      if (lustre > 0.3) {
        fr.ellipse(p.x + p.r * 0.38, p.y + p.r * 0.40, p.r * 0.22, p.r * 0.11, {
          rot: -0.65,
          fill: COL.goldHi,
          a: 0.26 * lustre,
        });
      }
    });
  });
};

/** 传统暖白珍珠项链（用于第 2 镜并排对比） */
CH.whitePearlStrand = function (fr, cx, cy, s = 1, o = {}) {
  const a = o.a == null ? 1 : clamp(o.a);
  if (a <= 0.01) return;
  fr.g({ at: [cx, cy], s, a }, () => {
    const n = 15;
    const pts = [];
    for (let i = 0; i < n; i++) {
      const u = (i / (n - 1)) * 2 - 1;
      const ang = u * 1.15;
      pts.push({
        x: Math.sin(ang) * 86,
        y: -10 + Math.cos(ang) * 86 - 38,
        r: lerp(16, 10.5, Math.abs(u) * 0.9),
      });
    }
    fr.path(`M ${pts[0].x},${pts[0].y - 5} Q 0,-96 ${pts[n - 1].x},${pts[n - 1].y - 5}`, { color: COL.gold, w: 2 });
    fr.circle(0, -76, 5, { fill: COL.gold });
    pts.forEach(p => fr.circle(p.x + 3, p.y + 5.5, p.r, { fill: '#2B2218', a: 0.28 }));
    pts.forEach(p => {
      fr.circle(p.x, p.y, p.r, {
        fill: fr.rgrad(p.x - p.r * 0.32, p.y - p.r * 0.32, p.r * 0.06, p.r * 1.05, [
          [0, '#FFFFFF', 1],
          [0.35, '#FFF5E4', 1],
          [0.78, '#D7C4A8', 1],
          [1, '#9A8468', 1],
        ]),
        color: '#8D775C',
        w: 0.8,
      });
      fr.ellipse(p.x - p.r * 0.33, p.y - p.r * 0.34, p.r * 0.24, p.r * 0.15, { rot: -0.6, fill: '#FFFFFF', a: 0.9 });
    });
  });
};

/** 高精多面体明亮切工巨钻 */
CH.diamondGem = function (fr, cx, cy, r = 52, t = 0, o = {}) {
  const a = o.a == null ? 1 : clamp(o.a);
  if (a <= 0.01) return;
  const facets = 12;
  fr.g({ at: [cx, cy], a }, () => {
    fr.glow(0, 0, r * 2.1, '#B8E5FF', 0.28);
    // 4 枚金爪底座
    for (let k = 0; k < 4; k++) {
      const ang = Math.PI / 4 + (k * Math.PI) / 2;
      const px = Math.cos(ang) * r * 1.02, py = Math.sin(ang) * r * 1.02;
      fr.circle(px, py, r * 0.13, { fill: COL.gold, color: '#6E4C1B', w: 1.5 });
    }
    // 冠部刻面多边形
    const outer = [], inner = [];
    for (let i = 0; i < facets; i++) {
      const ang = (i * Math.PI * 2) / facets;
      outer.push([Math.cos(ang) * r, Math.sin(ang) * r]);
      inner.push([Math.cos(ang + 0.12) * r * 0.56, Math.sin(ang + 0.12) * r * 0.56]);
    }
    for (let i = 0; i < facets; i++) {
      const ni = (i + 1) % facets;
      const bright = 0.5 + 0.5 * Math.sin(i * 1.7 + t * 2.0);
      const col = i % 2 === 0 ? mix('#9ED4FA', '#FFFFFF', bright) : mix('#5D8DB8', '#D6EEFF', bright);
      fr.poly([outer[i], outer[ni], inner[ni], inner[i]], { fill: col, color: '#EAF6FF', w: 0.9 });
    }
    // 中心八角台面
    fr.poly(inner, {
      fill: fr.grad(-r * 0.5, -r * 0.5, r * 0.5, r * 0.5, [[0, '#FFFFFF'], [0.5, '#DDF2FF'], [1, '#8CC3EC']]),
      color: '#FFFFFF',
      w: 1.3,
    });
    // 火彩十字星芒
    const sp = 0.72 + 0.28 * Math.sin(t * 3.8);
    const sx = -r * 0.24, sy = -r * 0.26;
    fr.glow(sx, sy, r * 0.55 * sp, '#FFFFFF', 0.85);
    fr.line(sx - r * 0.42 * sp, sy, sx + r * 0.42 * sp, sy, { color: '#FFFFFF', w: 2.2, a: 0.9 });
    fr.line(sx, sy - r * 0.42 * sp, sx, sy + r * 0.42 * sp, { color: '#FFFFFF', w: 2.2, a: 0.9 });
  });
};

/** 阶梯八角切工祖母绿 */
CH.emeraldGem = function (fr, cx, cy, r = 50, t = 0, o = {}) {
  const a = o.a == null ? 1 : clamp(o.a);
  if (a <= 0.01) return;
  const oct = (w, h, c) => [
    [-w + c, -h], [w - c, -h], [w, -h + c], [w, h - c],
    [w - c, h], [-w + c, h], [-w, h - c], [-w, -h + c],
  ];
  fr.g({ at: [cx, cy], a }, () => {
    fr.glow(0, 0, r * 1.9, COL.emerald, 0.26);
    const w = r * 0.82, h = r * 1.04;
    [[-w, -h], [w, -h], [w, h], [-w, h]].forEach(([px, py]) => {
      fr.circle(px * 0.96, py * 0.96, r * 0.12, { fill: COL.gold, color: '#6E4C1B', w: 1.4 });
    });
    fr.poly(oct(w, h, r * 0.24), { fill: '#0A4E32', color: '#8BF7C0', w: 1.6 });
    fr.poly(oct(w * 0.76, h * 0.78, r * 0.18), { fill: '#148F58', color: '#5AE8A3', w: 1.2 });
    fr.poly(oct(w * 0.50, h * 0.54, r * 0.12), {
      fill: fr.grad(-w * 0.4, -h * 0.5, w * 0.4, h * 0.5, [[0, '#72FFBD'], [0.45, '#1FC478'], [1, '#085E38']]),
      color: '#B5FFE0',
      w: 1.2,
    });
    const sp = 0.7 + 0.3 * Math.sin(t * 3.4 + 1.2);
    fr.line(-w * 0.36, -h * 0.38, w * 0.18, -h * 0.62, { color: '#FFFFFF', w: 2.5, a: 0.75 * sp });
  });
};

/** 椭圆形鸽血红宝石 */
CH.rubyGem = function (fr, cx, cy, r = 46, t = 0, o = {}) {
  const a = o.a == null ? 1 : clamp(o.a);
  if (a <= 0.01) return;
  fr.g({ at: [cx, cy], a }, () => {
    fr.glow(0, 0, r * 1.9, '#FF2C50', 0.28);
    const rx = r * 0.80, ry = r * 1.02;
    for (let k = 0; k < 4; k++) {
      const ang = Math.PI / 4 + (k * Math.PI) / 2;
      fr.circle(Math.cos(ang) * rx * 1.02, Math.sin(ang) * ry * 1.02, r * 0.12, { fill: COL.gold, color: '#6E4C1B', w: 1.4 });
    }
    fr.ellipse(0, 0, rx, ry, { fill: '#540815', color: '#FF9BAE', w: 1.6 });
    fr.ellipse(0, 0, rx * 0.74, ry * 0.76, {
      fill: fr.rgrad(-rx * 0.2, -ry * 0.22, r * 0.08, ry * 0.9, [
        [0, '#FF96AA', 1],
        [0.35, '#DF1D3B', 1],
        [0.85, '#7A0A1B', 1],
        [1, '#44040E', 1],
      ]),
      color: '#FF5D78',
      w: 1.1,
    });
    const sp = 0.72 + 0.28 * Math.sin(t * 3.6 + 2.1);
    fr.ellipse(-rx * 0.28, -ry * 0.30, rx * 0.22, ry * 0.13, { rot: -0.5, fill: '#FFFFFF', a: 0.88 * sp });
  });
};

/** 第五大道奢华丝绒拱门橱窗 */
CH.velvetShowcase = function (fr, cx, cy, w, h, o = {}) {
  const a = o.a == null ? 1 : clamp(o.a);
  if (a <= 0.01) return;
  const spotA = o.spotA == null ? 1 : clamp(o.spotA);
  fr.g({ at: [cx, cy], s: o.s || 1, a }, () => {
    // 阴影与深胡桃/镀金外框
    fr.rect(-w / 2 + 12, -h / 2 + 16, w, h, { r: 16, fill: '#050404', a: 0.56 });
    fr.rect(-w / 2, -h / 2, w, h, {
      r: 14,
      fill: fr.grad(0, -h / 2, 0, h / 2, [[0, '#2C1D13'], [0.5, '#1B110B'], [1, '#120B07']]),
      color: COL.goldDark,
      w: 3.5,
    });
    // 深墨丝绒内衬
    const iw = w - 44, ih = h - 44;
    fr.rect(-iw / 2, -ih / 2, iw, ih, {
      r: 10,
      fill: fr.rgrad(0, -ih * 0.12, 30, iw * 0.65, [
        [0, '#182235', 1],
        [0.65, COL.velvet, 1],
        [1, COL.velvetDeep, 1],
      ]),
      color: '#5E4622',
      w: 1.6,
    });

    // 顶部暖金射灯光锥
    if (spotA > 0.02) {
      [-iw * 0.28, 0, iw * 0.28].forEach((sx, idx) => {
        const str = idx === 1 ? 0.22 * spotA : 0.13 * spotA;
        fr.poly([[sx - 18, -ih / 2], [sx + 18, -ih / 2], [sx + iw * 0.18, ih * 0.36], [sx - iw * 0.18, ih * 0.36]], {
          fill: fr.grad(0, -ih / 2, 0, ih * 0.36, [[0, COL.goldHi, str], [1, COL.gold, 0]]),
        });
        fr.rect(sx - 16, -ih / 2 - 2, 32, 6, { r: 2, fill: COL.gold, a: 0.85 * spotA });
      });
    }

    // 底部大理石阶梯展台
    fr.rect(-iw * 0.44, ih * 0.30, iw * 0.88, 22, { r: 4, fill: '#28303E', color: COL.goldDark, w: 1.5 });
    fr.rect(-iw * 0.48, ih * 0.30 + 22, iw * 0.96, 28, { r: 4, fill: '#191E28', color: '#4A3A20', w: 1.5 });

    // 可选顶部铭牌
    if (o.badge) {
      fr.rect(-190, -h / 2 - 16, 380, 34, { r: 6, fill: '#1A120C', color: COL.gold, w: 2 });
      fr.text(o.badge, 0, -h / 2 + 1, { font: 'latinm', size: 17, color: COL.goldHi, track: 3 });
    }
  });
};

/** 1978 纽约第五大道 Harry Winston 古典石灰岩门廊立面 */
CH.fifthAveFacade = function (fr, cx, baseY, s = 1, o = {}) {
  const a = o.a == null ? 1 : clamp(o.a);
  if (a <= 0.01) return;
  const lit = o.lit == null ? 1 : clamp(o.lit);
  fr.g({ at: [cx, baseY], s, a }, () => {
    // 底座两级石阶
    fr.rect(-330, -14, 660, 14, { fill: COL.stoneDeep, color: '#2B241B', w: 2 });
    fr.rect(-308, -28, 616, 14, { fill: COL.stoneDark, color: '#2B241B', w: 2 });

    // 主体石灰岩墙面
    fr.rect(-286, -340, 572, 312, { fill: '#3A3228', color: COL.stoneDark, w: 3 });

    // 中央暖金玻璃拱门（正门主橱窗）
    fr.rect(-72, -230, 144, 202, {
      r: 4,
      fill: fr.grad(0, -230, 0, -28, [[0, rgba(COL.goldHi, 0.55 * lit)], [1, rgba(COL.goldDark, 0.25 * lit)]]),
      color: COL.gold,
      w: 3,
    });
    fr.line(0, -230, 0, -28, { color: COL.goldDark, w: 3 });
    fr.circle(-14, -120, 4, { fill: COL.goldHi });
    fr.circle(14, -120, 4, { fill: COL.goldHi });

    // 左右奢华亮金展示窗
    [-198, 198].forEach(wx => {
      fr.rect(wx - 48, -214, 96, 152, {
        r: 6,
        fill: fr.rgrad(wx, -155, 8, 95, [[0, '#2B364A', 1], [1, '#0C111B', 1]]),
        color: COL.gold,
        w: 2.8,
      });
      fr.glow(wx, -150, 55, COL.gold, 0.28 * lit);
      fr.circle(wx, -148, 10, { fill: COL.diamond, a: 0.75 * lit });
    });

    // 4 根古典圆石柱
    [-264, -110, 110, 264].forEach(px => {
      fr.rect(px - 15, -334, 30, 306, {
        fill: fr.grad(px - 15, 0, px + 15, 0, [[0, COL.stoneDark], [0.4, COL.stoneLight], [1, COL.stoneDeep]]),
        color: '#2B241B',
        w: 1.6,
      });
      fr.rect(px - 21, -340, 42, 14, { r: 2, fill: COL.stoneLight, color: '#2B241B', w: 1.5 });
      fr.rect(px - 20, -40, 40, 12, { r: 2, fill: COL.stoneDark, color: '#2B241B', w: 1.5 });
    });

    // 门楣与鎏金铭牌 HARRY WINSTON · FIFTH AVE
    fr.rect(-304, -396, 608, 56, { fill: '#1B1612', color: COL.gold, w: 3 });
    fr.text('HARRY WINSTON  ·  FIFTH AVE', 0, -368, { font: 'latinm', size: 24, color: COL.goldHi, track: 3.5, glow: 12, glowColor: COL.gold });
    fr.rect(-316, -414, 632, 18, { fill: COL.stone, color: '#2B241B', w: 2 });
  });
};

/** 古典重型青铜船锚（立体斜面高光 + 铆钉，供片名卡及后续章节复用） */
CH.bronzeAnchor = function (fr, cx, cy, s = 1, o = {}) {
  const a = o.a == null ? 1 : clamp(o.a);
  if (a <= 0.01) return;
  fr.g({ at: [cx, cy], rot: o.rot || 0, s, a }, () => {
    const metal = fr.grad(-90, -140, 90, 140, [
      [0, '#FFEAB8'],
      [0.32, '#D7A857'],
      [0.68, '#8E6224'],
      [1, '#4A310F'],
    ]);
    // 投影
    fr.g({ at: [6, 10], a: 0.42 }, () => {
      fr.circle(0, -126, 20, { color: '#000', w: 8 });
      fr.rect(-10, -108, 20, 210, { r: 4, fill: '#000' });
      fr.rect(-74, -76, 148, 16, { r: 6, fill: '#000' });
      fr.path('M -96,52 Q -46,128 0,124 Q 46,128 96,52', { color: '#000', w: 22 });
    });

    // 顶部锚环
    fr.circle(0, -126, 20, { color: COL.goldHi, w: 7.5 });
    fr.circle(0, -126, 20, { color: '#6E4C1B', w: 2 });

    // 锚横梁（Stock）
    fr.rect(-74, -76, 148, 16, { r: 6, fill: metal, color: '#422B0D', w: 2 });
    fr.circle(-74, -68, 11, { fill: COL.gold, color: '#422B0D', w: 2 });
    fr.circle(74, -68, 11, { fill: COL.gold, color: '#422B0D', w: 2 });

    // 锚主干（Shank）
    fr.rect(-11, -106, 22, 214, { r: 5, fill: metal, color: '#422B0D', w: 2.2 });
    fr.line(-4, -98, -4, 96, { color: COL.goldHi, w: 2, a: 0.55 });

    // 下弯双弧臂与尖爪（Arms & Flukes）
    fr.path('M -96,46 Q -52,130 0,124 Q 52,130 96,46', { color: '#5A3B12', w: 24 });
    fr.path('M -96,46 Q -52,130 0,124 Q 52,130 96,46', { color: COL.bronze, w: 18 });
    fr.path('M -92,48 Q -50,124 0,119 Q 50,124 92,48', { color: COL.goldHi, w: 3, a: 0.65 });

    // 左右三角尖爪
    fr.poly([[-116, 62], [-96, 18], [-70, 56]], { fill: metal, color: '#422B0D', w: 2 });
    fr.poly([[116, 62], [96, 18], [70, 56]], { fill: metal, color: '#422B0D', w: 2 });

    // 底座铆钉细节
    fr.circle(0, 118, 9, { fill: COL.goldHi, color: '#422B0D', w: 2 });
    fr.circle(0, -68, 6, { fill: COL.goldHi, color: '#422B0D', w: 1.5 });
  });
};

/** 立体圆角象牙骰子（1–6 点，支持旋转与红/黑高对比点数） */
CH.ivoryDie = function (fr, cx, cy, size = 86, pips = 3, o = {}) {
  const a = o.a == null ? 1 : clamp(o.a);
  if (a <= 0.01) return;
  const half = size / 2;
  const rad = size * 0.17;
  const pipMap = {
    1: [[0, 0]],
    2: [[-0.48, -0.48], [0.48, 0.48]],
    3: [[-0.48, -0.48], [0, 0], [0.48, 0.48]],
    4: [[-0.48, -0.48], [0.48, -0.48], [-0.48, 0.48], [0.48, 0.48]],
    5: [[-0.48, -0.48], [0.48, -0.48], [0, 0], [-0.48, 0.48], [0.48, 0.48]],
    6: [[-0.46, -0.50], [0.46, -0.50], [-0.46, 0], [0.46, 0], [-0.46, 0.50], [0.46, 0.50]],
  };
  fr.g({ at: [cx, cy], rot: o.rot || 0, s: o.s || 1, a }, () => {
    // 软阴影与立体厚度斜底面
    fr.rect(-half + 8, -half + 11, size, size, { r: rad, fill: '#000', a: 0.42 });
    fr.rect(-half + 4, -half + 6, size, size, { r: rad, fill: '#B6A27E', color: '#6E5A3B', w: 1.5 });
    // 主面暖象牙斜面渐变
    fr.rect(-half, -half, size, size, {
      r: rad,
      fill: fr.grad(-half, -half, half, half, [
        [0, '#FFFDF7'],
        [0.52, '#F3E7CE'],
        [1, '#D3C09B'],
      ]),
      color: o.border || '#A28B62',
      w: 2.2,
    });
    // 内面细凹框高光
    fr.rect(-half + 5, -half + 5, size - 10, size - 10, { r: rad * 0.78, color: '#FFFFFF', w: 1.2, a: 0.65 });

    const coords = pipMap[clamp(Math.round(pips), 1, 6)] || pipMap[1];
    const pr = pips === 1 ? size * 0.135 : size * 0.092;
    const pipCol = o.pipColor || (pips === 1 ? COL.red : '#241C16');
    coords.forEach(([ux, uy]) => {
      const px = ux * half * 0.96, py = uy * half * 0.96;
      fr.circle(px, py + 1.2, pr, { fill: '#FFFFFF', a: 0.65 });
      fr.circle(px, py, pr, { fill: pipCol, color: '#140E0B', w: 0.8 });
    });
  });
};

/** 司法胡桃木黄铜法槌与底座 */
CH.gavel = function (fr, cx, cy, s = 1, o = {}) {
  const a = o.a == null ? 1 : clamp(o.a);
  if (a <= 0.01) return;
  const hit = clamp(o.hit || 0);
  fr.g({ at: [cx, cy], s, a }, () => {
    // 撞击底座波纹
    if (hit > 0.02) {
      const rr = lerp(42, 130, hit);
      fr.ellipse(0, 52, rr, rr * 0.28, { color: COL.redBright, w: 3, a: (1 - hit) * 0.85 });
    }
    // 胡桃木响板底座
    fr.ellipse(0, 62, 74, 18, { fill: '#080504', a: 0.45 });
    fr.ellipse(0, 54, 70, 17, { fill: '#2B180E', color: COL.goldDark, w: 2 });
    fr.ellipse(0, 48, 54, 13, { fill: '#4A2B18', color: COL.gold, w: 1.6 });

    // 可旋转槌头与长柄
    fr.g({ at: [48, 12], rot: o.rot == null ? -0.32 : o.rot }, () => {
      // 长柄（向右伸出）
      fr.rect(-20, -7, 132, 14, {
        r: 7,
        fill: fr.grad(0, -7, 0, 7, [[0, '#7B4C2E'], [0.5, '#4A2A17'], [1, '#26140A']]),
        color: '#1C0E07',
        w: 1.8,
      });
      // 末端黄铜套帽
      fr.rect(96, -8.5, 18, 17, { r: 4, fill: COL.gold, color: '#6E4C1B', w: 1.5 });

      // 主木槌头（居中于 [-48, 0]）
      fr.g({ at: [-48, 0] }, () => {
        fr.rect(-24, -44, 48, 88, {
          r: 8,
          fill: fr.grad(-24, 0, 24, 0, [[0, '#361D10'], [0.4, '#7E4D2E'], [1, '#241209']]),
          color: '#190C05',
          w: 2,
        });
        // 上下两圈亮黄铜箍与撞击帽
        fr.rect(-26, -34, 52, 10, { r: 3, fill: COL.gold, color: '#6E4C1B', w: 1.4 });
        fr.rect(-26, 24, 52, 10, { r: 3, fill: COL.gold, color: '#6E4C1B', w: 1.4 });
        fr.rect(-28, -48, 56, 10, { r: 4, fill: '#D9C398', color: '#5A4528', w: 1.4 });
        fr.rect(-28, 38, 56, 10, { r: 4, fill: '#D9C398', color: '#5A4528', w: 1.4 });
      });
    });
  });
};

/** 1974 复古 0–100 机械幸运转盘 */
CH.fortuneWheel = function (fr, cx, cy, r = 175, angle = 0, o = {}) {
  const a = o.a == null ? 1 : clamp(o.a);
  if (a <= 0.01) return;
  const hiVal = o.highlight; // 10 或 65
  const segs = 20;
  const step = (Math.PI * 2) / segs;

  fr.g({ at: [cx, cy], a }, () => {
    // 底层立架支柱阴影与木座
    fr.rect(-14, 0, 28, r + 42, { r: 6, fill: '#2B1B11', color: COL.goldDark, w: 2 });
    fr.rect(-96, r + 32, 192, 20, { r: 6, fill: '#3A2416', color: COL.gold, w: 2 });

    // 外圈深阴影与黄铜框
    fr.circle(5, 8, r + 14, { fill: '#000', a: 0.45 });
    fr.circle(0, 0, r + 13, { fill: '#3C2714', color: COL.gold, w: 4 });

    // 旋转盘面
    fr.g({ rot: angle }, () => {
      for (let i = 0; i < segs; i++) {
        const val = i * 5;
        const a0 = i * step - Math.PI / 2 - step / 2;
        const a1 = a0 + step;
        const isHi = hiVal != null && val === hiVal;
        const fillCol = isHi ? (hiVal >= 50 ? COL.red : '#D6A13C') : (i % 2 === 0 ? '#271D17' : '#DFD3B8');
        const pts = [[0, 0]];
        for (let k = 0; k <= 4; k++) {
          const ang = lerp(a0, a1, k / 4);
          pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        fr.poly(pts, { fill: fillCol, color: '#6E5532', w: 1.2 });

        // 标注数字（每 10 刻度及高亮数字）
        if (val % 10 === 0 || val === 65) {
          const mid = (a0 + a1) / 2;
          const tr = r * 0.77;
          fr.g({ at: [Math.cos(mid) * tr, Math.sin(mid) * tr], rot: mid + Math.PI / 2 }, () => {
            fr.text(String(val), 0, 0, {
              font: 'mono',
              size: isHi ? 22 : 16,
              color: isHi ? '#FFFFFF' : (i % 2 === 0 ? COL.goldHi : COL.ink),
              glow: isHi ? 10 : 0,
              glowColor: fillCol,
            });
          });
        }
      }
      // 外环小铜铆钉
      for (let i = 0; i < segs; i++) {
        const ang = i * step - Math.PI / 2 - step / 2;
        fr.circle(Math.cos(ang) * (r + 5), Math.sin(ang) * (r + 5), 3.6, { fill: COL.goldHi, color: '#5A3B12', w: 1 });
      }
    });

    // 中央静止黄铜轴帽
    fr.circle(0, 0, 28, { fill: '#2B1B11', color: COL.gold, w: 3.5 });
    fr.circle(0, 0, 12, { fill: COL.goldHi, color: '#5A3B12', w: 2 });

    // 顶部固定朱红倒三角指针
    fr.poly([[-16, -r - 22], [16, -r - 22], [0, -r + 16]], {
      fill: COL.redBright, color: '#FFF0E8', w: 2, glow: 10, glowColor: COL.red,
    });
  });
};

/** 1998 经典红白浓汤罐头 */
CH.soupCan = function (fr, cx, cy, s = 1, o = {}) {
  const a = o.a == null ? 1 : clamp(o.a);
  if (a <= 0.01) return;
  const w = 74, h = 104;
  fr.g({ at: [cx, cy], s, a }, () => {
    fr.ellipse(4, h / 2 + 4, w * 0.48, 10, { fill: '#000', a: 0.36 });
    // 上半经典红，下半奶白腰封
    fr.rect(-w / 2, -h / 2, w, h / 2, {
      fill: fr.grad(-w / 2, 0, w / 2, 0, [[0, '#8A1711'], [0.35, '#D42E22'], [0.75, '#B21E15'], [1, '#6E100B']]),
      color: '#520B07',
      w: 1.4,
    });
    fr.rect(-w / 2, 0, w, h / 2, {
      fill: fr.grad(-w / 2, 0, w / 2, 0, [[0, '#BDB29D'], [0.35, '#FAF3E6'], [0.75, '#E4D8C1'], [1, '#A69880']]),
      color: '#7D705B',
      w: 1.4,
    });
    // 腰际金线与底缘金属卷边
    fr.line(-w / 2, 0, w / 2, 0, { color: COL.gold, w: 2 });
    fr.ellipse(0, h / 2, w / 2, 9, { fill: '#A8AFB8', color: '#5A616B', w: 1.4 });
    // 顶部亮锡罐盖
    fr.ellipse(0, -h / 2, w / 2, 9.5, { fill: '#CFD6DF', color: '#6E7580', w: 1.6 });
    fr.ellipse(0, -h / 2, w * 0.36, 5.5, { color: '#9098A4', w: 1.2 });

    // 品牌红白双标签与金徽章
    fr.text('SOUP', 0, -24, { font: 'latinm', size: 15, color: '#FFF6E8', track: 1.5 });
    fr.circle(0, 0, 11, { fill: COL.gold, color: '#7D5718', w: 1.5 });
    fr.text('$0.79', 0, 26, { font: 'mono', size: 14, color: COL.redDeep, track: 0.5 });
  });
};

})(window);
