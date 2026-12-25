(() => {
'use strict';

/* ==================== 基础配色与常量（暖胡桃木 + 羊皮纸 + 鎏金 · 终章） ==================== */
const W = 1920, H = 1080, TAU = Math.PI * 2, PI = Math.PI;
const gold = '#edcb86', goldDk = '#9e6a2e', cream = '#fff0d0', white = '#fff6de';
const ink = '#321e14', wine = '#a83222', rust = '#f06a4a', jade = '#1c7c66', mint = '#78e8bc';
const dark = '#140c08', slate = '#7c8b96';

let c, seed = 707;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, k) => a + (b - a) * k;
const smooth = x => x * x * (3 - 2 * x);
const E = (t, a, b) => smooth(clamp((t - a) / (b - a)));
const Eout = (t, a, b) => { const u = clamp((t - a) / (b - a)); return 1 - Math.pow(1 - u, 3); };
const EinOut = (t, a, b) => { const u = clamp((t - a) / (b - a)); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
const pulse = (t, a, b) => Math.sin(PI * clamp((t - a) / (b - a)));

/* ==================== 基础绘图工具 ==================== */
function group(x, y, s = 1, r = 0, fn) {
  c.save(); c.translate(x, y); c.scale(s, s); if (r) c.rotate(r); fn(); c.restore();
}
function fade(k, fn) { if (k <= 0.002) return; c.save(); c.globalAlpha *= clamp(k); fn(); c.restore(); }
function box(x, y, w, h, f) { c.fillStyle = f; c.fillRect(x, y, w, h); }
function round(x, y, w, h, r, f, stroke, lw = 2) {
  c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, r);
  if (f) { c.fillStyle = f; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
function circle(x, y, r, f, stroke, lw = 2) {
  c.beginPath(); c.arc(x, y, r, 0, TAU);
  if (f) { c.fillStyle = f; c.fill(); }
  if (stroke) { c.lineWidth = lw; c.strokeStyle = stroke; c.stroke(); }
}
function oval(x, y, rx, ry, f, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU); c.fillStyle = f; c.fill();
}
function poly(pts, f, stroke, lw = 2) {
  c.beginPath();
  for (let i = 0; i < pts.length; i += 2) {
    if (i === 0) c.moveTo(pts[i], pts[i + 1]); else c.lineTo(pts[i], pts[i + 1]);
  }
  c.closePath();
  if (f) { c.fillStyle = f; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
function line(pts, col, lw = 2, dash = null) {
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  if (dash) c.setLineDash(dash);
  c.beginPath();
  for (let i = 0; i < pts.length; i += 2) {
    if (i === 0) c.moveTo(pts[i], pts[i + 1]); else c.lineTo(pts[i], pts[i + 1]);
  }
  c.strokeStyle = col; c.lineWidth = lw; c.stroke();
  c.restore();
}
function grad(g, ...cols) { cols.forEach((v, i) => g.addColorStop(i / (cols.length - 1), v)); return g; }
function vGrad(a, b, ...cols) { return grad(c.createLinearGradient(0, a, 0, b), ...cols); }
function hGrad(a, b, ...cols) { return grad(c.createLinearGradient(a, 0, b, 0), ...cols); }
function glow(x, y, r, col) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
}
function star(x, y, r, col = gold) {
  const p = [];
  for (let i = 0; i < 8; i++) {
    const a = i * PI / 4, d = i % 2 ? r * 0.3 : r;
    p.push(x + Math.sin(a) * d, y - Math.cos(a) * d);
  }
  poly(p, col);
}
function rule(x, y, len, col = '#edcb86b0') {
  box(x - len / 2, y - 0.8, len, 1.6, col);
  star(x - len / 2, y, 6, col); star(x + len / 2, y, 6, col);
}
function txt(s, x, y, size, col = cream, weight = 700, font = 'VK Serif', align = 'center') {
  c.fillStyle = col; c.font = `${weight} ${size}px "${font}"`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillText(String(s), x, y);
}
function foil(y, h) {
  return vGrad(y - h * 0.5, y + h * 0.5, '#c98d42', '#fff1bc', '#e8b968', '#995f27');
}
function goldTxt(s, x, y, size, weight = 700, font = 'VK Serif') {
  txt(s, x, y + 6, size, 'rgba(0,0,0,0.72)', weight, font);
  txt(s, x, y, size, foil(y, size), weight, font);
}
function clipRect(x, y, w, h, r = 0) {
  c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, r); c.clip();
}
function cache(w, h, fn) {
  const old = c, el = document.createElement('canvas');
  el.width = w; el.height = h; c = el.getContext('2d');
  c.translate(w / 2, h / 2); fn(); c = old; return el;
}
function stamp(img, x = 0, y = 0) { c.drawImage(img, x - img.width / 2, y - img.height / 2); }

/* ==================== 离屏缓存背景与复用资产 ==================== */
let deskBg, parchmentCard, chartCard, finaleBg, campBg, cogWheel, dustMotes;

function paintWalnut(w, h) {
  box(-w / 2, -h / 2, w, h, vGrad(-h / 2, h / 2, '#5c311b', '#30180e', '#452213', '#1d0f0a'));
  for (let j = 0; j < h * 0.85; j++) {
    const y = rand() * h - h / 2, p = [];
    for (let x = -w / 2; x <= w / 2; x += 28) {
      p.push(x, y + 3.5 * Math.sin(y * 0.012 + x * 0.008) + Math.sin(x * 0.03 + y * 0.09));
    }
    line(p, rand() < 0.5 ? 'rgba(12,6,3,0.22)' : 'rgba(240,180,96,0.09)', 1 + rand() * 1.5);
  }
  box(-w / 2, -h / 2, w, h, grad(c.createRadialGradient(0, -40, 120, 0, -40, 1180), 'rgba(110,60,30,0.16)', 'rgba(20,9,6,0.58)', 'rgba(6,4,3,0.88)'));
}

function paintPaper(w, h) {
  box(-w / 2, -h / 2, w, h, grad(c.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2), '#b88f57', '#f1dcb0', '#fff0ce', '#e4c791', '#b68c57'));
  for (let i = 0; i < (w * h) / 42; i++) {
    box((rand() - 0.5) * w, (rand() - 0.5) * h, 1 + rand() * 4, 1, rand() < 0.5 ? 'rgba(90,50,15,0.12)' : 'rgba(255,255,255,0.26)');
  }
}

function paintCog() {
  const f = foil(0, 620);
  for (let i = 0; i < 36; i++) {
    group(0, 0, 1, (TAU * i) / 36, () => poly([-16, -280, -11, -315, 11, -315, 16, -280], f));
  }
  for (let i = 0; i < 8; i++) {
    group(0, 0, 1, (TAU * i) / 8, () => {
      poly([-30, -48, -19, -225, 19, -225, 30, -48], f);
      circle(0, -252, 8, dark);
    });
  }
  circle(0, 0, 258, null, f, 54);
  circle(0, 0, 245, null, '#24140a', 4);
  circle(0, 0, 62, dark, f, 30);
  circle(0, 0, 22, null, f, 10);
}

function paintFinaleBg() {
  // 终章电影感胡桃金殿背景：深琥珀径向光幕 + 放射鎏金细射线 + 精致同心星仪环
  box(-960, -540, 1920, 1080, vGrad(-540, 540, '#120a07', '#2c170d', '#1c0f09', '#090503'));
  glow(0, -60, 1060, 'rgba(232,164,68,0.22)');
  glow(0, -60, 560, 'rgba(255,212,126,0.18)');
  // 放射状柔和光芒
  for (let i = 0; i < 24; i++) {
    const a = (i * TAU) / 24;
    const g = c.createLinearGradient(0, -60, Math.cos(a) * 1200, -60 + Math.sin(a) * 1200);
    g.addColorStop(0, i % 2 ? 'rgba(237,203,134,0.08)' : 'rgba(237,203,134,0.03)');
    g.addColorStop(1, 'rgba(237,203,134,0)');
    c.save(); c.fillStyle = g;
    c.beginPath(); c.moveTo(0, -60);
    c.lineTo(Math.cos(a - 0.04) * 1200, -60 + Math.sin(a - 0.04) * 1200);
    c.lineTo(Math.cos(a + 0.04) * 1200, -60 + Math.sin(a + 0.04) * 1200);
    c.closePath(); c.fill(); c.restore();
  }
  // 精致暗金星仪同心圆刻度
  for (const r of [240, 390, 550, 740]) {
    circle(0, -40, r, null, 'rgba(237,203,134,0.10)', r === 550 ? 2 : 1.2);
  }
  for (let i = 0; i < 72; i++) {
    const a = (i * TAU) / 72;
    const r0 = i % 6 === 0 ? 536 : 544;
    line([Math.cos(a) * r0, -40 + Math.sin(a) * r0, Math.cos(a) * 556, -40 + Math.sin(a) * 556], 'rgba(237,203,134,0.22)', i % 6 === 0 ? 2.2 : 1);
  }
  // 细微木纹质感与星尘
  for (let i = 0; i < 120; i++) {
    circle((rand() - 0.5) * 1880, (rand() - 0.5) * 1020, 0.7 + rand() * 1.6, `rgba(255,228,166,${0.12 + rand() * 0.36})`);
  }
  box(-960, 210, 1920, 330, vGrad(210, 540, 'rgba(10,6,4,0)', 'rgba(8,5,4,0.82)', 'rgba(6,4,3,0.98)'));
}

function paintCampBg() {
  // 远古荒原夜空 + 远山轮廓 + 温暖地面
  box(-960, -540, 1920, 1080, vGrad(-540, 540, '#070a14', '#161420', '#2a1812', '#170d08'));
  for (let i = 0; i < 140; i++) {
    circle((rand() - 0.5) * 1900, -520 + rand() * 440, 0.6 + rand() * 1.5, `rgba(255,238,200,${0.18 + rand() * 0.50})`);
  }
  // 远山剪影
  poly([-960, 540, -960, 80, -680, -60, -400, 40, -140, -110, 180, 10, 460, -90, 760, 20, 960, -50, 960, 540], '#16100e');
  poly([-960, 540, -960, 160, -520, 70, -80, 150, 360, 65, 820, 145, 960, 110, 960, 540], '#20130d');
  // 营地岩石地面
  box(-960, 175, 1920, 365, vGrad(175, 540, '#2a1911', '#180e09', '#0b0604'));
  glow(0, 110, 640, 'rgba(240,126,38,0.22)');
}

function init() {
  seed = 707;
  deskBg = cache(W, H, () => paintWalnut(W, H));
  parchmentCard = cache(1260, 660, () => paintPaper(1260, 660));
  chartCard = cache(1460, 680, () => paintPaper(1460, 680));
  finaleBg = cache(W, H, paintFinaleBg);
  campBg = cache(W, H, paintCampBg);
  cogWheel = cache(680, 680, paintCog);
  dustMotes = Array.from({ length: 54 }, () => ({
    x: rand() * W, y: rand() * H, r: 1 + rand() * 2, sp: 9 + rand() * 18, ph: rand() * TAU,
  }));
}

/* ==================== 通用组件（字幕、全满 07/07 进度条、浮尘） ==================== */
function desk(t) {
  stamp(deskBg, 960, 540);
  fade(0.14, () => group(180, 190, 1.05, t * 0.035, () => stamp(cogWheel)));
  fade(0.11, () => group(1760, 740, 0.72, -t * 0.055, () => stamp(cogWheel)));
  glow(960 + Math.sin(t * 0.38) * 140, 300, 900, 'rgba(240,165,68,0.10)');
}

function motes(t) {
  for (const m of dustMotes) {
    const yy = (m.y - t * m.sp + H * 2) % H;
    const al = 0.22 + 0.14 * Math.sin(t * 1.9 + m.ph);
    circle(m.x, yy, m.r, `rgba(255,228,168,${al})`);
  }
}

function seriesBar(y) {
  txt('七 大 认 知 陷 阱     07 / 07', 960, y, 30, gold, 650, 'VK Sans');
  for (let i = 0; i < 7; i++) {
    box(762 + i * 57, y + 36, 48, 5, i === 6 ? '#fff0bd' : gold);
  }
}

function finish(s, col = cream, h = 62) {
  box(0, 800, W, 280, vGrad(800, 1080, 'rgba(10,6,4,0)', 'rgba(12,7,5,0.92)', 'rgba(8,5,4,0.99)'));
  if (!s) return;
  const fs = Math.min(h, 1680 / Math.max(1, s.length * 0.96));
  txt(s, 960, 932, fs, 'rgba(0,0,0,0.85)', 800, 'VK Serif');
  txt(s, 960, 927, fs, col, 800, 'VK Serif');
}

function headerTag(s, y = 78) {
  round(960, y, Math.min(760, s.length * 36 + 96), 56, 28, '#1a0f09e8', '#edcb86aa', 2);
  txt(s, 960, y, 27, gold, 700, 'VK Sans');
}

/* ==================== 共享主角：复古精雕黄铜天平 ==================== */
function drawBill(x, y, rot, isLoss, w = 228, h = 114) {
  group(x, y, 1, rot, () => {
    round(5, 8, w, h, 8, 'rgba(0,0,0,0.42)');
    if (!isLoss) {
      round(0, 0, w, h, 8, vGrad(-h / 2, h / 2, '#f7e1a0', '#d8a649', '#b8822a'), '#fff2be', 3);
      round(0, 0, w - 16, h - 16, 5, null, '#8f5d1a88', 1.8);
      circle(0, 0, 32, 'rgba(255,244,205,0.45)', '#8f5d1a77', 1.5);
      txt('+¥100', 0, 2, 42, '#2d1c0c', 900, 'VK Mono');
      txt('捡到', -w / 2 + 34, -h / 2 + 20, 17, '#5c3810', 800, 'VK Sans');
    } else {
      round(0, 0, w, h, 8, vGrad(-h / 2, h / 2, '#b83226', '#7d1b15', '#52110e'), rust, 3);
      round(0, 0, w - 16, h - 16, 5, null, '#ffb29e55', 1.8);
      // 撕裂纹理闪电裂痕
      line([-42, -h / 2 + 4, -18, -14, -30, 8, -4, 34, -14, h / 2 - 4], '#240705', 3.5);
      line([-40, -h / 2 + 4, -16, -14, -28, 8, -2, 34, -12, h / 2 - 4], 'rgba(255,190,165,0.42)', 1.2);
      txt('-¥100', 8, 2, 42, '#ffe8de', 900, 'VK Mono');
      txt('丢掉', -w / 2 + 34, -h / 2 + 20, 17, '#ffbdb0', 800, 'VK Sans');
    }
  });
}

function drawBrassScale(cx, cy, s, tiltRad, opts = {}) {
  const beamHalf = 315;
  const lx = -Math.cos(tiltRad) * beamHalf;
  const ly = -Math.sin(tiltRad) * beamHalf - 118;
  const rx = Math.cos(tiltRad) * beamHalf;
  const ry = Math.sin(tiltRad) * beamHalf - 118;
  const chainLen = 152;

  group(cx, cy, s, 0, () => {
    // 底座阴影
    oval(0, 194, 210, 26, 'rgba(0,0,0,0.48)');
    // 三层台阶式黄铜底座
    round(0, 182, 330, 32, 12, foil(182, 32), '#3b2412', 3);
    round(0, 158, 236, 26, 8, foil(158, 26), '#3b2412', 2.5);
    round(0, 138, 120, 20, 6, foil(138, 20), '#3b2412', 2);
    // 车削精雕立柱
    box(-14, -112, 28, 250, hGrad(-14, 14, '#7d4f20', '#ffe8a8', '#c88d3a', '#633c18'));
    oval(0, -18, 26, 12, foil(-18, 24));
    oval(0, 62, 30, 14, foil(62, 28));
    // 顶端平衡指针与弧形刻度
    c.beginPath(); c.arc(0, -118, 66, -PI * 0.85, -PI * 0.15);
    c.strokeStyle = 'rgba(237,203,134,0.45)'; c.lineWidth = 3; c.stroke();
    line([0, -118, Math.sin(tiltRad * 1.1) * 58, -118 - Math.cos(tiltRad * 1.1) * 58], cream, 3.5);

    // 倾斜横梁
    group(0, -118, 1, tiltRad, () => {
      round(0, 0, beamHalf * 2 + 26, 20, 10, vGrad(-10, 10, '#fff0bd', '#c88f3d', '#6e4318'), '#3a220f', 2.5);
      circle(-beamHalf, 0, 14, foil(0, 28), '#3b2412', 2.5);
      circle(beamHalf, 0, 14, foil(0, 28), '#3b2412', 2.5);
    });
    // 中央支点大圆钮
    circle(0, -118, 24, foil(-118, 48), '#2c180b', 4);
    circle(0, -118, 9, '#2c180b');

    // 左托盘（垂直悬吊）
    const drawPan = (px, py, isLoss, heavy) => {
      const topY = py, dishY = py + chainLen;
      // 三根悬链
      line([px, topY, px - 102, dishY], '#d4a657', 2.5);
      line([px, topY, px + 102, dishY], '#d4a657', 2.5);
      line([px, topY, px, dishY - 6], '#edd092', 1.8);
      // 物品放在盘上
      if (opts.showBills !== false) {
        drawBill(px, dishY - 58, isLoss ? 0.06 : -0.05, isLoss);
      }
      if (heavy && opts.weightBadge) {
        fade(opts.weightBadgeK ?? 1, () => {
          round(px + 20, dishY + 62, 198, 50, 25, '#591410ee', rust, 2.5);
          txt(opts.weightBadge, px + 20, dishY + 62, 24, '#ffdfd4', 850, 'VK Sans');
        });
      }
      // 黄铜弧形托盘
      c.beginPath();
      c.moveTo(px - 122, dishY);
      c.quadraticCurveTo(px, dishY + 46, px + 122, dishY);
      c.lineTo(px + 108, dishY - 6);
      c.quadraticCurveTo(px, dishY + 24, px - 108, dishY - 6);
      c.closePath();
      c.fillStyle = vGrad(dishY - 8, dishY + 34, '#fff1bf', '#cf9642', '#70441a');
      c.fill();
      c.strokeStyle = '#331d0c'; c.lineWidth = 2.5; c.stroke();
    };

    drawPan(lx, ly, false, false);
    drawPan(rx, ry, true, true);
  });
}

/* ==================== Bar 0：0.00–4.34s 天平猛倾奇观 ==================== */
function sceneScaleHook(t) {
  stamp(finaleBg, 960, 540);
  // 0.0–0.9s 平稳微晃，0.9–1.9s 猛向右倾砸下（弹簧回弹阻尼！）
  const drop = clamp((t - 0.85) / 0.85);
  const bounce = drop > 0 && drop < 1 ? Math.sin(drop * PI * 2.5) * 0.04 * (1 - drop) : 0;
  const tilt = mix(0.03 * Math.sin(t * 2.2), 0.31, EinOut(t, 0.85, 1.85)) + bounce;

  // 右侧落定瞬间暗红冲击波纹
  if (t > 1.65 && t < 3.4) {
    const rk = (t - 1.65) / 1.75;
    fade((1 - rk) * 0.55, () => circle(1270, 585, 80 + rk * 260, null, rust, 4));
  }
  drawBrassScale(960, 445, 1.06, tilt, {
    showBills: true,
    weightBadge: '痛感 ≈ 2 ×',
    weightBadgeK: Eout(t, 1.65, 2.2),
  });

  fade(1 - E(t, 3.85, 4.3), () => headerTag('同样的 100 块 · 心理分量', 74));
  finish(t < 2.15 ? '捡到 100 块的开心，抵得过丢 100 块吗？' : '抵不过——失去的痛感，是得到的两倍！', t < 2.15 ? cream : gold, 60);
}

/* ==================== Bar 1：4.34–8.59s 公平抛硬币赌局 ==================== */
function sceneCoinFlip(t) {
  const lt = t - 4.34;
  desk(t);

  // 左侧：反面卡片（-100 元）
  const split = EinOut(lt, 0.65, 1.45);
  fade(split, () => group(mix(960, 520, split), 425, 1, -0.025, () => {
    round(10, 14, 520, 470, 20, 'rgba(0,0,0,0.48)');
    round(0, 0, 520, 470, 18, vGrad(-235, 235, '#4c1612', '#260b09'), rust, 4);
    circle(0, -56, 86, vGrad(-142, 30, '#8f291f', '#4f1410'), '#ff9e8a', 4);
    txt('反面', 0, -56, 44, '#ffe5dc', 900, 'VK Serif');
    txt('你输 100 元', 0, 88, 52, '#ffd0c4', 900, 'VK Serif');
    round(0, 168, 250, 52, 26, '#2b0908', '#ff8c7888', 2);
    txt('50% 概率失去', 0, 168, 24, '#ffc4b8', 700, 'VK Sans');
  }));

  // 右侧：正面卡片（+??? 元）
  fade(split, () => group(mix(960, 1400, split), 425, 1, 0.025, () => {
    round(10, 14, 520, 470, 20, 'rgba(0,0,0,0.48)');
    round(0, 0, 520, 470, 18, vGrad(-235, 235, '#133a2f', '#0a201a'), mint, 4);
    circle(0, -56, 86, foil(-56, 172), '#3b2412', 4);
    txt('正面', 0, -56, 44, ink, 900, 'VK Serif');
    txt('我给你 ??? 元', 0, 88, 50, mint, 900, 'VK Serif');
    round(0, 168, 260, 52, 26, '#071713', '#78e8bc88', 2);
    txt('50% 概率得到', 0, 168, 24, mint, 700, 'VK Sans');
  }));

  // 中央高速翻转大金币
  const spinX = Math.max(0.14, Math.abs(Math.cos(lt * 5.2)));
  group(960, 415 - Math.sin(clamp(lt / 1.4) * PI) * 85, 1, 0, () => {
    c.save(); c.scale(spinX, 1);
    circle(0, 0, 108, foil(0, 216), '#3a220e', 6);
    circle(0, 0, 84, null, '#8f5d1a', 3);
    txt(Math.cos(lt * 5.2) >= 0 ? '¥' : '?', 0, 4, 84, '#2d1c0c', 900, 'VK Serif');
    c.restore();
  });

  finish(lt < 2.12 ? '来玩一局公平的抛硬币游戏：' : '反面，你输 100 元；正面，我给你钱。');
}

/* ==================== Bar 2：8.59–12.85s 筹码加码 101 → 150 → 200+ ==================== */
function drawChipStack(x, baseY, count, col, rimCol, label, status, statusCol, alpha) {
  fade(alpha, () => {
    for (let i = 0; i < count; i++) {
      const yy = baseY - i * 18;
      oval(x, yy + 7, 74, 24, 'rgba(0,0,0,0.42)');
      oval(x, yy + 5, 74, 23, '#1e120a');
      oval(x, yy, 74, 23, col);
      c.beginPath(); c.ellipse(x, yy, 60, 16, 0, 0, TAU);
      c.strokeStyle = rimCol; c.lineWidth = 3; c.setLineDash([12, 10]); c.stroke(); c.setLineDash([]);
    }
    const topY = baseY - (count - 1) * 18;
    round(x, topY - 62, 168, 56, 12, '#1b1009f0', statusCol, 3);
    txt(label, x, topY - 62, 30, cream, 900, 'VK Mono');
    round(x, baseY + 62, 154, 48, 24, status === '✓ 我玩!' ? '#0d3d2f' : '#4a1410', statusCol, 2.5);
    txt(status, x, baseY + 62, 24, status === '✓ 我玩!' ? mint : '#ffd0c4', 850, 'VK Sans');
  });
}

function sceneChipLadder(t) {
  const lt = t - 8.59;
  desk(t);

  // 赌桌墨绿暗毡台面
  round(960, 425, 1480, 620, 32, '#0e2820', gold, 8);
  round(960, 425, 1436, 576, 22, null, '#edcb8655', 2);
  txt('赌注测试：正面给多少，你才愿意赌「反面输 100」？', 960, 178, 30, gold, 750, 'VK Sans');
  rule(960, 222, 820, '#edcb8666');

  // 左侧固定：反面输 100
  drawChipStack(390, 565, 4, '#9b2b20', '#ffb5a8', '-100 元', '固定风险', rust, 1);
  txt('VS', 565, 515, 44, gold, 850, 'VK Mono');

  // 右侧依次加码三叠筹码
  drawChipStack(770, 565, 4, '#6e5232', gold, '+101 元', '✗ 不玩', '#d48272', Eout(lt, 0.25, 0.7));
  drawChipStack(1080, 565, 6, '#9c6f28', cream, '+150 元', '✗ 不够', rust, Eout(lt, 1.35, 1.8));
  drawChipStack(1410, 565, 9, '#1f8f6f', '#c8ffe8', '+200+ 元', '✓ 我玩!', mint, Eout(lt, 2.35, 2.85));

  // 数学期望提示标签（画在最上层）
  fade(Eout(lt, 0.7, 1.15), () => {
    round(770, 308, 226, 48, 24, '#13241ef0', '#edcb86aa', 2);
    txt('数学上已稳赚', 770, 308, 22, cream, 700, 'VK Sans');
  });
  fade(Eout(lt, 2.65, 3.15), () => {
    glow(1410, 440, 220, 'rgba(120,232,188,0.22)');
    round(1410, 272, 232, 50, 25, '#0c362ae8', mint, 2.5);
    txt('心理门槛 ≈ 2 倍!', 1410, 272, 22, mint, 850, 'VK Sans');
  });

  finish(lt < 2.12 ? '算账只要正面赢 101 块，你就稳赚。' : '可多数人，直到正面给到 200 块才肯玩！', lt < 2.12 ? cream : gold);
}

/* ==================== Bar 3：12.85–17.10s 1979 论文 + 2002 诺贝尔奖 ==================== */
function sceneNobelPaper(t) {
  const lt = t - 12.85;
  desk(t);

  // 左：1979 Econometrica 封面
  const k1 = Eout(lt, 0.08, 0.72);
  fade(k1, () => group(560, 425 + 28 * (1 - k1), 1, -0.035, () => {
    round(12, 16, 610, 540, 10, 'rgba(0,0,0,0.48)');
    round(0, 0, 610, 540, 8, vGrad(-270, 270, '#efe0be', '#e0c692'), '#8f6232', 4);
    box(-265, -212, 530, 4, ink);
    txt('ECONOMETRICA', 0, -172, 38, ink, 700, 'VK Latin');
    txt('Vol. 47, No. 2  ·  March 1979', 0, -124, 21, '#5f3b18', 650, 'VK Mono');
    box(-265, -96, 530, 1.5, '#6b5337');
    txt('PROSPECT THEORY', 0, -16, 44, wine, 700, 'VK Latin');
    txt('An Analysis of Decision under Risk', 0, 38, 25, ink, 500, 'VK Latin');
    rule(0, 96, 360, '#8f623288');
    txt('Daniel Kahneman  &  Amos Tversky', 0, 146, 26, '#3c2410', 700, 'VK Latin');
    txt('卡尼曼 & 特沃斯基 · 奠基之作', 0, 198, 24, '#6e4722', 700, 'VK Sans');
  }));

  // 右：2002 诺贝尔经济学奖烫金奖牌匾
  const k2 = Eout(lt, 0.65, 1.32);
  fade(k2, () => group(1350, 425 + 28 * (1 - k2), 1, 0.025, () => {
    round(12, 16, 680, 520, 20, 'rgba(0,0,0,0.52)');
    round(0, 0, 680, 520, 18, vGrad(-260, 260, '#3a2414', '#5b391e', '#26160b'), gold, 5);
    round(0, 0, 646, 486, 12, null, '#edcb8666', 2);
    // 浮雕诺贝尔金牌
    glow(0, -56, 190, 'rgba(255,216,125,0.28)');
    circle(0, -56, 118, foil(-56, 236), '#3b2412', 5);
    circle(0, -56, 98, null, '#7a4d18', 2.5);
    for (let i = 0; i < 16; i++) {
      const a = (i * TAU) / 16;
      circle(Math.cos(a) * 86, -56 + Math.sin(a) * 86, 3.2, '#7d4e16');
    }
    star(0, -96, 14, '#6b4214');
    txt('2002', 0, -46, 44, '#361e09', 900, 'VK Mono');
    txt('EST. 1969', 0, -4, 16, '#6e4516', 700, 'VK Mono');
    txt('NOBEL MEMORIAL PRIZE', 0, 112, 26, gold, 700, 'VK Mono');
    txt('诺贝尔经济学奖', 0, 162, 34, cream, 850, 'VK Serif');
    txt('将心理学洞见引入经济学', 0, 210, 22, '#d8be8f', 600, 'VK Sans');
  }));

  finish(lt < 2.1 ? '1979 年，卡尼曼与特沃斯基测出了人性真相：' : '人类对损失的厌恶，天然胜过对收益的渴望。');
}

/* ==================== Bar 4：17.10–21.35s LIFT 1 鎏金终章片名卡 ==================== */
function sceneTitle(t) {
  const q = t - 17.10;
  group(960, 540, 1.0 + 0.06 * E(q, 0, 4.25), 0, () => stamp(finaleBg));
  fade(0.16, () => group(960, 445, 1.18, q * 0.14, () => stamp(cogWheel)));
  seriesBar(128);
  goldTxt('损失厌恶', 960, 405, 178, 900, 'VK Serif');
  rule(960, 545, 860, gold);
  const sx = 530 + 860 * E(q, 0.05, 4.0);
  glow(sx, 545, 92, 'rgba(255,224,148,0.65)'); star(sx, 545, 12, white);
  txt('LOSS AVERSION  ·  1979  ·  FINAL CHAPTER', 960, 616, 26, '#e8cfa0', 600, 'VK Mono');
  finish('');
}

/* ==================== Bar 5–6：21.35–29.85s 前景理论 S 型价值曲线 ==================== */
function drawValueCurve(t) {
  desk(t);

  group(960, 425, 1, 0, () => {
    round(12, 16, 1460, 680, 14, 'rgba(0,0,0,0.5)');
    stamp(chartCard, 0, 0);
    round(0, 0, 1460, 680, 10, null, '#8f6232', 4);

    txt('前景理论 · 不对称价值函数曲线', 0, -286, 32, ink, 850, 'VK Sans');

    // 坐标原点略微偏上，让 -2.25 陡崖拥有充足展示空间
    const ox = 0, oy = -70;
    const xSpan = 480; // 100 元对应 480px
    const yUnit = 112; // 1.0 单位快乐对应 112px（-2.25 => +252px）

    // 浅网格
    for (const gx of [-480, -240, 240, 480]) line([gx, -220, gx, 232], 'rgba(92,58,24,0.14)', 1.5);
    for (const gy of [oy - yUnit, oy + yUnit, oy + yUnit * 2.25]) line([-560, gy, 560, gy], 'rgba(92,58,24,0.14)', 1.5);

    // 主坐标轴
    line([-580, oy, 580, oy], ink, 3.5);
    line([ox, 238, ox, -238], ink, 3.5);
    poly([592, oy, 574, oy - 9, 574, oy + 9], ink);
    poly([ox, -250, ox - 9, -232, ox + 9, -232], ink);

    txt('收益  (+)', 520, oy - 34, 24, jade, 800, 'VK Sans');
    txt('损失  (-)', -520, oy - 34, 24, wine, 800, 'VK Sans');
    txt('快乐', ox + 46, -222, 24, jade, 800, 'VK Sans');
    txt('痛苦', ox + 46, 224, 24, wine, 800, 'VK Sans');
    txt('O（现状）', ox - 76, oy + 32, 20, '#6c4d2e', 700, 'VK Sans');

    // Bar 5：右侧收益曲线 +100 -> +1.0（柔和上凹翡翠曲线）
    const pGain = Eout(t, 21.65, 23.65);
    if (pGain > 0.01) {
      const pts = [];
      const steps = 60;
      for (let i = 0; i <= Math.floor(steps * pGain); i++) {
        const u = i / steps;
        const x = ox + u * xSpan;
        const y = oy - Math.pow(u, 0.72) * yUnit;
        pts.push(x, y);
      }
      line(pts, jade, 7.5);
      const ex = ox + pGain * xSpan, ey = oy - Math.pow(pGain, 0.72) * yUnit;
      circle(ex, ey, 11, mint, jade, 3.5);
    }

    // Bar 6：左侧损失陡崖 -100 -> -2.25（猛烈下坠赤红曲线）
    const pLoss = Eout(t, 25.85, 27.75);
    if (pLoss > 0.01) {
      const pts = [];
      const steps = 60;
      for (let i = 0; i <= Math.floor(steps * pLoss); i++) {
        const u = i / steps;
        const x = ox - u * xSpan;
        const y = oy + Math.pow(u, 0.78) * (yUnit * 2.25);
        pts.push(x, y);
      }
      line(pts, wine, 8.5);
      const ex = ox - pLoss * xSpan, ey = oy + Math.pow(pLoss, 0.78) * (yUnit * 2.25);
      circle(ex, ey, 12, rust, wine, 3.5);
    }

    // 顶层虚线与文字徽章（绝对置于最顶层，防止线条压字）
    if (pGain > 0.92) {
      line([ox + xSpan, oy, ox + xSpan, oy - yUnit], '#1c7c6699', 2.5, [7, 6]);
      line([ox, oy - yUnit, ox + xSpan, oy - yUnit], '#1c7c6699', 2.5, [7, 6]);
      round(ox + xSpan - 96, oy - yUnit - 44, 212, 48, 10, jade, cream, 2);
      txt('+100 元 → +1.0', ox + xSpan - 96, oy - yUnit - 44, 22, cream, 800, 'VK Mono');
    }
    if (pLoss > 0.92) {
      const ly = oy + yUnit * 2.25;
      line([ox - xSpan, oy, ox - xSpan, ly], '#a83222aa', 2.5, [7, 6]);
      line([ox, ly, ox - xSpan, ly], '#a83222aa', 2.5, [7, 6]);
      // 置于曲线下方与虚线上方的空白三角区，零压线！
      round(ox - 265, ly - 38, 238, 48, 10, wine, cream, 2.5);
      txt('-100 元 → -2.25', ox - 265, ly - 38, 22, '#ffebe4', 850, 'VK Mono');

      // 纵轴左侧对比高度标注线 & 2.25× 爆点徽章
      fade(Eout(t, 27.55, 28.15), () => {
        line([ox + 26, oy - yUnit, ox + 26, oy], jade, 4);
        line([ox + 18, oy - yUnit, ox + 34, oy - yUnit], jade, 3);
        line([ox + 26, oy, ox + 26, ly], wine, 4);
        line([ox + 18, ly, ox + 34, ly], wine, 3);
        round(ox + 195, oy + yUnit * 1.18, 260, 66, 14, '#54120ef5', gold, 3.5);
        txt('痛感 ≈ 2.25 ×', ox + 195, oy + yUnit * 1.18, 32, '#ffe5b8', 900, 'VK Serif');
      });
    }

    txt('注：依据 Tversky & Kahneman (1992) J. Risk Uncertainty 损失厌恶参数 λ ≈ 2.25 示意', 0, 296, 20, '#6c4d2e', 600, 'VK Sans');
  });

  if (t < 25.60) finish(t < 23.45 ? '在心理学家的「价值曲线」上，' : '得到 100 块，曲线只微微抬起。');
  else finish(t < 27.70 ? '可失去 100 块，曲线却像悬崖一样坠落！' : '平均来说，痛感是快乐的 2.25 倍。', gold);
}

/* ==================== Bar 7–9：29.85–42.61s 1990 康奈尔马克杯实验 ==================== */
function drawCornellMug(x, y, s = 1) {
  group(x, y, s, 0, () => {
    oval(4, 118, 108, 22, 'rgba(0,0,0,0.45)');
    // 右侧弧形把手
    c.beginPath(); c.arc(82, 4, 48, -PI * 0.48, PI * 0.48);
    c.strokeStyle = '#efe3c9'; c.lineWidth = 22; c.lineCap = 'round'; c.stroke();
    c.strokeStyle = '#b4976b'; c.lineWidth = 4; c.stroke();
    // 陶瓷杯身
    poly([-84, -90, 84, -90, 74, 102, -74, 102], hGrad(-84, 84, '#d3c19e', '#fff6e2', '#e8d7b6', '#b89f74'), '#856235', 3);
    // 底部圆弧收口
    oval(0, 102, 74, 16, '#c7b28a');
    // 康奈尔酒红徽带
    box(-79, -22, 158, 44, vGrad(-22, 22, '#9e261e', '#6f1812'));
    txt('CORNELL', 0, 1, 23, gold, 800, 'VK Mono');
    // 杯口与深烘咖啡液面
    oval(0, -90, 84, 22, '#fff4d8');
    oval(0, -90, 72, 16, '#432515');
    c.beginPath(); c.ellipse(0, -90, 84, 22, 0, 0, TAU); c.strokeStyle = '#9c7848'; c.lineWidth = 3; c.stroke();
    // 高光条
    box(-48, -72, 12, 152, 'rgba(255,255,255,0.28)');
  });
}

function sceneMugExperiment(t) {
  desk(t);

  // 顶部标题条
  headerTag('1990 康奈尔大学马克杯实验 · 禀赋效应', 78);

  // 左右双卡片：买家 vs 卖家
  round(510, 445, 580, 500, 22, '#102420e8', mint, 3.5);
  txt('没拿到杯子的人（买家）', 510, 245, 28, mint, 800, 'VK Sans');
  txt('“最多愿花多少钱买？”', 510, 290, 22, '#b9e8d6', 600, 'VK Sans');

  round(1410, 445, 580, 500, 22, '#2d1510e8', gold, 3.5);
  txt('刚拿到杯子的人（卖家）', 1410, 242, 28, gold, 800, 'VK Sans');
  // Bar 9 亮起「属于我」时平滑淡出旧副标题，杜绝文字叠压！
  const ownerSubFade = t >= 38.35 ? 1 - Eout(t, 38.35, 38.75) : 1;
  fade(ownerSubFade, () => txt('“最少要多少钱才肯卖？”', 1410, 286, 22, '#efd6a6', 600, 'VK Sans'));

  // 马克杯从中央滑向卖家一侧（Bar 7）
  const slideK = EinOut(t, 31.15, 32.85);
  const mugX = mix(960, 1410, slideK);
  const mugY = 432;

  // Bar 9：红色警示波纹 + 金色「属于我」光环
  if (t >= 38.35) {
    const lk = Eout(t, 38.50, 39.20);
    const wave = ((t - 38.35) * 0.9) % 1;
    fade(lk * (1 - wave) * 0.65, () => circle(mugX, mugY, 128 + wave * 165, null, rust, 5));
    fade(lk, () => {
      glow(mugX, mugY, 195, 'rgba(237,203,134,0.28)');
      circle(mugX, mugY, 128, null, gold, 4.5);
    });
  }

  drawCornellMug(mugX, mugY, 0.88);

  // Bar 8：中位出价拉开巨大鸿沟（留足杯底净空）
  if (t >= 34.10) {
    const bK = Eout(t, 34.30, 35.40);
    const sK = Eout(t, 35.25, 36.45);
    fade(bK, () => {
      round(510, 465, 350, 156, 18, '#0b2f26', mint, 3.5);
      txt('$2.87', 510, 448, 72, mint, 900, 'VK Mono');
      txt('中位愿意买价', 510, 506, 22, '#c5f0df', 700, 'VK Sans');
    });
    fade(sK, () => {
      round(1410, 624, 340, 114, 16, '#591610', rust, 3.5);
      txt('$7.12', 1410, 610, 58, '#ffd4c8', 900, 'VK Mono');
      txt('中位要求卖价', 1410, 656, 21, '#ffd9ce', 700, 'VK Sans');
    });
    // 中央倍差徽章
    fade(Eout(t, 36.15, 36.75), () => {
      round(960, 445, 226, 108, 16, '#241409f5', gold, 4);
      txt('≈ 2.5 ×', 960, 428, 44, gold, 900, 'VK Mono');
      txt('同款杯子差价', 960, 472, 22, cream, 700, 'VK Sans');
    });
  }

  // Bar 9 顶层「属于我」铭牌（稳坐圆环正上方，绝不压副标题与杯沿）
  if (t >= 38.35) {
    fade(Eout(t, 38.60, 39.15), () => {
      round(mugX, 286, 206, 48, 24, '#5b1610', gold, 3);
      txt('「属于我」', mugX, 286, 25, '#fff0ce', 850, 'VK Sans');
    });
  }

  txt('注：依据 Kahneman, Knetsch & Thaler (1990) JPE 实验 1 中位数结果', 960, 760, 21, '#d2b482', 550, 'VK Sans');

  if (t < 34.10) finish(t < 31.9 ? '1990 年的康奈尔杯子实验更扎心：' : '同一只马克杯，刚发到你手里——');
  else if (t < 38.35) finish(t < 36.2 ? '没拿到的人，最多只愿花 2.87 美元买；' : '刚拿到的人，却要价 7.12 美元才肯卖！', gold);
  else finish(t < 40.45 ? '杯子没变，只是它贴上了「属于我」——' : '卖掉它，大脑就会把它算成一次「失去」。', gold);
}

/* ==================== Bar 10：42.61–46.86s 远古篝火与口粮 ==================== */
function sceneAncient(t) {
  const lt = t - 42.61;
  stamp(campBg, 960, 540);

  // 中央跳跃篝火
  const flick = Math.sin(t * 14) * 8;
  group(960, 610, 1.05, 0, () => {
    glow(0, -60, 340, 'rgba(255,142,42,0.34)');
    // 木柴交叉
    poly([-95, 22, 85, -18, 92, 0, -88, 40], '#472814');
    poly([95, 22, -85, -18, -92, 0, 88, 40], '#5a3319');
    // 火焰三层
    poly([-54, 4, -34, -90 + flick, -8, -148 - flick * 0.7, 22, -96 + flick * 0.5, 52, -32, 48, 4], '#e85b1c');
    poly([-32, 4, -14, -74 - flick * 0.6, 8, -110 + flick * 0.5, 26, -64, 30, 4], '#f7a531');
    poly([-14, 4, 0, -52, 16, 4], '#fff0a8');
  });

  // 左卡：多摘一把果子（只是锦上添花）
  fade(Eout(lt, 0.15, 0.8), () => group(430, 385, 1, -0.02, () => {
    round(10, 12, 540, 390, 22, 'rgba(0,0,0,0.45)');
    round(0, 0, 540, 390, 20, '#10241ee8', mint, 3.5);
    // 浆果簇 + 绿叶果柄
    line([0, -96, 8, -118], '#7be6b8', 4);
    poly([8, -114, 34, -124, 42, -106, 16, -100], '#37b887');
    poly([4, -112, -24, -122, -32, -106, -4, -98], '#2d9e77');
    for (const [bx, by] of [[-48, -68], [0, -82], [46, -66], [-24, -34], [26, -34]]) {
      circle(bx, by, 22, '#2d9e77', '#b0f5dc', 2);
      circle(bx - 6, by - 7, 5, 'rgba(255,255,255,0.55)');
    }
    txt('多摘一把果子', 0, 44, 42, mint, 900, 'VK Serif');
    round(0, 118, 300, 54, 27, '#0a1c17', '#78e8bc88', 2);
    txt('锦上添花 · 照样能活', 0, 118, 25, cream, 750, 'VK Sans');
  }));

  // 右卡：丢掉现有口粮（生存危机）
  fade(Eout(lt, 0.75, 1.45), () => group(1490, 385, 1, 0.02, () => {
    round(10, 12, 540, 390, 22, 'rgba(0,0,0,0.5)');
    round(0, 0, 540, 390, 20, '#3a110ee8', rust, 4);
    // 立体空陶碗 + 裂纹警示
    c.beginPath(); c.arc(0, -64, 62, 0.02, PI - 0.02);
    c.fillStyle = vGrad(-64, -2, '#8c5636', '#4c2c19'); c.fill();
    c.strokeStyle = '#ff9d8a'; c.lineWidth = 3; c.stroke();
    oval(0, -64, 62, 16, '#241109');
    c.beginPath(); c.ellipse(0, -64, 62, 16, 0, 0, TAU);
    c.strokeStyle = '#ff9d8a'; c.lineWidth = 2.8; c.stroke();
    line([-20, -48, -6, -24, -14, -6, 8, -2], '#1a0604', 3.5);
    line([-18, -48, -4, -24, -12, -6, 10, -2], 'rgba(255,190,170,0.45)', 1.2);
    txt('丢掉现有口粮', 0, 44, 42, '#ffd4c8', 900, 'VK Serif');
    round(0, 118, 310, 54, 27, '#59110d', rust, 2.5);
    txt('生死攸关 · 可能饿死!', 0, 118, 25, '#ffe8df', 850, 'VK Sans');
  }));

  finish(lt < 2.12 ? '为什么我们进化出了这么「抠门」的大脑？' : '因为远古时期，少摘一把果子还能活，丢掉口粮却会饿死。', lt < 2.12 ? cream : gold, 56);
}

/* ==================== Bar 11：46.86–51.11s DNA 双螺旋 → 青铜保命大锁 ==================== */
function sceneDNALock(t) {
  const lt = t - 46.86;
  desk(t);

  // 左侧：3D 旋转鎏金 DNA 双螺旋
  group(560, 420, 1, 0, () => {
    glow(0, 0, 280, 'rgba(237,203,134,0.18)');
    const steps = 16;
    for (let i = 0; i < steps; i++) {
      const yy = mix(-235, 235, i / (steps - 1));
      const ph = i * 0.48 + lt * 2.1;
      const x1 = Math.sin(ph) * 126;
      const x2 = -x1;
      const z1 = Math.cos(ph);
      line([x1, yy, x2, yy], 'rgba(237,203,134,0.45)', 3.5);
      circle(x1, yy, 11 + z1 * 3.5, z1 > 0 ? gold : '#9c6e2f', '#382210', 2);
      circle(x2, yy, 11 - z1 * 3.5, z1 <= 0 ? rust : '#7d281f', '#382210', 2);
    }
    txt('数百万年自然选择', 0, 294, 28, gold, 750, 'VK Sans');
  });

  // 中央连接光流箭头
  fade(Eout(lt, 0.35, 1.0), () => {
    line([780, 420, 1080, 420], gold, 5, [10, 8]);
    poly([1098, 420, 1068, 402, 1068, 438], gold);
    round(936, 368, 178, 48, 24, '#241409f0', gold, 2.5);
    txt('刻进基因', 936, 368, 24, gold, 800, 'VK Sans');
  });

  // 右侧：沉稳厚重的青铜大锁（保命开关）
  const lk = Eout(lt, 0.65, 1.45);
  fade(lk, () => group(1340, 425, mix(0.86, 1.0, lk), 0, () => {
    glow(0, 10, 280, 'rgba(237,203,134,0.20)');
    // 锁环
    c.beginPath(); c.arc(0, -108, 92, PI, 0);
    c.lineWidth = 34; c.strokeStyle = hGrad(-100, 100, '#785026', '#f7dfa0', '#a36e2c'); c.stroke();
    c.lineWidth = 4; c.strokeStyle = '#331d0c'; c.stroke();
    // 锁体
    round(10, 56, 296, 260, 28, 'rgba(0,0,0,0.5)');
    round(0, 44, 296, 260, 28, vGrad(-86, 174, '#f0ce84', '#b87f32', '#6e451a'), '#361f0e', 5);
    round(0, 44, 256, 220, 18, null, '#fff0c466', 2);
    // 锁孔
    circle(0, 18, 30, '#1e1008');
    poly([-14, 24, 14, 24, 24, 112, -24, 112], '#1e1008');
    round(0, 228, 240, 56, 28, '#2b180be8', gold, 3);
    txt('保 命 开 关', 0, 228, 27, gold, 850, 'VK Sans');
  }));

  finish(lt < 2.12 ? '怕失去，不是你胆小或小气——' : '这是几百万年进化，刻进基因里的保命开关。', gold);
}

/* ==================== Bar 12：51.11–55.36s 日常 1 VIP 免费试用 7 天弹窗 ==================== */
function sceneVIP(t) {
  const lt = t - 51.11;
  desk(t);

  // 居中精精致手机框架
  group(960, 422, 1.02, -0.015, () => {
    round(12, 16, 440, 680, 48, 'rgba(0,0,0,0.54)');
    round(0, 0, 440, 680, 44, '#1b1d22', gold, 5);
    round(0, 0, 404, 636, 32, '#1d2430');
    // 顶部听筒
    round(0, -288, 120, 14, 7, '#0d1014');

    // VIP 权益卡片
    round(0, -180, 344, 118, 18, vGrad(-239, -121, '#f2d38c', '#c28b38'), '#fff2c4', 2);
    txt('VIP 免费试用 7 天', 0, -196, 30, '#2a1808', 900, 'VK Sans');
    txt('全部尊享权益 · 已激活', 0, -152, 20, '#5a3812', 750, 'VK Sans');

    const perks = ['✓  无限极速无广告', '✓  专属高阶 AI 工具', '✓  1 TB 云端空间备份'];
    perks.forEach((p, i) => {
      round(0, -64 + i * 68, 340, 54, 12, '#273142', '#3d4d66', 1.5);
      txt(p, -142, -64 + i * 68, 22, cream, 700, 'VK Sans', 'left');
    });

    // 底部按钮
    round(0, 205, 320, 62, 31, '#d9a444');
    txt('管理我的会员', 0, 205, 25, '#2b1808', 850, 'VK Sans');

    // 1.35s 弹出红色心理绑架挽留弹窗！
    const mk = Eout(lt, 1.15, 1.65);
    fade(mk, () => {
      round(0, 0, 404, 636, 32, 'rgba(6,8,12,0.58)');
      group(0, 0, mix(0.84, 1.0, mk), 0, () => {
        round(0, 0, 366, 306, 22, '#2d1210', rust, 4);
        txt('确认放弃', 0, -82, 36, '#ffd2c8', 900, 'VK Serif');
        txt('全部专属权益？', 0, -34, 34, '#ffd2c8', 900, 'VK Serif');
        txt('取消后你将立即失去云端备份与会员身份', 0, 22, 18, '#ffb8a8', 600, 'VK Sans');
        round(-82, 96, 148, 56, 28, '#4a3d3b', '#87726f', 1.5);
        txt('残忍放弃', -82, 96, 21, '#b8a8a6', 700, 'VK Sans');
        round(82, 96, 148, 56, 28, vGrad(68, 124, '#ffe19e', '#c9913b'), '#fff3c4', 2);
        txt('继续保留', 82, 96, 22, '#2a1808', 900, 'VK Sans');
      });
    });
  });

  // 左右悬浮注解标签
  fade(Eout(lt, 1.55, 2.05), () => {
    round(430, 422, 290, 82, 16, '#241409f0', gold, 3);
    txt('先制造「拥有感」', 430, 422, 27, gold, 800, 'VK Sans');
    round(1490, 422, 290, 82, 16, '#4d1410f0', rust, 3);
    txt('再放大「失去痛」', 1490, 422, 27, '#ffd2c8', 800, 'VK Sans');
  });

  finish(lt < 2.12 ? '商家早就把这套算法用到了极致：' : '先让你免费试用七天，再问你「忍心放弃吗」？');
}

/* ==================== Bar 13：55.36–59.61s 日常 2 双股市 K 线 ==================== */
function sceneStock(t) {
  const lt = t - 55.36;
  desk(t);

  const drawPanel = (cx, title, col, badge, pts, endTxt, isLoss) => {
    group(cx, 425, 1, 0, () => {
      round(10, 14, 720, 540, 22, 'rgba(0,0,0,0.48)');
      round(0, 0, 720, 540, 20, '#101419', col, 4);
      txt(title, 0, -212, 30, cream, 800, 'VK Sans');
      // 暗网格
      for (let i = -2; i <= 2; i++) line([-300, i * 62 + 12, 300, i * 62 + 12], 'rgba(255,255,255,0.08)', 1.5);
      // 绘制动画折线
      const prog = Eout(lt, 0.2, 2.0);
      const count = Math.max(2, Math.floor((pts.length / 2) * prog));
      line(pts.slice(0, count * 2), col, 7);
      const ex = pts[(count - 1) * 2], ey = pts[(count - 1) * 2 + 1];
      circle(ex, ey, 11, col, cream, 2.5);
      // 涨跌幅数字放在顶层
      round(180, -135, 190, 56, 12, isLoss ? '#4f1210' : '#0b362a', col, 2.5);
      txt(endTxt, 180, -135, 34, isLoss ? '#ffd0c4' : mint, 900, 'VK Mono');
      // 底部行为印章
      fade(Eout(lt, 1.55, 2.1), () => {
        round(0, 188, 360, 68, 34, isLoss ? '#591610' : '#0c3b2f', col, 3);
        txt(badge, 0, 188, 30, cream, 850, 'VK Sans');
      });
    });
  };

  drawPanel(545, '盈利的股票（微涨）', mint, '急着落袋 · 见好就卖',
    [-280, 90, -200, 68, -110, 82, -20, 34, 80, 10, 180, -24, 270, -48], '+10%', false);
  drawPanel(1375, '亏损的股票（深套）', rust, '锁死装瞎 · 死扛不卖',
    [-280, -70, -195, -52, -105, -22, -20, 26, 75, 42, 170, 92, 270, 126], '-40%', true);

  finish(lt < 2.12 ? '炒股时，涨 10% 就急着落袋为安，' : '亏 40% 却咬牙死扛，生怕一卖就变成真亏。');
}

/* ==================== Bar 14：59.61–63.86s 日常 3 铁链旧铜钥 vs 发光新金钥 ==================== */
function sceneKeys(t) {
  const lt = t - 59.61;
  desk(t);

  // 左：被粗铁链死死缠住的旧铜钥匙
  group(530, 425, 1, -0.05, () => {
    round(10, 12, 580, 490, 22, 'rgba(0,0,0,0.48)');
    round(0, 0, 580, 490, 20, '#2a1610e8', '#9c6c56', 3.5);
    // 生锈旧铜钥匙
    group(-10, -34, 1.05, -0.25, () => {
      circle(-96, 0, 58, null, '#8f6048', 22);
      box(-42, -12, 198, 24, '#8f6048');
      box(112, 12, 20, 44, '#8f6048');
      box(140, 12, 18, 34, '#8f6048');
    });
    // 缠绕铁链环
    for (let i = 0; i < 6; i++) {
      c.save(); c.translate(-120 + i * 48, -32 + Math.sin(i * 1.4) * 24);
      c.rotate(i % 2 ? 0.5 : -0.5);
      round(0, 0, 58, 28, 14, null, '#7e868e', 7);
      c.restore();
    }
    txt('早就消耗的旧选择', 0, 122, 34, '#e0c0ae', 850, 'VK Serif');
    txt('工作 · 关系 · 习惯', 0, 174, 23, '#a88f80', 650, 'VK Sans');
  });

  // 中央向左侧拉扯的阻力箭头
  const pull = Math.sin(lt * 6) * 8;
  group(960 + pull, 425, 1, 0, () => {
    line([80, 0, -68, 0], rust, 8);
    poly([-92, 0, -56, -24, -56, 24], rust);
    round(0, -62, 176, 48, 24, '#4a1410ee', rust, 2.5);
    txt('舍不得放', 0, -62, 23, '#ffd2c8', 800, 'VK Sans');
  });

  // 右：发光漂浮的新金钥匙
  group(1390, 425 + Math.sin(lt * 2.4) * 8, 1, 0.04, () => {
    round(10, 12, 580, 490, 22, 'rgba(0,0,0,0.48)');
    round(0, 0, 580, 490, 20, '#102620e8', gold, 3.5);
    glow(0, -34, 220, 'rgba(255,220,130,0.28)');
    group(0, -34, 1.08, -0.18, () => {
      circle(-96, 0, 58, null, foil(0, 120), 22);
      box(-42, -12, 198, 24, foil(0, 24));
      box(112, 12, 20, 44, foil(30, 44));
      box(140, 12, 18, 34, foil(30, 34));
      star(-96, -78, 16, white);
    });
    txt('眼前更好的新机会', 0, 122, 34, gold, 850, 'VK Serif');
    txt('因怕失去旧的 · 迟迟不敢接', 0, 174, 23, mint, 650, 'VK Sans');
  });

  finish(lt < 2.12 ? '甚至在人生和感情里，明明知道早就耗尽了，' : '我们还是因为怕失去，死死攥着旧东西不放。');
}

/* ==================== Bar 15：63.86–68.12s 解毒问句羊皮纸 + 铁链崩断 ==================== */
function sceneAntidote(t) {
  const lt = t - 63.86;
  desk(t);

  const k = Eout(lt, 0.1, 0.78);
  fade(k, () => group(960, 425, mix(0.95, 1, k), 0, () => {
    // 严格对齐 parchmentCard 1260×660 尺寸
    round(12, 16, 1260, 660, 10, 'rgba(0,0,0,0.52)');
    stamp(parchmentCard, 0, 0);
    round(0, 0, 1260, 660, 10, null, '#8f6232', 4);
    txt('ANTI-BIAS TEST  ·  RESET', 0, -212, 26, '#6e4722', 700, 'VK Mono');
    rule(0, -162, 680, '#8f623299');
    txt('“如果我现在还没有它，', 0, -48, 66, ink, 900, 'VK Serif');
    txt('还愿意花代价买回来吗？”', 0, 48, 66, wine, 900, 'VK Serif');
    rule(0, 134, 420, '#8f623288');

    // 底部象征执念的铁链在 lt=1.45s 崩断飞散
    const snap = EinOut(lt, 1.35, 2.25);
    const gap = snap * 86;
    for (let i = 0; i < 4; i++) {
      round(-195 - gap + i * 44, 214 + snap * (i === 3 ? 12 : 0), 50, 22, 11, null, '#5a4a3c', 6);
      round(195 + gap - i * 44, 214 + snap * (i === 3 ? 12 : 0), 50, 22, 11, null, '#5a4a3c', 6);
    }
    if (snap > 0.05 && snap < 0.75) {
      fade(1 - snap, () => star(0, 214, 34 * (1 + snap), gold));
    }
  }));

  finish(lt < 2.12 ? '下次舍不得放手时，换个方向问自己：' : '如果我现在没有它，还愿意花代价买回来吗？', gold);
}

/* ==================== Bar 16：68.12–72.37s 终章彩蛋：七枚徽章全部点亮 ==================== */
function sceneSeriesFinale(t) {
  const lt = t - 68.12;
  stamp(finaleBg, 960, 540);

  headerTag('《七大认知陷阱》 · 全系列七枚徽章点亮', 82);

  const traps = [
    { no: '01', name: '幸存者偏差', x: 375, y: 315 },
    { no: '02', name: '沉没成本',   x: 765, y: 315 },
    { no: '03', name: '锚定效应',   x: 1155, y: 315 },
    { no: '04', name: '巴纳姆效应', x: 1545, y: 315 },
    { no: '05', name: '证实偏差',   x: 565, y: 558 },
    { no: '06', name: '达克效应',   x: 960, y: 558 },
    { no: '07', name: '损失厌恶',   x: 1355, y: 558 },
  ];

  traps.forEach((tr, i) => {
    const lit = Eout(lt, 0.12 + i * 0.32, 0.62 + i * 0.32);
    const isLast = i === 6;
    group(tr.x, tr.y + (1 - lit) * 16, mix(0.92, isLast ? 1.08 : 1.0, lit), 0, () => {
      if (lit > 0.1) glow(0, 0, isLast ? 220 : 150, isLast ? 'rgba(255,216,120,0.36)' : 'rgba(237,203,134,0.18)');
      round(6, 10, 316, 178, 18, 'rgba(0,0,0,0.45)');
      round(0, 0, 316, 178, 16,
        lit > 0.5 ? vGrad(-89, 89, isLast ? '#613c18' : '#3a2312', isLast ? '#3b210d' : '#21130a') : '#1c120b',
        lit > 0.5 ? (isLast ? '#fff0bd' : gold) : '#59402b',
        isLast ? 4.5 : 3);
      txt(tr.no, 0, -40, 36, lit > 0.5 ? (isLast ? '#fff4d4' : gold) : '#6b523d', 900, 'VK Mono');
      rule(0, 0, 170, lit > 0.5 ? '#edcb86aa' : '#5a433055');
      txt(tr.name, 0, 42, 34, lit > 0.5 ? cream : '#7d6854', 850, 'VK Serif');
      if (isLast && lit > 0.65) star(124, -60, 18, '#fff2c2');
    });
  });

  finish(lt < 2.12 ? '看懂失去的痛，你就看完了全部七大认知陷阱。' : '它们都不是缺陷，只是大脑省力的老习惯。', gold);
}

/* ==================== Bar 17：72.37–76.63s 平衡天平全篇完结尾卡 ==================== */
function sceneEnding(t) {
  const lt = t - 72.37;
  group(960, 540, 1.0 + 0.04 * E(lt, 0, 4.25), 0, () => stamp(finaleBg));
  seriesBar(100);
  goldTxt('损失厌恶', 960, 286, 152, 900, 'VK Serif');
  rule(960, 390, 780, gold);

  // 归于平稳的黄铜天平（放下执念，回到平衡）
  const calmTilt = 0.025 * Math.sin(lt * 1.6);
  drawBrassScale(960, 580, 0.56, calmTilt, { showBills: false });
  round(960, 444, 340, 54, 27, '#2c170be8', gold, 2.5);
  txt('《七大认知陷阱》 全篇完', 960, 444, 24, '#ffe8b4', 800, 'VK Sans');

  txt('Kahneman & Tversky (1979), Econometrica 47(2)  ·  Tversky & Kahneman (1992)  ·  KKT (1990), JPE', 960, 762, 21, '#d8c094', 500, 'VK Mono');
  finish(lt < 1.9 ? '七大认知陷阱，到此全篇完结。' : '你最难放手的「100 块」是什么？', lt < 1.9 ? cream : gold, 62);
}

/* ==================== 主控时间轴（2299 帧 = 76.63s） ==================== */
VK.film({
  dur: 2299 / 30,
  theme: 'flat',
  bloom: 0.075,
  grain: 0.032,
  meta: { title: '七大认知陷阱 · 07 损失厌恶' },
  draw(fr, t) {
    c = fr.x;
    if (!deskBg) init();

    if (t < 4.34)       sceneScaleHook(t);
    else if (t < 8.59)  sceneCoinFlip(t);
    else if (t < 12.85) sceneChipLadder(t);
    else if (t < 17.10) sceneNobelPaper(t);
    else if (t < 21.35) sceneTitle(t);
    else if (t < 29.85) drawValueCurve(t);
    else if (t < 42.61) sceneMugExperiment(t);
    else if (t < 46.86) sceneAncient(t);
    else if (t < 51.11) sceneDNALock(t);
    else if (t < 55.36) sceneVIP(t);
    else if (t < 59.61) sceneStock(t);
    else if (t < 63.86) sceneKeys(t);
    else if (t < 68.12) sceneAntidote(t);
    else if (t < 72.37) sceneSeriesFinale(t);
    else                sceneEnding(t);

    motes(t);
    // 重拍微闪（17.10s LIFT 1 强暖金爆闪）
    for (const at of [4.34, 8.59, 12.85, 21.35, 25.60, 29.85, 34.10, 38.35, 42.61, 46.86, 51.11, 55.36, 59.61, 63.86, 68.12, 72.37]) {
      const v = E(t, at - 0.05, at) * (1 - E(t, at, at + 0.22));
      if (v > 0.005) fade(v * 0.14, () => box(0, 0, W, H, '#ffe3a8'));
    }
    const lift = E(t, 16.95, 17.10) * (1 - E(t, 17.10, 17.55));
    if (lift > 0.005) fade(lift * 0.48, () => box(0, 0, W, H, '#fff2cf'));
  },
});

/* ==================== 抖音三版封面（07 / 07 全满进度条 + 猛倾黄铜天平） ==================== */
window.paintCover = (canvas, w, h) => {
  canvas.width = w; canvas.height = h; c = canvas.getContext('2d');
  if (!deskBg) init();
  const tall = h > w, m = w / 2;
  group(m, h / 2, Math.max(w / W, h / H), 0, () => stamp(finaleBg));
  box(0, 0, w, h, vGrad(0, h, 'rgba(10,6,4,0.85)', 'rgba(10,6,4,0.18)', 'rgba(10,6,4,0.56)'));
  group(m - 960, 0, 1, 0, () => seriesBar(tall ? 112 : 68));

  const ty = tall ? 330 : 216;
  goldTxt('损失厌恶', m, ty, tall ? 204 : 172, 900, 'VK Serif');
  if (tall) {
    txt('失去100块，', m, 540, 92, white, 900, 'VK Serif');
    txt('比赚100块痛两倍？', m, 668, 86, gold, 900, 'VK Serif');
  } else {
    txt('失去100块，比赚100块痛两倍？', m, 368, 62, white, 900, 'VK Serif');
  }
  drawBrassScale(m, tall ? 1050 : (h === 1440 ? 1050 : 710), tall ? 1.12 : 0.92, 0.30, {
    showBills: true,
    weightBadge: '痛感 ≈ 2.25 ×',
    weightBadgeK: 1,
  });
};
})();
