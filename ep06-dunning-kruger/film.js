(() => {
'use strict';

/* ==================== 基础配色与常量（暖胡桃木 + 羊皮纸 + 鎏金） ==================== */
const W = 1920, H = 1080, TAU = Math.PI * 2, PI = Math.PI;
const gold = '#edcb86', goldDk = '#9e6a2e', cream = '#fff0d0', white = '#fff6de';
const ink = '#321e14', wine = '#a83222', rust = '#f06a4a', jade = '#1c7c66', mint = '#78e8bc';
const dark = '#140c08', slate = '#7c8b96', lemon = '#ffe159';

let c, seed = 601;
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
let deskBg, parchmentCard, lemonNote, cogWheel, mountainBg, dustMotes;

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
  for (let i = 0; i < (w * h) / 40; i++) {
    box((rand() - 0.5) * w, (rand() - 0.5) * h, 1 + rand() * 4, 1, rand() < 0.5 ? 'rgba(90,50,15,0.13)' : 'rgba(255,255,255,0.28)');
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

function buildRidge(anchors, step = 16, rough = 18, phase = 1.7) {
  // 确定性分形山脊生成：主峰骨架 + 多频谐波起伏 + 岩脊微扰（彻底告别直线折线）
  const out = [];
  for (let i = 0; i < anchors.length - 1; i++) {
    const [x1, y1] = anchors[i], [x2, y2] = anchors[i + 1];
    const span = Math.max(1, Math.round(Math.abs(x2 - x1) / step));
    for (let s = 0; s < span; s++) {
      const u = s / span;
      const x = mix(x1, x2, u);
      const base = mix(y1, y2, smooth(u));
      // 端点处收敛为 0，保证主峰尖顶精准；山坡处叠加多频自然岩石起伏
      const env = Math.sin(PI * u);
      const n1 = Math.sin(x * 0.017 + phase * 1.9) * 0.55;
      const n2 = Math.sin(x * 0.043 + phase * 3.7 + 1.2) * 0.30;
      const n3 = Math.sin(x * 0.115 + phase * 7.1 + 2.4) * 0.15;
      const y = base + (n1 + n2 + n3) * rough * env;
      out.push([x, y]);
    }
  }
  out.push(anchors[anchors.length - 1]);
  return out;
}

function drawMountainRange(ridge, opts) {
  // 1. 山体主体渐变填充
  c.beginPath();
  c.moveTo(-980, 560);
  for (const [x, y] of ridge) c.lineTo(x, y);
  c.lineTo(980, 560);
  c.closePath();
  c.fillStyle = vGrad(opts.topY, 540, opts.cTop, opts.cMid, opts.cBot);
  c.fill();

  // 2. 在山体裁剪区内绘制真实立体受光/背光岩面切面 + 细微岩脉纹理
  c.save();
  c.clip();
  for (const pk of opts.peaks) {
    const [px, py] = pk;
    const h = 560 - py;
    // 从峰顶自然斜切向左侧/下方的宽阔山脊棱线（模拟真实阿尔卑斯大坡面）
    const spine = [[px, py]];
    let sx = px, sy = py;
    const driftDir = -1; // 棱线顺着光照斜向左下延伸，拉出宽广的右侧受光大面
    for (let k = 1; k <= 8; k++) {
      sy += h / 8;
      sx += driftDir * (14 + k * 6) + Math.sin(k * 1.7 + px * 0.015 + opts.seed) * 14;
      spine.push([sx, sy]);
    }
    // 背光冷暗面（宽阔左坡）
    c.beginPath();
    c.moveTo(px - opts.spanL * 1.45, 560);
    c.lineTo(px, py);
    for (const [qx, qy] of spine) c.lineTo(qx, qy);
    c.closePath();
    const shG = c.createLinearGradient(px - opts.spanL * 0.9, py, px, py + h * 0.72);
    shG.addColorStop(0, opts.shadowCol);
    shG.addColorStop(1, 'rgba(6,7,14,0)');
    c.fillStyle = shG; c.fill();

    // 迎光琥珀金大斜面（宽阔自然过渡，彻底告别窄三角形条纹）
    c.beginPath();
    c.moveTo(px, py);
    for (const [qx, qy] of spine) c.lineTo(qx, qy);
    c.lineTo(px + opts.spanR * 1.55, 560);
    c.closePath();
    const litG = c.createLinearGradient(px, py, px + opts.spanR * 1.05, py + h * 0.70);
    litG.addColorStop(0, opts.litCol);
    litG.addColorStop(0.55, opts.litMid);
    litG.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = litG; c.fill();

    // 柔和斜向岩脉纹理
    for (let r = 0; r < 5; r++) {
      const f = (r + 1) / 6;
      const rx1 = px + r * 14, ry1 = py + h * (0.06 + r * 0.06);
      const rx2 = px + opts.spanR * f * 1.15, ry2 = py + h * (0.42 + r * 0.11);
      line([rx1, ry1, mix(rx1, rx2, 0.45) + 18, mix(ry1, ry2, 0.42), rx2, ry2], opts.ribCol, 1.2);
    }
    // 柔化主脊棱线
    line(spine.flat(), opts.spineRim, 1.2);
  }
  c.restore();

  // 3. 柔和变宽逆光金边（仅沿迎光坡段点亮，绝非死板整条粗线）
  for (let i = 0; i < ridge.length - 1; i++) {
    const [x1, y1] = ridge[i], [x2, y2] = ridge[i + 1];
    const slope = (y2 - y1) / Math.max(1, x2 - x1);
    const sunFace = clamp((slope + 0.12) * 1.45, 0, 1);
    const al = opts.rimAlpha * (0.28 + 0.72 * sunFace);
    if (al > 0.02) {
      line([x1, y1, x2, y2], `rgba(255,214,136,${al.toFixed(3)})`, opts.rimW * (0.65 + 0.55 * sunFace));
    }
  }
}

function drawCloudBank(yCenter, hSpread, count, color, alpha, seedBase) {
  for (let i = 0; i < count; i++) {
    const u = i / Math.max(1, count - 1);
    const cx = mix(-1020, 1020, u) + Math.sin(i * 3.1 + seedBase) * 65;
    const cy = yCenter + Math.sin(i * 2.3 + seedBase) * hSpread;
    const rx = 210 + (Math.sin(i * 4.7 + seedBase) * 0.5 + 0.5) * 240;
    const ry = 36 + (Math.cos(i * 3.9 + seedBase) * 0.5 + 0.5) * 44;
    const g = c.createRadialGradient(cx, cy, 4, cx, cy, rx);
    g.addColorStop(0, color.replace('A', (alpha * 0.85).toFixed(3)));
    g.addColorStop(0.55, color.replace('A', (alpha * 0.35).toFixed(3)));
    g.addColorStop(1, color.replace('A', '0'));
    c.save(); c.translate(cx, cy); c.scale(1, ry / rx);
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, rx, 0, TAU); c.fill();
    c.restore();
  }
}

function paintMountains() {
  // 电影级暮光破晓星空 + 丁达尔体积光 + 5 层立体分形群山 + 山谷云海
  box(-960, -540, 1920, 1080, vGrad(-540, 540, '#050914', '#141524', '#38231d', '#6e4223', '#160d09'));

  // 右后方主峰破晓太阳辉光
  const sunX = 485, sunY = -235;
  glow(sunX, sunY, 920, 'rgba(245,178,86,0.34)');
  glow(sunX, sunY, 460, 'rgba(255,216,136,0.38)');
  glow(sunX, sunY, 170, 'rgba(255,244,208,0.52)');

  // 3 道柔和斜射丁达尔体积光束
  c.save();
  for (const [ang, spread, al] of [[-0.58, 170, 0.09], [-0.22, 130, 0.07], [0.24, 190, 0.06]]) {
    const len = 1280;
    const g = c.createLinearGradient(sunX, sunY, sunX + Math.sin(ang) * len, sunY + Math.cos(ang) * len);
    g.addColorStop(0, `rgba(255,226,158,${al * 1.4})`);
    g.addColorStop(0.55, `rgba(240,185,105,${al * 0.55})`);
    g.addColorStop(1, 'rgba(240,185,105,0)');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(sunX - 18, sunY);
    c.lineTo(sunX + 18, sunY);
    c.lineTo(sunX + Math.sin(ang) * len + spread, sunY + Math.cos(ang) * len);
    c.lineTo(sunX + Math.sin(ang) * len - spread, sunY + Math.cos(ang) * len);
    c.closePath(); c.fill();
  }
  c.restore();

  // 多层星空与几颗微芒星
  for (let i = 0; i < 150; i++) {
    const sx = (rand() - 0.5) * 1900, sy = -530 + rand() * 430;
    const sr = 0.6 + rand() * 1.5;
    circle(sx, sy, sr, `rgba(255,240,204,${0.16 + rand() * 0.48})`);
  }
  for (const [sx, sy, sr] of [[-710, -400, 9], [-280, -445, 7], [115, -395, 8], [785, -420, 10], [-520, -285, 6]]) {
    star(sx, sy, sr, 'rgba(255,238,196,0.72)');
  }
  // 高空晚霞轻云丝
  drawCloudBank(-300, 32, 9, 'rgba(255,204,132,A)', 0.08, 1.3);

  // 第 1 层（最远苍茫主峰群 · 含右后标志性最高峰 (495, -342)）
  const r1 = buildRidge([[-980, -55], [-790, -175], [-610, -110], [-395, -245], [-210, -148], [-15, -290], [185, -170], [345, -238], [495, -342], [670, -210], [830, -250], [980, -155]], 14, 24, 1.1);
  drawMountainRange(r1, {
    topY: -350, cTop: '#3e3338', cMid: '#2a2224', cBot: '#181415',
    peaks: [[-395, -245], [-15, -290], [495, -342], [830, -250]],
    spanL: 240, spanR: 260, seed: 0.4,
    shadowCol: 'rgba(18,22,38,0.48)', litCol: 'rgba(255,205,120,0.34)', litMid: 'rgba(210,145,75,0.12)',
    ribCol: 'rgba(255,222,162,0.14)', spineRim: 'rgba(255,220,152,0.36)',
    rimAlpha: 0.62, rimW: 2.2,
  });
  drawCloudBank(-12, 34, 12, 'rgba(246,196,130,A)', 0.24, 2.7);

  // 第 2 层（中远险峻脊线）
  const r2 = buildRidge([[-980, 35], [-740, -118], [-530, -18], [-270, -168], [-70, -32], [175, -145], [380, -40], [635, -205], [855, -80], [980, -112]], 14, 26, 2.4);
  drawMountainRange(r2, {
    topY: -220, cTop: '#34241e', cMid: '#231814', cBot: '#140d0a',
    peaks: [[-740, -118], [-270, -168], [175, -145], [635, -205]],
    spanL: 220, spanR: 240, seed: 1.8,
    shadowCol: 'rgba(14,15,28,0.52)', litCol: 'rgba(245,182,95,0.28)', litMid: 'rgba(185,120,58,0.09)',
    ribCol: 'rgba(250,208,140,0.10)', spineRim: 'rgba(248,205,128,0.22)',
    rimAlpha: 0.56, rimW: 2.0,
  });
  drawCloudBank(96, 36, 13, 'rgba(224,168,108,A)', 0.23, 4.1);

  // 第 3 层（中景磅礴山体）
  const r3 = buildRidge([[-980, 125], [-760, 28], [-505, 112], [-200, -48], [60, 92], [315, -35], [560, 108], [790, -45], [980, 68]], 14, 24, 3.8);
  drawMountainRange(r3, {
    topY: -60, cTop: '#2a1b14', cMid: '#1d120d', cBot: '#110a07',
    peaks: [[-200, -48], [315, -35], [790, -45]],
    spanL: 210, spanR: 230, seed: 3.1,
    shadowCol: 'rgba(10,11,20,0.56)', litCol: 'rgba(232,165,78,0.24)', litMid: 'rgba(162,98,42,0.07)',
    ribCol: 'rgba(242,195,122,0.09)', spineRim: 'rgba(242,192,115,0.20)',
    rimAlpha: 0.50, rimW: 1.9,
  });
  drawCloudBank(204, 34, 11, 'rgba(195,140,86,A)', 0.20, 5.9);

  // 第 4 层（近景暗脊）
  const r4 = buildRidge([[-980, 232], [-660, 138], [-395, 222], [-95, 122], [235, 215], [545, 118], [840, 205], [980, 165]], 16, 18, 5.2);
  drawMountainRange(r4, {
    topY: 110, cTop: '#1f130d', cMid: '#150c08', cBot: '#0c0705',
    peaks: [[-660, 138], [-95, 122], [545, 118]],
    spanL: 220, spanR: 240, seed: 4.5,
    shadowCol: 'rgba(8,6,10,0.68)', litCol: 'rgba(218,150,70,0.20)', litMid: 'rgba(130,78,32,0.05)',
    ribCol: 'rgba(235,180,104,0.08)', spineRim: 'rgba(225,172,96,0.22)',
    rimAlpha: 0.40, rimW: 1.7,
  });

  // 底部暖暗雾海自然衔接字幕安全区
  box(-960, 180, 1920, 360, vGrad(180, 540, 'rgba(16,10,7,0)', 'rgba(14,8,6,0.68)', 'rgba(8,5,4,0.97)'));
}

function init() {
  seed = 601;
  deskBg = cache(W, H, () => paintWalnut(W, H));
  parchmentCard = cache(1260, 660, () => paintPaper(1260, 660));
  lemonNote = cache(420, 320, () => paintPaper(420, 320));
  cogWheel = cache(680, 680, paintCog);
  mountainBg = cache(W, H, paintMountains);
  dustMotes = Array.from({ length: 56 }, () => ({
    x: rand() * W, y: rand() * H, r: 1 + rand() * 2, sp: 10 + rand() * 18, ph: rand() * TAU,
  }));
}

/* ==================== 通用组件（字幕、进度条、浮尘） ==================== */
function desk(t) {
  stamp(deskBg, 960, 540);
  fade(0.14, () => group(180, 190, 1.05, t * 0.04, () => stamp(cogWheel)));
  fade(0.11, () => group(1760, 740, 0.72, -t * 0.06, () => stamp(cogWheel)));
  glow(960 + Math.sin(t * 0.4) * 140, 310, 880, 'rgba(240,165,68,0.10)');
}

function motes(t) {
  for (const m of dustMotes) {
    const yy = (m.y - t * m.sp + H * 2) % H;
    const al = 0.22 + 0.14 * Math.sin(t * 1.9 + m.ph);
    circle(m.x, yy, m.r, `rgba(255,228,168,${al})`);
  }
}

function seriesBar(y) {
  txt('七 大 认 知 陷 阱     06 / 07', 960, y, 30, gold, 650, 'VK Sans');
  for (let i = 0; i < 7; i++) {
    box(762 + i * 57, y + 36, 48, 4.5, i < 6 ? gold : '#6c4d34');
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
  round(960, y, Math.min(720, s.length * 38 + 90), 56, 28, '#1a0f09e8', '#edcb86aa', 2);
  txt(s, 960, y, 28, gold, 700, 'VK Sans');
}

/* ==================== 共享角色：立体岩石小丘 + 风衣剪影旅人 ==================== */
function drawHillPerson(x, y, s = 1, showSign = true) {
  group(x, y, s, 0, () => {
    // 自然起伏岩丘剪影 + 迎光金面切面 + 暗雾底融
    const knollPts = [-190, 112, -145, 74, -108, 42, -62, 18, -22, 0, 18, -3, 56, 14, 102, 46, 148, 76, 196, 112];
    poly(knollPts, vGrad(-4, 112, '#3a2417', '#1f120b', '#0d0705'));
    // 岩丘迎光右侧暖金斜面
    poly([18, -3, 56, 14, 102, 46, 148, 76, 196, 112, 36, 112, 12, 42], vGrad(-3, 105, 'rgba(240,185,104,0.34)', 'rgba(165,102,42,0.10)', 'rgba(0,0,0,0)'));
    // 岩丘边缘几笔逆光草簇与岩石棱线
    line([-108, 42, -62, 18, -22, 0, 18, -3, 56, 14, 102, 46, 148, 76], 'rgba(245,204,128,0.62)', 2.4);
    for (const [gx, gy, gh] of [[-54, 16, 10], [-46, 12, 14], [48, 12, 12], [58, 18, 9]]) {
      line([gx, gy, gx - 3, gy - gh], 'rgba(235,190,115,0.55)', 1.8);
    }
    oval(0, 104, 195, 24, 'rgba(8,5,4,0.55)');

    // 电影感剪影旅人（头颈、自然双肩、迎风微扬风衣大衣、叉腰、 boots + 暖金轮廓光）
    glow(12, -88, 95, 'rgba(255,208,125,0.16)');
    // 右侧迎光微扬风衣后摆
    poly([-18, -86, 20, -86, 36, -18, 50, -2, 8, -4, -36, -6, -42, -16], '#140c08');
    line([20, -86, 36, -18, 50, -2], 'rgba(255,214,136,0.72)', 2.2);
    // 稳立双腿与短靴
    poly([-15, -18, -5, -18, -10, 4, -22, 4], '#140c08');
    poly([5, -18, 15, -18, 22, 4, 10, 4], '#140c08');
    // 叉腰左臂
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    line([-16, -78, -38, -52, -18, -32], '#140c08', 9);
    line([-16, -78, -38, -52, -18, -32], 'rgba(245,205,130,0.35)', 2);
    // 举牌右臂
    line([16, -78, 48, -98, 66, -124], '#140c08', 9);
    line([16, -78, 48, -98, 66, -124], 'rgba(255,214,136,0.68)', 2.2);
    c.restore();
    // 颈部与自然头型剪影（略微仰望群山）
    box(-6, -100, 12, 16, '#140c08');
    oval(2, -112, 16, 18, '#140c08', 0.14);
    // 头部右侧暖金逆光轮廓弧
    c.beginPath(); c.arc(2, -112, 17, -PI * 0.45, PI * 0.35);
    c.strokeStyle = 'rgba(255,222,148,0.85)'; c.lineWidth = 2.6; c.stroke();

    if (showSign) {
      // 精致木杆 + 羊皮纸标牌「我全懂了!」
      line([66, -118, 66, -196], '#c99446', 5.5);
      line([67, -118, 67, -196], '#ffe4a8', 1.6);
      round(69, -206, 172, 58, 10, 'rgba(0,0,0,0.38)');
      round(66, -210, 172, 58, 10, vGrad(-239, -181, '#fff0cc', '#ebd09a'), '#8f5e24', 3);
      txt('我全懂了!', 66, -210, 29, ink, 850, 'VK Sans');
    }
  });
}

/* ==================== Bar 0：0.00–4.34s 山脚拉远奇观 ==================== */
function sceneMountainHook(t) {
  const zoomOut = EinOut(t, 0.95, 3.65);
  // 0.0–1.0s 紧贴山脚小土坡居中特写（四边零黑框），随后急速后拉露出万丈群山
  const camS = mix(1.58, 1.0, zoomOut);
  const camX = mix(1497, 960, zoomOut);
  const camY = mix(270, 540, zoomOut);

  group(camX, camY, camS, 0, () => {
    stamp(mountainBg, 0, 0);
    // 右后方标志性最高主峰 (495, -342) 金色标识
    fade(E(t, 1.4, 2.8), () => {
      glow(495, -330, 250, 'rgba(255,220,145,0.42)');
      round(495, -408, 186, 46, 23, '#1e120be8', gold, 2);
      txt('真正的巅峰', 495, -408, 24, gold, 700, 'VK Sans');
    });
    // 左前山脚：小土坡 + 小人
    drawHillPerson(-340, 215, mix(1.05, 0.72, zoomOut), true);
  });

  // 顶部极简引题（0 帧直接点题！）
  fade(1 - E(t, 3.8, 4.3), () => headerTag('你以为的「懂了」 · 认知盲区', 74));

  finish(t < 2.25 ? '为什么越不懂行的人，往往越觉得自己厉害？' : '因为你站在山脚，根本看不见山有多高。', t < 2.25 ? cream : gold, 60);
}

/* ==================== Bar 1：4.34–8.59s 1995 柠檬汁银行监控 ==================== */
function sceneBankCCTV(t) {
  const lt = t - 4.34;
  desk(t);

  // 监控复古 CRT 外框
  round(960, 425, 1480, 686, 26, '#0a0f0e', '#5d4a34', 10);
  c.save();
  clipRect(960, 425, 1430, 636, 16);

  // 银行大厅景深背景（大理石柱 + 玻璃柜台）
  box(245, 107, 1430, 636, vGrad(107, 743, '#18221e', '#26332d', '#131917'));
  for (let x = 310; x < 1660; x += 260) {
    box(x, 107, 72, 636, hGrad(x, x + 72, '#1e2824', '#394740', '#18201d'));
  }
  box(245, 515, 1430, 228, '#2b241d');
  box(245, 510, 1430, 14, '#7d6a4c');
  // 柜台黄铜栏杆
  for (let x = 300; x < 1620; x += 110) box(x, 385, 8, 128, '#917a54');
  box(245, 385, 1430, 8, '#b59a6c');

  // 劫匪半身复古插画（不戴面罩、满脸金黄柠檬汁微笑直视镜头）
  group(960, 475, 1.08, Math.sin(lt * 2.2) * 0.015, () => {
    // 夹克双肩
    poly([-145, 195, -125, 65, -45, 28, 45, 28, 125, 65, 145, 195], '#23282e', '#6f7c85', 3);
    poly([-32, 28, 32, 28, 22, 130, -22, 130], '#d9ccb2');
    // 脖颈与头型
    box(-26, -10, 52, 50, '#d8aa84');
    oval(0, -68, 76, 92, '#dfb18c');
    // 短发
    poly([-76, -86, -70, -148, -20, -168, 42, -160, 78, -124, 76, -84, 54, -120, -18, -128, -56, -112], '#2c1e16');
    // 五官（自信微笑、未戴任何面罩）
    for (const d of [-1, 1]) {
      line([d * 18, -94, d * 42, -98], '#2b1d14', 4);
      circle(d * 28, -78, 6.5, '#1d1510');
      circle(d * 30, -80, 2, '#fff');
    }
    // 咧嘴自信大笑
    c.beginPath(); c.arc(0, -40, 28, 0.1, PI - 0.1); c.fillStyle = '#fff8ea'; c.fill();
    c.strokeStyle = '#6c3824'; c.lineWidth = 3; c.stroke();
    // 满脸透亮金黄柠檬汁滴落高光！
    const drops = [[-42, -110, 10, 22], [38, -105, 9, 26], [-12, -55, 8, 18], [52, -52, 8, 20], [-56, -42, 7, 15], [18, -128, 11, 14]];
    for (const [dx, dy, rx, ry] of drops) {
      oval(dx, dy + Math.sin(lt * 3.5 + dx) * 3, rx, ry, 'rgba(255,226,75,0.68)');
      oval(dx - 2, dy - 4 + Math.sin(lt * 3.5 + dx) * 3, rx * 0.35, ry * 0.3, 'rgba(255,255,215,0.85)');
    }
    oval(0, -64, 62, 68, 'rgba(255,228,80,0.16)');
  });

  // 2.15s 警灯红蓝闪过 + 当晚被捕印章
  if (lt > 1.95) {
    const fl = pulse(lt, 1.95, 2.55);
    fade(fl * 0.25, () => {
      box(245, 107, 715, 636, '#ff352a');
      box(960, 107, 715, 636, '#2e7bff');
    });
    const sk = Eout(lt, 2.05, 2.45);
    fade(sk, () => group(1355, 325, mix(1.45, 1, sk), -0.07, () => {
      round(0, 0, 420, 148, 12, '#4a120eee', rust, 5);
      round(0, 0, 400, 128, 8, null, '#ffb5a888', 2);
      txt('当晚即被捕', 0, -24, 46, '#ffd2c8', 850, 'VK Serif');
      txt('“可我涂了柠檬汁啊！”', 0, 30, 26, gold, 700, 'VK Sans');
    }));
  }

  // CRT 扫描线
  for (let y = 110; y < 743; y += 6) box(245, y, 1430, 1.5, 'rgba(0,0,0,0.22)');
  // REC 与监控时间戳
  if (Math.sin(t * 6) > -0.2) circle(312, 162, 12, '#ff3b30');
  txt('REC  CAM-02  BANK LOBBY', 340, 162, 26, '#e6f5ee', 700, 'VK Mono', 'left');
  txt('1995-04-19  14:22:08', 1610, 162, 26, '#e6f5ee', 600, 'VK Mono', 'right');
  // 四角准星
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const vx = 960 + sx * 680, vy = 425 + sy * 285;
    line([vx, vy, vx - sx * 38, vy], '#c7e3d4aa', 4);
    line([vx, vy, vx, vy - sy * 38], '#c7e3d4aa', 4);
  }
  c.restore();

  finish(lt < 2.12 ? '这种错觉，甚至酿出过史上最荒诞的抢劫：' : '大白天不戴面罩抢银行，被捕时却一脸震惊。');
}

/* ==================== Bar 2：8.59–12.85s 柠檬 + 宝丽来拍歪空照片 ==================== */
function scenePolaroid(t) {
  const lt = t - 8.59;
  desk(t);

  // 左侧：鲜黄切半柠檬 + 隐形墨水纸条
  group(520, 420, 1.0, -0.04, () => {
    stamp(lemonNote, 0, 80);
    round(0, 80, 420, 320, 6, null, '#8f6232', 3);
    txt('隐形墨水原理', 0, -25, 32, ink, 800, 'VK Serif');
    rule(0, 16, 260, '#8f623288');
    txt('柠檬汁写字', 0, 74, 28, '#5f3a18', 700, 'VK Sans');
    txt('→ 烘烤显影 → 他误以为能隐身', 0, 126, 23, '#7c4c22', 650, 'VK Sans');

    // 半颗切开柠檬
    group(-20, -145, 1.05, 0.25, () => {
      oval(8, 12, 108, 92, 'rgba(0,0,0,0.38)');
      circle(0, 0, 96, '#e5b819', '#c4960e', 4);
      circle(0, 0, 82, '#fff8c4');
      for (let i = 0; i < 8; i++) {
        const a = (i * TAU) / 8;
        c.beginPath(); c.moveTo(0, 0);
        c.arc(0, 0, 74, a + 0.08, a + TAU / 8 - 0.08);
        c.closePath(); c.fillStyle = '#ffe34a'; c.fill();
      }
      circle(0, 0, 10, '#fff7cc');
    });
  });

  // 右侧：复古宝丽来相机吐出拍歪的空白照片
  const eject = Eout(lt, 0.35, 1.45);
  const flash = pulse(lt, 0.22, 0.50);
  group(1335, 290, 1, 0, () => {
    // 吐出的相纸（从机身底部滑出）
    group(0, 155 + 150 * eject, 1, 0.05 * eject, () => {
      round(6, 8, 340, 390, 6, 'rgba(0,0,0,0.45)');
      round(0, 0, 340, 390, 6, '#f6eedb', '#c6b189', 3);
      // 空荡荡的天花板吊灯一角（拍歪了！）
      box(-145, -165, 290, 270, '#c7bfb0');
      line([-145, -90, 145, -155], '#9e9586', 4);
      oval(65, -138, 36, 12, '#fff4cf');
      // 黄色柠檬汁滴痕
      oval(-72, -18, 16, 26, 'rgba(255,220,60,0.68)');
      txt('空白天花板（镜头拍歪）', 0, 138, 22, '#695338', 700, 'VK Sans');
      // 红色斜批注
      fade(Eout(lt, 1.65, 2.15), () => {
        round(68, -45, 148, 52, 8, '#7a1612e8', rust, 3);
        txt('误以为隐身!', 68, -45, 22, '#fff0e6', 800, 'VK Sans');
      });
    });

    // 复古宝丽来机身
    round(0, -10, 420, 240, 24, '#e9dcc0', '#8f6c3c', 5);
    box(-208, 42, 416, 36, '#362c22');
    for (let i = 0; i < 6; i++) {
      box(-180 + i * 16, -98, 10, 185, ['#c8432f', '#e58e2f', '#e8c448', '#569c56', '#3a78a8', '#734a8f'][i]);
    }
    circle(20, -12, 68, '#1b1d1f', '#bfa068', 8);
    circle(20, -12, 42, '#0d141a', '#4d6570', 4);
    circle(32, -26, 12, 'rgba(255,255,255,0.45)');
    round(138, -72, 66, 42, 8, '#1e1b18', '#b89b6a', 2);
    if (flash > 0.02) glow(138, -72, 220 * flash, 'rgba(255,248,210,0.85)');
  });

  finish(lt < 2.15 ? '他以为柠檬汁能隐身，还拿拍立得自拍验证。' : '眼睛被辣歪拍出空照片——他就真信了。');
}

/* ==================== Bar 3：12.85–17.10s 1995 剪报 + 康奈尔实验室 ==================== */
function sceneCornell(t) {
  const lt = t - 12.85;
  desk(t);

  // 左：1995 匹兹堡剪报
  const k1 = Eout(lt, 0.05, 0.70);
  fade(k1, () => group(550, 430 + 30 * (1 - k1), 1, -0.04, () => {
    round(10, 14, 680, 490, 8, 'rgba(0,0,0,0.48)');
    round(0, 0, 680, 490, 6, '#eadcb9', '#8c693a', 4);
    box(-300, -195, 600, 3, ink);
    txt('PITTSBURGH  ·  APRIL 1995', 0, -158, 22, '#5a3d20', 700, 'VK Mono');
    box(-300, -130, 600, 1.5, '#6b5337');
    txt('“BUT I WORE', 0, -48, 56, ink, 700, 'VK Latin');
    txt('THE JUICE!”', 0, 16, 56, wine, 700, 'VK Latin');
    rule(0, 84, 340, '#8c693a88');
    txt('柠檬汁抢劫奇案轰动全美', 0, 134, 32, ink, 750, 'VK Serif');
    txt('真实案件收录于 1999 原论文开篇', 0, 184, 22, '#694a28', 600, 'VK Sans');
  }));

  // 右：康奈尔大学心理实验室黄铜门牌
  const k2 = Eout(lt, 0.65, 1.35);
  fade(k2, () => group(1355, 430 + 30 * (1 - k2), 1, 0.025, () => {
    round(10, 14, 710, 460, 18, 'rgba(0,0,0,0.52)');
    round(0, 0, 710, 460, 16, vGrad(-230, 230, '#3a2414', '#633f22', '#2d1a0d'), gold, 5);
    round(0, 0, 676, 426, 10, null, '#edcb8677', 2);
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) circle(sx * 314, sy * 190, 9, foil(0, 18), '#3b2412', 2);
    txt('CORNELL UNIVERSITY', 0, -124, 30, gold, 700, 'VK Mono');
    txt('Department of Psychology', 0, -70, 32, cream, 600, 'VK Latin');
    rule(0, -24, 480, gold);
    txt('David Dunning  &  Justin Kruger', 0, 42, 34, white, 700, 'VK Latin');
    round(0, 134, 420, 66, 33, '#1a1009e8', gold, 2);
    txt('“无知如何让人误判自己？”', 0, 134, 27, gold, 700, 'VK Sans');
  }));

  finish(lt < 2.1 ? '这起 1995 年的真实奇案，' : '让两位心理学家盯上了人类的盲目自信。');
}

/* ==================== Bar 4：17.10–21.35s LIFT 1 鎏金片名卡 ==================== */
function sceneTitle(t) {
  const q = t - 17.10;
  group(960, 540, 1.0 + 0.06 * E(q, 0, 4.25), 0, () => stamp(mountainBg));
  box(0, 0, W, H, 'rgba(12,7,5,0.46)');
  fade(0.18, () => group(960, 445, 1.15, q * 0.14, () => stamp(cogWheel)));
  seriesBar(128);
  goldTxt('达克效应', 960, 405, 178, 900, 'VK Serif');
  rule(960, 545, 860, gold);
  const sx = 530 + 860 * E(q, 0.05, 4.0);
  glow(sx, 545, 92, 'rgba(255,224,148,0.65)'); star(sx, 545, 12, white);
  txt('DUNNING–KRUGER EFFECT  ·  1999', 960, 616, 26, '#e8cfa0', 600, 'VK Mono');
  finish('');
}

/* ==================== Bar 5：21.35–25.60s 1999 逻辑推理测试 ==================== */
function sceneTestSetup(t) {
  const lt = t - 21.35;
  desk(t);

  // 铺开试卷
  group(960, 420, 1, -0.015, () => {
    round(12, 16, 1280, 640, 14, 'rgba(0,0,0,0.45)');
    stamp(parchmentCard, 0, 0);
    round(0, 0, 1260, 660, 10, null, '#8f6232', 4);
    txt('LOGIC REASONING TEST  ·  STUDY 2', 0, -245, 28, '#5f3b18', 700, 'VK Mono');
    txt('逻辑推理测试 · 45 名康奈尔大学本科生', 0, -182, 46, ink, 850, 'VK Serif');
    rule(0, -126, 860, '#8f623288');

    // 3 行答题示意
    for (let i = 0; i < 3; i++) {
      const yy = -42 + i * 74;
      txt(`Q${i + 1}.`, -430, yy, 30, ink, 800, 'VK Mono');
      box(-370, yy - 6, 460 - i * 40, 12, '#8b684066');
      for (let j = 0; j < 4; j++) {
        circle(210 + j * 68, yy, 18, j === (i === 1 ? 2 : 0) ? jade : null, '#6e4924', 2.5);
      }
    }

    // 底部黄铜自评排名滑尺
    round(0, 214, 980, 114, 16, '#2e1a0e', gold, 3);
    txt('考完先猜：你觉得自己能排在全班第几？（百分位）', 0, 182, 25, cream, 650, 'VK Sans');
    line([-380, 232, 380, 232], '#9e7545', 8);
    const sliderX = mix(-280, 210, EinOut(lt, 0.4, 2.8));
    line([-380, 232, sliderX, 232], gold, 8);
    circle(sliderX, 232, 22, gold, '#241409', 4);
    txt('0%', -425, 232, 24, '#cfb48a', 700, 'VK Mono');
    txt('100%', 432, 232, 24, '#cfb48a', 700, 'VK Mono');
  });

  finish(lt < 2.12 ? '1999 年，他们请大学生做逻辑推理测试，' : '考完先让大家猜：自己能排在全班第几？');
}

/* ==================== Bar 6–9：1999 原论文四分位图表（连续演进） ==================== */
function drawPaperChart(t) {
  const lt = t - 25.60;
  desk(t);

  group(960, 425, 1, 0, () => {
    round(12, 16, 1460, 680, 16, 'rgba(0,0,0,0.5)');
    box(-730, -340, 1460, 680, vGrad(-340, 340, '#ecd5a4', '#fff0cd', '#e2c287'));
    round(0, 0, 1460, 680, 12, null, '#8f6232', 4);

    txt('1999 原论文 Study 2 · 逻辑推理测试真实排名 vs 自我评估', 0, -282, 30, ink, 800, 'VK Sans');
    // 图例
    box(330, -236, 36, 14, wine); txt('真实排名', 428, -229, 24, wine, 800, 'VK Sans');
    box(510, -236, 36, 14, '#c9881b'); txt('自我评估', 608, -229, 24, '#8f5908', 800, 'VK Sans');

    // 坐标系
    const axL = -580, axR = 580, axB = 200, axT = -180, chartH = axB - axT;
    const py = pct => axB - (pct / 100) * chartH;
    for (let p = 0; p <= 100; p += 25) {
      const yy = py(p);
      line([axL, yy, axR, yy], 'rgba(92,58,24,0.18)', 1.5);
      txt(p + '%', axL - 44, yy, 24, '#5e3c1b', 700, 'VK Mono');
    }
    line([axL, axB, axR, axB], ink, 3.5);
    line([axL, axB, axL, axT - 18], ink, 3.5);

    const groups = [
      { label: '倒数 25%', x: -420, actual: 12, self: 68 },
      { label: '中下 25%', x: -140, actual: 37, self: 66 },
      { label: '中上 25%', x: 140,  actual: 62, self: 70 },
      { label: '前 25% 高手', x: 420, actual: 86, self: 74 },
    ];
    groups.forEach(g => txt(g.label, g.x, axB + 40, 26, ink, 750, 'VK Sans'));

    // Bar 6 (25.60–29.85): 倒数真实柱 12%
    const a1 = Eout(t, 25.85, 27.10);
    const barW = 72;
    const h1 = (12 / 100) * chartH * a1;
    box(groups[0].x - barW - 6, axB - h1, barW, h1, wine);
    if (a1 > 0.7) txt('12%', groups[0].x - barW / 2 - 6, axB - h1 - 26, 30, wine, 900, 'VK Mono');

    // Bar 7 (29.85–34.10): 倒数自评柱猛窜至 68%（文字标签统一放在最后绘制，确保曲线不压字）
    if (t >= 29.85) {
      const s1 = Eout(t, 30.05, 31.35);
      const sh1 = (68 / 100) * chartH * s1;
      box(groups[0].x + 6, axB - sh1, barW, sh1, '#d89620');
      if (s1 > 0.7) txt('68%', groups[0].x + barW / 2 + 6, axB - sh1 - 26, 30, '#8f5205', 900, 'VK Mono');
    }

    // Bar 8 (34.10–38.35): 高手组真实 86% vs 自评 74%（略低估）
    if (t >= 34.10) {
      const a4 = Eout(t, 34.30, 35.40), s4 = Eout(t, 35.15, 36.25);
      const ha4 = (86 / 100) * chartH * a4, hs4 = (74 / 100) * chartH * s4;
      box(groups[3].x - barW - 6, axB - ha4, barW, ha4, wine);
      box(groups[3].x + 6, axB - hs4, barW, hs4, '#d89620');
      if (a4 > 0.7) txt('86%', groups[3].x - barW / 2 - 6, axB - ha4 - 26, 28, wine, 900, 'VK Mono');
      if (s4 > 0.7) txt('74%', groups[3].x + barW / 2 + 6, axB - hs4 - 26, 28, '#8f5205', 900, 'VK Mono');
    }

    // Bar 9 (38.35–42.61): 完整双曲线 + 聚光环锁左侧鸿沟（先画线与点）
    if (t >= 38.35) {
      const lineK = Eout(t, 38.50, 39.85);
      const actPts = groups.flatMap(g => [g.x, py(g.actual)]);
      const slfPts = groups.flatMap(g => [g.x, py(g.self)]);
      fade(lineK, () => {
        circle(groups[0].x, py(42), 160, 'rgba(168,50,34,0.09)', wine, 4.5);
        line(actPts, wine, 6);
        line(slfPts, '#c98212', 6);
        groups.forEach(g => {
          circle(g.x, py(g.actual), 10, wine, cream, 2.5);
          circle(g.x, py(g.self), 10, '#e3a52c', ink, 2.5);
        });
      });
    }

    // 顶层标签与虚线（保证绝不被曲线或聚光圈遮挡压字）
    if (t >= 29.85) {
      const gapK = Eout(t, 31.25, 32.10);
      fade(gapK, () => {
        line([groups[0].x - barW / 2 - 6, py(23), groups[0].x - barW / 2 - 6, py(65)], '#b82514', 4, [8, 6]);
        round(groups[0].x + 158, py(52), 196, 54, 12, wine, cream, 2.5);
        txt('高估 +56%!', groups[0].x + 158, py(52), 26, cream, 850, 'VK Sans');
      });
    }
    if (t >= 34.10 && Eout(t, 35.15, 36.25) > 0.7) {
      round(groups[3].x - 196, py(89), 172, 48, 10, jade, cream, 2);
      txt('略低估 -12%', groups[3].x - 196, py(89), 22, cream, 800, 'VK Sans');
    }
    if (t >= 38.35) {
      fade(Eout(t, 38.50, 39.85), () => {
        round(20, py(14), 320, 56, 12, '#241409f5', gold, 2.5);
        txt('看不出自己差在哪里', 20, py(14), 25, gold, 750, 'VK Sans');
      });
    }

    txt('注：依据 Dunning & Kruger (1999) JPSP 原论文 Study 2 逻辑推理测验趋势绘制', 0, 294, 21, '#6c4d2e', 550, 'VK Sans');
  });

  if (t < 29.85) finish(t < 27.6 ? '考得最差的倒数四分之一，' : '真实成绩，只赢了全班 12% 的人——');
  else if (t < 34.10) finish(t < 32.1 ? '可他们自信满满，以为自己排在 68%！' : '足足高估了半个班！', gold);
  else if (t < 38.35) finish(t < 36.2 ? '反而是考进前四分之一的真正高手，' : '略微低估了自己——以为别人也能做对。');
  else finish(t < 40.4 ? '差生并不是比高手更自信，' : '而是水平太低，根本看不出自己错在哪。', gold);
}

/* ==================== Bar 10：42.61–46.86s 双黄铜齿轮机制 ==================== */
function sceneGears(t) {
  const lt = t - 42.61;
  desk(t);

  // 卡死抖动角
  const jamAng = lt < 1.2 ? lt * 0.5 : 0.6 + Math.sin(lt * 26) * 0.025 * Math.exp(-(lt - 1.2) * 0.8);
  group(960, 425, 1, 0, () => {
    group(-272, 0, 0.88, jamAng, () => {
      stamp(cogWheel);
      // 左轮红锈锁死
      fade(E(lt, 0.8, 1.4), () => {
        circle(0, 0, 128, 'rgba(130,30,20,0.45)', rust, 6);
        txt('卡死', 0, 0, 46, '#ffd2c8', 850, 'VK Serif');
      });
    });
    group(272, 0, 0.88, -jamAng + 0.09, () => {
      stamp(cogWheel);
      circle(0, 0, 120, 'rgba(20,12,8,0.68)', gold, 3);
      txt('同时停转', 0, 0, 32, gold, 800, 'VK Sans');
    });

    // 底部铭牌
    round(-272, 315, 340, 74, 14, '#241409f0', gold, 3);
    txt('把事情做好的能力', -272, 315, 30, cream, 800, 'VK Sans');
    round(272, 315, 340, 74, 14, '#241409f0', gold, 3);
    txt('判断自己行不行的能力', 272, 315, 29, cream, 800, 'VK Sans');
    round(0, -315, 300, 62, 31, '#4a120eee', rust, 3);
    txt('同 源 · 互 锁', 0, -315, 30, '#ffd4c8', 850, 'VK Sans');
  });

  finish(lt < 2.1 ? '判断自己行不行的能力，' : '和把事情做好的能力，其实是同一种能力。', gold);
}

/* ==================== Bar 11：46.86–51.11s Study 4 逻辑培训反转 ==================== */
function sceneTraining(t) {
  const lt = t - 46.86;
  desk(t);

  const tr = EinOut(lt, 0.8, 2.7);
  group(960, 420, 1, 0, () => {
    round(0, 0, 1340, 600, 22, '#1c120ce8', gold, 4);
    txt('1999 原论文 Study 4 · 逻辑培训前后对比', 0, -242, 34, gold, 750, 'VK Sans');
    rule(0, -196, 820, '#edcb8677');

    // 左：真实水平上升（绿柱稳涨，留足右侧数值净空）
    const realPct = mix(15, 58, tr);
    round(-340, 18, 420, 340, 18, '#0b211be8', mint, 3);
    txt('真实逻辑水平', -340, -108, 30, mint, 750, 'VK Sans');
    box(-475, 135 - (realPct / 100) * 195, 128, (realPct / 100) * 195, jade);
    txt(Math.round(realPct) + '%', -242, 42, 54, mint, 900, 'VK Mono');

    // 右：盲目自信泡泡“啪”地缩回真实刻度！
    const selfPct = mix(72, 46, tr);
    round(340, 18, 420, 340, 18, '#2b160ee8', gold, 3);
    txt('自我评估分数', 340, -108, 30, gold, 750, 'VK Sans');
    const br = mix(86, 46, tr);
    circle(270, 36, br, 'rgba(237,203,134,0.28)', gold, 4);
    txt(Math.round(selfPct) + '%', 452, 42, 54, tr > 0.5 ? cream : rust, 900, 'VK Mono');

    // 中央「培训」徽章
    fade(Eout(lt, 0.2, 0.8), () => {
      round(0, 18, 178, 84, 42, jade, cream, 3);
      txt('逻辑培训 →', 0, 18, 28, cream, 850, 'VK Sans');
    });
    txt('越变强，反而越清楚自己原本不懂', 0, 238, 32, cream, 760, 'VK Serif');
  });

  finish(lt < 2.1 ? '更绝的是：给差生做完逻辑培训，' : '他们真变强了——自评分数反而暴跌！', gold);
}

/* ==================== Bar 12：51.11–55.36s 推开木门见万丈群山 ==================== */
function sceneDoorOpen(t) {
  const lt = t - 51.11;
  const open = EinOut(lt, 0.3, 2.8);

  // 门后壮丽群山
  group(960, 540, mix(1.12, 1.0, open), 0, () => stamp(mountainBg));
  fade(open * 0.45, () => glow(960, 420, 620, 'rgba(255,220,145,0.45)'));

  // 左右两扇雕花胡桃木大门向两侧推开
  const slide = open * 980;
  for (const d of [-1, 1]) {
    group(960 + d * (480 + slide), 460, 1, 0, () => {
      box(-480, -480, 960, 960, vGrad(-480, 480, '#4d2815', '#2a150b', '#1b0d07'));
      round(0, -140, 720, 340, 12, null, '#8f6232', 6);
      round(0, 240, 720, 280, 12, null, '#8f6232', 6);
      circle(-d * 380, 40, 28, foil(0, 56), '#241409', 4);
    });
  }
  finish(lt < 2.1 ? '只有当你真的开始懂行，' : '才会猛然发现，自己以前有多无知。', gold);
}

/* ==================== Bar 13：55.36–59.61s 日常 1 驾照双速表 ==================== */
function sceneDriving(t) {
  const lt = t - 55.36;
  desk(t);

  // 两个复古黄铜圆速表对比
  const drawGauge = (x, title, sub, valNorm, col, badge) => {
    group(x, 425, 1, 0, () => {
      circle(0, 0, 250, '#120d0a', foil(0, 500), 14);
      circle(0, 0, 222, '#0e1419', '#6e5232', 3);
      for (let i = 0; i <= 10; i++) {
        const a = mix(PI * 0.78, PI * 2.22, i / 10);
        line([Math.cos(a) * 185, Math.sin(a) * 185, Math.cos(a) * 208, Math.sin(a) * 208], i >= 7 ? rust : gold, 4);
      }
      const ang = mix(PI * 0.78, PI * 2.22, valNorm);
      line([0, 0, Math.cos(ang) * 172, Math.sin(ang) * 172], col, 9);
      circle(0, 0, 22, gold, dark, 4);
      txt(title, 0, -90, 34, cream, 800, 'VK Serif');
      round(0, 125, 290, 62, 31, col === rust ? '#4a120e' : '#0b2b22', col, 3);
      txt(badge, 0, 125, 29, cream, 800, 'VK Sans');
      txt(sub, 0, 296, 28, gold, 700, 'VK Sans');
    });
  };
  const nLeft = 0.88 + Math.sin(lt * 7) * 0.03;
  const nRight = 0.42 + Math.sin(lt * 2) * 0.015;
  drawGauge(550, '拿证 3 个月', '误以为自己是车神', nLeft, rust, '自信飙红');
  drawGauge(1370, '驾龄 5 年', '知道盲区在哪，越开越稳', nRight, mint, '敬畏风险');

  finish(lt < 2.12 ? '就像刚拿驾照三个月，觉得自己是车神，' : '真开了五年车，反倒越开越小心。');
}

/* ==================== Bar 14：59.61–63.86s 日常 2 30秒攻略 vs 20年笔记 ==================== */
function sceneWork(t) {
  const lt = t - 59.61;
  desk(t);

  // 左：现代手机屏幕「30秒速成攻略」
  group(560, 425, 1, -0.05, () => {
    round(8, 12, 320, 560, 36, 'rgba(0,0,0,0.48)');
    round(0, 0, 320, 560, 34, '#1b1d22', gold, 5);
    round(0, 0, 284, 510, 24, '#242a34');
    round(0, -180, 220, 44, 22, wine);
    txt('30秒速成攻略', 0, -180, 24, white, 800, 'VK Sans');
    for (let i = 0; i < 4; i++) box(-100, -90 + i * 44, 200 - (i % 2) * 40, 14, '#7a8a9e55');
    round(0, 140, 210, 68, 14, jade, cream, 2);
    txt('✓ 已学完', 0, 140, 28, cream, 800, 'VK Sans');
    txt('刚入行 3 个月', 0, 318, 30, rust, 800, 'VK Sans');
  });

  txt('VS', 960, 425, 72, gold, 850, 'VK Mono');

  // 右：厚重三叠泛黄《二十年实战笔记》
  group(1345, 425, 1, 0.03, () => {
    for (let i = 2; i >= 0; i--) {
      round(10 + i * 16, 14 - i * 18, 430, 500, 12, 'rgba(0,0,0,0.38)');
      round(i * 16, -i * 18, 430, 500, 10, i === 0 ? '#6e4222' : '#4a2c17', gold, 4);
      // 贴满右侧彩色便签
      if (i === 0) {
        for (let k = 0; k < 5; k++) box(210, -160 + k * 72, 46, 36, [gold, rust, mint, '#e89d42', cream][k]);
        round(0, -30, 300, 140, 8, '#f0d8a8', '#8f6232', 3);
        txt('二十年', 0, -56, 42, ink, 850, 'VK Serif');
        txt('实战手记', 0, 6, 36, wine, 800, 'VK Serif');
      }
    }
    txt('干了 20 年的老手', 0, 318, 30, mint, 800, 'VK Sans');
  });

  finish(lt < 2.12 ? '也像刚看两篇攻略、刚入行三个月，' : '就敢去教干了二十年的老手怎么干活。');
}

/* ==================== Bar 15：63.86–68.12s 达尔文 1871 原句手稿 ==================== */
function sceneDarwin(t) {
  const lt = t - 63.86;
  desk(t);

  const k = Eout(lt, 0.1, 0.8);
  fade(k, () => group(960, 425, mix(0.95, 1, k), 0, () => {
    round(12, 16, 1272, 672, 14, 'rgba(0,0,0,0.52)');
    stamp(parchmentCard, 0, 0);
    round(0, 0, 1260, 660, 10, null, '#8f6232', 4);
    txt('THE DESCENT OF MAN  ·  1871', 0, -180, 26, '#6e4722', 700, 'VK Mono');
    rule(0, -134, 680, '#8f623299');
    txt('“无知比知识，更容易滋生自信。”', 0, -18, 72, ink, 900, 'VK Serif');
    txt('“Ignorance more frequently begets confidence than does knowledge.”', 0, 86, 31, '#5a3a1a', 500, 'VK Latin');
    rule(0, 152, 420, '#8f623288');
    txt('—— 查尔斯 · 达尔文（Charles Darwin）', 0, 200, 30, wine, 750, 'VK Serif');
  }));

  finish(lt < 2.12 ? '达尔文在一百多年前就写下过这句话：' : '无知比知识，更容易滋生自信。', gold);
}

/* ==================== Bar 16：68.12–72.37s 三卡回扣山脚 ==================== */
function sceneRecap(t) {
  const lt = t - 68.12;
  desk(t);

  const cards = [
    { x: 400, title: '柠檬汁劫匪', sub: '拍歪空照片就信隐身' },
    { x: 960, title: '12% vs 68%', sub: '倒数第一却以为中等偏上' },
    { x: 1520, title: '拿证 3 个月', sub: '刚上路就自认车神' },
  ];
  cards.forEach((cd, i) => {
    const k = Eout(lt, 0.1 + i * 0.25, 0.65 + i * 0.25);
    const stampK = Eout(lt, 1.35 + i * 0.28, 1.80 + i * 0.28);
    fade(k, () => group(cd.x, 425 + 32 * (1 - k), 1, (i - 1) * 0.03, () => {
      round(8, 12, 460, 520, 18, 'rgba(0,0,0,0.45)');
      round(0, 0, 460, 520, 16, vGrad(-260, 260, '#2e1b10', '#1d110a'), gold, 3.5);
      txt(cd.title, 0, -130, 44, cream, 850, 'VK Serif');
      rule(0, -68, 280, '#edcb8677');
      txt(cd.sub, 0, -10, 28, '#e0c69a', 650, 'VK Sans');
      fade(stampK, () => group(0, 118, mix(1.35, 1, stampK), -0.06, () => {
        round(0, 0, 320, 88, 12, '#5a1610ee', gold, 4);
        txt('站在山脚？', 0, 0, 40, cream, 900, 'VK Serif');
      }));
    }));
  });

  finish(lt < 2.12 ? '下次觉得一件事“不过如此”时，先停一秒：' : '是我真懂了，还是刚好站在山脚？', gold);
}

/* ==================== Bar 17：72.37–76.63s 群山尾卡 + 06 / 07 ==================== */
function sceneEnding(t) {
  const lt = t - 72.37;
  group(960, 540, 1.0 + 0.05 * E(lt, 0, 4.25), 0, () => stamp(mountainBg));
  box(0, 0, W, H, 'rgba(10,6,4,0.42)');
  seriesBar(110);
  goldTxt('达克效应', 960, 345, 166, 900, 'VK Serif');
  rule(960, 470, 780, gold);
  drawHillPerson(960, 618, 0.68, false);
  txt('Dunning & Kruger (1999), J. Pers. Soc. Psychol. 77(6), 1121–1134  ·  Darwin (1871)', 960, 758, 22, '#d8c094', 500, 'VK Mono');
  finish(lt < 1.8 ? '这就是达克效应。' : '哪件事你刚学三天，就觉得自己无敌了？', lt < 1.8 ? cream : gold, 64);
}

/* ==================== 主控时间轴（2299 帧 = 76.63s） ==================== */
VK.film({
  dur: 2299 / 30,
  theme: 'flat',
  bloom: 0.075,
  grain: 0.032,
  meta: { title: '七大认知陷阱 · 06 达克效应' },
  draw(fr, t) {
    c = fr.x;
    if (!deskBg) init();

    if (t < 4.34)       sceneMountainHook(t);
    else if (t < 8.59)  sceneBankCCTV(t);
    else if (t < 12.85) scenePolaroid(t);
    else if (t < 17.10) sceneCornell(t);
    else if (t < 21.35) sceneTitle(t);
    else if (t < 25.60) sceneTestSetup(t);
    else if (t < 42.61) drawPaperChart(t);
    else if (t < 46.86) sceneGears(t);
    else if (t < 51.11) sceneTraining(t);
    else if (t < 55.36) sceneDoorOpen(t);
    else if (t < 59.61) sceneDriving(t);
    else if (t < 63.86) sceneWork(t);
    else if (t < 68.12) sceneDarwin(t);
    else if (t < 72.37) sceneRecap(t);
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

/* ==================== 抖音三版封面（06 / 07 进度条 + 山脚小人 vs 群山） ==================== */
window.paintCover = (canvas, w, h) => {
  canvas.width = w; canvas.height = h; c = canvas.getContext('2d');
  if (!deskBg) init();
  const tall = h > w, m = w / 2;
  group(m, h / 2, Math.max(w / W, h / H), 0, () => stamp(mountainBg));
  box(0, 0, w, h, vGrad(0, h, 'rgba(10,6,4,0.88)', 'rgba(10,6,4,0.22)', 'rgba(10,6,4,0.52)'));
  group(m - 960, 0, 1, 0, () => seriesBar(tall ? 112 : 70));

  const ty = tall ? 328 : 228;
  goldTxt('达克效应', m, ty, tall ? 204 : 176, 900, 'VK Serif');
  if (tall) {
    txt('越不懂行，', m, 540, 96, white, 900, 'VK Serif');
    txt('往往越自信？', m, 668, 96, gold, 900, 'VK Serif');
  } else {
    txt('越不懂行，往往越自信？', m, 388, 68, white, 900, 'VK Serif');
  }
  drawHillPerson(m - (tall ? 120 : 280), tall ? 1150 : (h === 1440 ? 1150 : 815), tall ? 1.25 : 1.0, true);
};
})();
