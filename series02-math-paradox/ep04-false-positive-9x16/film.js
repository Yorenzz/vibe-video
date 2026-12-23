(() => {
'use strict';

/* ==================== 9:16 竖屏基础配置与常量 ==================== */
const W = 1080, H = 1920, FPS = 30, TOTAL_FRAMES = 1605;
const END = TOTAL_FRAMES / FPS; // 53.50s (20 Bars, Gasolina DJ Remix 89.72 BPM)
const TAU = Math.PI * 2, PI = Math.PI;

// 抖音 9:16 竖屏安全区（主视觉偏左中略留白避开右侧互动栏 x>930，字幕避开底部 y>1520）
const CX = 540;                 // 水平视觉中心（对称稳健）
const STAGE_Y = 820;            // 800×800 主舞台中心 (y ∈ [420, 1220])
const STAGE_S = 800;            // 主舞台边长

// 黑金观测仪 + 医疗警示配色
const bgDeep  = '#030812';
const gold    = '#efc97b';
const goldDk  = '#9e7030';
const cream   = '#fff2d8';
const white   = '#f7f9fc';
const ice     = '#72c9ff';
const iceDk   = '#184060';
const mint    = '#63f0c4';
const red     = '#ff4f42';
const redDk   = '#6e1414';
const orange  = '#ff9e3d';
const orgDk   = '#5c2c09';
const slate   = '#8ba0b8';

/* ==================== 纯函数数学与确定性随机 ==================== */
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp  = (a, b, k) => a + (b - a) * k;
const smooth = x => x * x * (3 - 2 * x);
const E = (t, a, b) => smooth(clamp((t - a) / (b - a)));
const Eout = (t, a, b) => { const u = clamp((t - a) / (b - a)); return 1 - Math.pow(1 - u, 3); };
const EinOut = (t, a, b) => { const u = clamp((t - a) / (b - a)); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
const pulse = (t, a, b) => Math.sin(PI * clamp((t - a) / (b - a)));

function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6D2B79F5) | 0;
    let x = Math.imul(s ^ (s >>> 15), 1 | s);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

/* ==================== 画布绘图工具 ==================== */
const stage = document.getElementById('stage');
let c = stage.getContext('2d');

function fade(a, fn) {
  if (a <= 0.001) return;
  c.save(); c.globalAlpha *= clamp(a); fn(); c.restore();
}
function group(x, y, s = 1, r = 0, fn) {
  c.save(); c.translate(x, y); c.scale(s, s); if (r) c.rotate(r); fn(); c.restore();
}
function box(x, y, w, h, f) { c.fillStyle = f; c.fillRect(x, y, w, h); }
function roundRect(x, y, w, h, r, fill, stroke, lw = 2) {
  c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
function circle(x, y, r, fill, stroke, lw = 2) {
  c.beginPath(); c.arc(x, y, r, 0, TAU);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
function line(x1, y1, x2, y2, col, lw = 2) {
  c.save(); c.lineCap = 'round'; c.strokeStyle = col; c.lineWidth = lw;
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.restore();
}
function gradV(y1, y2, stops) {
  const g = c.createLinearGradient(0, y1, 0, y2);
  stops.forEach(([p, col]) => g.addColorStop(p, col));
  return g;
}
function gradH(x1, x2, stops) {
  const g = c.createLinearGradient(x1, 0, x2, 0);
  stops.forEach(([p, col]) => g.addColorStop(p, col));
  return g;
}
function radGlow(x, y, r, color, alpha = 0.55) {
  if (r <= 0 || alpha <= 0) return;
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  const rgb = hexToRgb(color);
  g.addColorStop(0, `rgba(${rgb},${alpha})`);
  g.addColorStop(0.35, `rgba(${rgb},${alpha * 0.42})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}
function hexToRgb(h) {
  const n = h.replace('#', '');
  const full = n.length === 3 ? n.split('').map(x => x + x).join('') : n;
  return `${parseInt(full.slice(0, 2), 16)},${parseInt(full.slice(2, 4), 16)},${parseInt(full.slice(4, 6), 16)}`;
}
function star(x, y, r, col = gold) {
  c.fillStyle = col; c.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = i * PI / 4, d = i % 2 ? r * 0.28 : r;
    const px = x + Math.sin(a) * d, py = y - Math.cos(a) * d;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath(); c.fill();
}
function rule(x, y, len, col = '#e8c47a99') {
  box(x - len / 2, y - 0.8, len, 1.6, col);
  star(x - len / 2, y, 6.5, col);
  star(x + len / 2, y, 6.5, col);
}
function txt(s, x, y, size, col = cream, weight = 700, font = 'VK Sans', align = 'center') {
  c.fillStyle = col;
  c.font = `${weight} ${size}px "${font}"`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(String(s), x, y);
}
function foil(y, h) {
  return gradV(y - h * 0.55, y + h * 0.55, [
    [0, '#c88c3f'], [0.32, '#fff0b8'], [0.58, '#ecc06b'], [1, '#9c6228'],
  ]);
}
function goldTitle(s, x, y, size, font = 'VK Serif') {
  c.save();
  txt(s, x, y + 6, size, 'rgba(0,0,0,0.72)', 700, font);
  txt(s, x, y, size, foil(y, size), 700, font);
  c.restore();
}

/* ==================== 离屏缓存与确定性 10,000 点数据 ==================== */
let bgCanvas = null, matrixBase = null, bgBokeh = [];
let truePosIdx = [];      // 10 个真阳性索引（集中在左上角，便于一秒识别）
let falsePosIdx = [];     // 100 个假阳性索引（确定性散布在 9,990 个健康人中）
let falsePosGrid = [];    // 100 个 [row, col]
let truePosGrid = [];     // 10 个 [row, col]
let allPosSorted = [];    // 110 个阳性（前 10 真阳性，后 100 假阳性）
let doublePosFalseIdx = 42; // 二次复查唯一保留的 1 个橙色假阳性
let shardData = [];       // Bar 1 "99%" 碎裂碎片
let harvardWrong = [];    // Bar 2 60 名哈佛医生测试状态

const M_COLS = 100, M_ROWS = 100;
const M_X0 = 140, M_Y0 = 420, M_SIZE = 800, M_STEP = M_SIZE / M_COLS; // 8px cell

function cellCenter(row, col) {
  return [M_X0 + (col + 0.5) * M_STEP, M_Y0 + (row + 0.5) * M_STEP];
}

function makeOffscreen(w, h, fn) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const old = c; c = cv.getContext('2d');
  fn();
  c = old;
  return cv;
}

function initAssets() {
  if (bgCanvas) return;
  const rng = makeRng(20261223);

  // 1. 背景散景粒子（纯时间驱动微漂浮）
  bgBokeh = Array.from({ length: 68 }, () => ({
    x: rng() * W, y: rng() * H, r: 1.2 + rng() * 2.8,
    sp: 8 + rng() * 18, ph: rng() * TAU, gold: rng() > 0.55,
  }));

  // 2. 确定性离屏背景（深海黑金 + 精密暗网格 + 暗角）
  bgCanvas = makeOffscreen(W, H, () => {
    box(0, 0, W, H, gradV(0, H, [[0, '#050c1a'], [0.42, '#071122'], [0.78, '#040a14'], [1, '#02050a']]));
    // 顶部与中心柔和氛围光
    radGlow(CX, 790, 680, '#1a4c78', 0.24);
    radGlow(CX, 280, 420, '#805a28', 0.14);
    // 极细工程暗网格
    c.strokeStyle = 'rgba(130, 175, 220, 0.045)';
    c.lineWidth = 1;
    for (let x = 0; x <= W; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
    for (let y = 0; y <= H; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    // 暗角
    const vg = c.createRadialGradient(CX, 820, 260, CX, 960, 1180);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,0,0,0.68)');
    box(0, 0, W, H, vg);
  });

  // 3. 10,000 人基础蓝点矩阵离屏缓存
  matrixBase = makeOffscreen(M_SIZE, M_SIZE, () => {
    for (let r = 0; r < M_ROWS; r++) {
      for (let col = 0; col < M_COLS; col++) {
        const px = (col + 0.5) * M_STEP, py = (r + 0.5) * M_STEP;
        const tone = 0.75 + 0.25 * rng();
        c.fillStyle = `rgba(${Math.round(52 * tone)}, ${Math.round(138 * tone)}, ${Math.round(212 * tone)}, 0.58)`;
        c.beginPath(); c.arc(px, py, 2.35, 0, TAU); c.fill();
      }
    }
  });

  // 4. 真阳性 10 人（固定在左上 2×5 区域，视觉聚焦极强）
  truePosIdx = []; truePosGrid = [];
  for (let r = 0; r < 2; r++) {
    for (let col = 0; col < 5; col++) {
      const gr = 2 + r, gc = 2 + col;
      truePosIdx.push(gr * M_COLS + gc);
      truePosGrid.push([gr, gc]);
    }
  }

  // 5. 假阳性 100 人（分层随机撒在 10×10 大格子里，均匀震撼、绝不堆团）
  falsePosIdx = []; falsePosGrid = [];
  const used = new Set(truePosIdx);
  for (let br = 0; br < 10; br++) {
    for (let bc = 0; bc < 10; bc++) {
      let pick = -1;
      for (let k = 0; k < 20; k++) {
        const r = br * 10 + Math.floor(rng() * 10);
        const col = bc * 10 + Math.floor(rng() * 10);
        const id = r * M_COLS + col;
        if (!used.has(id)) { used.add(id); pick = id; falsePosGrid.push([r, col]); break; }
      }
      if (pick >= 0) falsePosIdx.push(pick);
    }
  }
  allPosSorted = [
    ...truePosGrid.map(([r, col], i) => ({ r, col, isTrue: true, order: i })),
    ...falsePosGrid.map(([r, col], i) => ({ r, col, isTrue: false, order: 10 + i })),
  ];
  // 选取靠近中间的一颗橙珠作为二次复查唯一残留的假阳性
  doublePosFalseIdx = 46;

  // 6. Bar 1 "99%" 碎裂粒子
  shardData = Array.from({ length: 42 }, () => {
    const a = rng() * TAU, sp = 90 + rng() * 340;
    return {
      ox: (rng() - 0.5) * 260, oy: (rng() - 0.5) * 120,
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40,
      sz: 8 + rng() * 18, rot: rng() * TAU, vr: (rng() - 0.5) * 5,
      gold: rng() > 0.3,
    };
  });

  // 7. Bar 2 哈佛医学院 60 人方阵（11 人绿色答对 = 18.3%，36 人红色误答 ≈ 99%，13 人灰橙其他误差）
  harvardWrong = Array.from({ length: 60 }, (_, i) => i);
  for (let i = 59; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = harvardWrong[i]; harvardWrong[i] = harvardWrong[j]; harvardWrong[j] = tmp;
  }
}

/* ==================== 公共 UI 组件（严守抖音安全区） ==================== */
function drawBackdrop(t, tint) {
  c.drawImage(bgCanvas, 0, 0);
  if (tint) radGlow(CX, STAGE_Y, 560, tint, 0.22);
  for (const p of bgBokeh) {
    const yy = (p.y - t * p.sp + H * 2) % H;
    const al = 0.22 + 0.16 * Math.sin(t * 1.8 + p.ph);
    c.fillStyle = p.gold ? `rgba(239,201,123,${al})` : `rgba(114,201,255,${al * 0.85})`;
    c.beginPath(); c.arc(p.x, yy, p.r, 0, TAU); c.fill();
  }
}

function drawTopBar(tagText, col = gold) {
  // 严格处于 y >= 225（避开顶部系统栏与抖音搜索栏）
  txt('夜航船 · 数学反常识', CX, 244, 28, '#e8c47ad4', 650);
  rule(CX, 282, 340, '#efc97b66');
  if (tagText) {
    roundRect(CX, 342, Math.min(720, tagText.length * 32 + 96), 58, 29, '#081526e8', col, 2.2);
    txt(tagText, CX, 341, 30, col, 720);
  }
}

function drawSubtitle(lines) {
  if (!lines || !lines.length) return;
  // 字幕区柔和暗底衬托，确保在任何亮色画面上清晰
  box(0, 1248, W, 290, gradV(1248, 1538, [[0, 'rgba(2,6,14,0)'], [0.22, 'rgba(2,6,14,0.80)'], [0.78, 'rgba(2,6,14,0.86)'], [1, 'rgba(2,6,14,0)']]));
  const maxW = 790;
  if (lines.length === 1) {
    const s = lines[0], fs = Math.min(58, maxW / (s.length * 0.96));
    txt(s, CX, 1382, fs, 'rgba(0,0,0,0.82)', 800);
    txt(s, CX, 1378, fs, cream, 800);
  } else {
    lines.forEach((s, i) => {
      const fs = Math.min(52, maxW / (s.length * 0.96));
      const col = i === 1 ? white : cream;
      txt(s, CX, 1342 + i * 74, fs, 'rgba(0,0,0,0.82)', 800);
      txt(s, CX, 1338 + i * 74, fs, col, 800);
    });
  }
}

function stageFrame(borderCol = '#efc97b55') {
  roundRect(CX, STAGE_Y, M_SIZE + 26, M_SIZE + 26, 22, '#050e1ccc', borderCol, 2.4);
  // 四角精密取景准星
  const L = 26, half = M_SIZE / 2 + 13;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const vx = CX + sx * half, vy = STAGE_Y + sy * half;
      line(vx, vy, vx - sx * L, vy, gold, 3.2);
      line(vx, vy, vx, vy - sy * L, gold, 3.2);
    }
  }
}

/* ==================== 场景 0：0.00–5.35s 黄金钩子 ==================== */
function sceneHook(t) {
  drawBackdrop(t, red);
  drawTopBar('反常识概率测试', red);

  const pulseBeat = 0.5 + 0.5 * Math.sin(t * 5.2);
  const stampK = Eout(t, 1.34, 1.76);

  group(CX, STAGE_Y, 1, 0, () => {
    // 3D 发光医疗检测雷达盘
    radGlow(0, 0, 390 + 40 * pulseBeat, red, 0.34);
    circle(0, 0, 355, '#070f1ee8', '#ff4f4280', 4);
    circle(0, 0, 315, '#081326', '#efc97b60', 2);
    circle(0, 0, 240, null, '#72c9ff35', 2);
    circle(0, 0, 155, null, '#72c9ff28', 1.5);

    // 旋转扫描扇区
    const ang = t * 2.1 - PI / 2;
    c.save();
    c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 312, ang - 0.85, ang); c.closePath();
    const sg = c.createRadialGradient(0, 0, 10, 0, 0, 312);
    sg.addColorStop(0, 'rgba(255,79,66,0.08)');
    sg.addColorStop(1, 'rgba(255,79,66,0.42)');
    c.fillStyle = sg; c.fill();
    line(0, 0, Math.cos(ang) * 312, Math.sin(ang) * 312, '#ff8e84', 3.5);
    c.restore();

    // 刻度环（60 格）
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * TAU - PI / 2;
      const major = i % 5 === 0;
      const r1 = major ? 320 : 332, r2 = 345;
      line(Math.cos(a) * r1, Math.sin(a) * r1, Math.cos(a) * r2, Math.sin(a) * r2, major ? gold : '#7a92ab77', major ? 3 : 1.5);
    }

    // 中心超大数字 99%（第 0 帧立即可见！）
    txt('检 测 准 确 率', 0, -138, 32, gold, 700);
    goldTitle('99%', 0, -12, 168, 'VK Mono');

    // 猩红心电波纹线（底部装饰）
    c.save(); c.beginPath();
    for (let x = -220; x <= 220; x += 6) {
      const ph = ((x + 220) / 440 + t * 0.55) % 1;
      const spike = Math.exp(-Math.pow((ph - 0.5) * 18, 2)) * -52 + Math.exp(-Math.pow((ph - 0.56) * 24, 2)) * 26;
      const yy = 112 + spike;
      if (x === -220) c.moveTo(x, yy); else c.lineTo(x, yy);
    }
    c.strokeStyle = '#ff6b60cc'; c.lineWidth = 3.5; c.stroke();
    c.restore();

    // 1.05s 猩红印章「阳性」砸下
    if (stampK > 0.01) {
      const sc = lerp(1.55, 1.0, stampK);
      fade(stampK, () => group(0, 178, sc, -0.06, () => {
        roundRect(0, 0, 390, 114, 16, '#8f1313f2', '#ff8075', 5);
        roundRect(0, 0, 370, 94, 10, null, '#ffb8b288', 2);
        txt('查出 · 阳性', 0, 1, 56, '#fff7ed', 900);
      }));
    } else {
      roundRect(0, 178, 320, 74, 12, '#0a1b30dd', '#72c9ff66', 2);
      txt('体检扫描中…', 0, 178, 32, ice, 650);
    }
  });

  drawSubtitle(['准确率 99% 的体检，查出阳性！', '你真的得病概率，是多少？']);
}

/* ==================== 场景 1：5.35–10.70s 碎裂暴击 → 不到 10% ==================== */
function sceneShock(t) {
  const lt = t - 5.35;
  drawBackdrop(t, ice);
  drawTopBar('直觉 vs 真相', ice);

  const shatter = E(lt, 0.35, 1.85);
  const reveal = Eout(lt, 1.05, 1.85);

  group(CX, STAGE_Y, 1, 0, () => {
    circle(0, 0, 340, '#071222ee', '#72c9ff55', 3);
    // 裂纹 + 99% 碎散飞出
    if (shatter < 0.98) {
      fade(1 - E(lt, 0.7, 1.45), () => {
        txt('直觉答案', 0, -148, 32, '#ffb6ad', 650);
        txt('99%', 0, -12, 164, '#ff6a5e', 900, 'VK Mono');
      });
    }
    if (shatter > 0.02) {
      fade(1 - E(lt, 1.2, 2.35), () => {
        for (const p of shardData) {
          const sx = p.ox + p.vx * shatter;
          const sy = p.oy + p.vy * shatter + 120 * shatter * shatter;
          group(sx, sy, 1, p.rot + p.vr * shatter, () => {
            c.fillStyle = p.gold ? gold : red;
            c.fillRect(-p.sz / 2, -p.sz * 0.35, p.sz, p.sz * 0.7);
          });
        }
      });
    }

    // 冰蓝真相大数字轰然压出：< 10% / 约 9%
    if (reveal > 0.01) {
      radGlow(0, 0, 360, ice, 0.32 * reveal);
      const sc = lerp(1.38, 1.0, reveal);
      fade(reveal, () => group(0, 0, sc, 0, () => {
        roundRect(0, -162, 260, 58, 29, '#123856', ice, 2.5);
        txt('实际真得病率', 0, -162, 30, white, 750);
        txt('≈9%', 0, -2, 196, ice, 900, 'VK Mono');
        rule(0, 118, 420, '#72c9ff88');
        txt('还 不 到  10% !', 0, 186, 56, cream, 850);
      }));
    }
  });

  drawSubtitle(lt < 1.25 ? ['直觉告诉你：肯定是 99%？'] : ['直觉告诉你：肯定是 99%？', '错！其实还不到 10%！']);
}

/* ==================== 场景 2：10.70–14.71s 1978 哈佛医学院测试 ==================== */
function sceneHarvard(t) {
  const lt = t - 10.70;
  drawBackdrop(t, goldDk);
  drawTopBar('1978 · 哈佛医学院实测', gold);

  stageFrame('#efc97b88');
  group(CX, STAGE_Y, 1, 0, () => {
    txt('NEW ENGLAND JOURNAL OF MEDICINE · 1978', 0, -334, 21, '#d8be89', 600, 'VK Mono');
    txt('60 名医生与医学生当场作答', 0, -278, 38, cream, 780);
    rule(0, -234, 580, '#efc97b66');

    // 6 × 10 = 60 枚医生圆灯
    const prog = E(lt, 0.25, 2.15);
    const cols = 10, rows = 6, sp = 66, x0 = -((cols - 1) * sp) / 2, y0 = -152;
    for (let i = 0; i < 60; i++) {
      const rank = harvardWrong[i];
      const lit = rank < Math.floor(prog * 60);
      const isRight = i < 11;        // 11/60 = 18.3% 答对
      const isMostWrong = i >= 11 && i < 38; // 约 45% 误答 95%–99%
      let fill = '#132438', stroke = '#4d6a8766';
      if (lit) {
        if (isRight) { fill = mint; stroke = '#b8ffea'; }
        else if (isMostWrong) { fill = red; stroke = '#ffb4ad'; }
        else { fill = '#c98e46'; stroke = '#ffe2b0'; }
      }
      const r = i % 10, q = Math.floor(i / 10);
      const px = x0 + r * sp, py = y0 + q * sp;
      circle(px, py, lit ? 23 : 20, fill, stroke, 2.2);
      if (lit) txt(isRight ? '✓' : '×', px, py + 1, 24, isRight ? '#052b22' : '#fff7f0', 900);
    }

    // 图例与统计
    roundRect(-195, 294, 300, 82, 14, '#361315ee', red, 2.2);
    txt('过半医生误答', -195, 274, 24, '#ffc2bc', 650);
    txt('严重高估概率', -195, 312, 27, white, 800);

    roundRect(195, 294, 300, 82, 14, '#0c2e28ee', mint, 2.2);
    txt('仅 11 / 60 答对', 195, 274, 24, '#9ef5da', 650);
    txt('正确率仅 18%', 195, 312, 27, white, 800);
  });

  drawSubtitle(['当年拿这道题考哈佛医学院，', '超过一半专业医生都算错了。']);
}

/* ==================== 场景 3：14.71–18.73s 两条极简前提 ==================== */
function scenePremise(t) {
  const lt = t - 14.71;
  drawBackdrop(t, iceDk);
  drawTopBar('核心前提 · 只有 2 个数字', ice);

  const k1 = Eout(lt, 0.05, 0.65);
  const k2 = Eout(lt, 0.85, 1.45);
  const k3 = Eout(lt, 1.85, 2.45);

  group(CX, STAGE_Y, 1, 0, () => {
    // 卡片 1：罕见病患病率
    fade(k1, () => group(0, -198 + 26 * (1 - k1), 1, 0, () => {
      roundRect(0, 0, 740, 210, 22, '#0c182bee', red, 3);
      txt('① 罕见病真实患病率', -320, -56, 29, '#ffaba4', 700, 'VK Sans', 'left');
      txt('0.1%', -320, 28, 108, red, 900, 'VK Mono', 'left');
      roundRect(195, 22, 245, 74, 14, '#361315', '#ff4f4288', 2);
      txt('1,000 人里 1 个', 195, 22, 30, cream, 760);
    }));

    // 卡片 2：检测准确率
    fade(k2, () => group(0, 62 + 26 * (1 - k2), 1, 0, () => {
      roundRect(0, 0, 740, 210, 22, '#0c182bee', ice, 3);
      txt('② 体检仪器准确率', -320, -56, 29, '#9cd9ff', 700, 'VK Sans', 'left');
      txt('99%', -320, 28, 108, ice, 900, 'VK Mono', 'left');
      roundRect(195, 22, 245, 74, 14, '#0f2d45', '#72c9ff88', 2);
      txt('仍有 1% 会误报', 195, 22, 30, cream, 760);
    }));

    // 底部悬念问号条
    fade(k3, () => group(0, 286, 1, 0, () => {
      roundRect(0, 0, 740, 114, 20, '#2a1c0aee', gold, 3);
      txt('为什么 99% 准，反而九成是误诊？', 0, 0, 36, gold, 820);
    }));
  });

  drawSubtitle(['假设一种罕见病，千分之一人会得。', '为什么 99% 准确，反而九成是误诊？']);
}

/* ==================== 场景 4：18.73–21.40s 万人矩阵 + 片名 ==================== */
function sceneTitleMatrix(t) {
  const lt = t - 18.73;
  drawBackdrop(t, ice);
  drawTopBar('10,000 人全员体检模拟', gold);

  stageFrame('#efc97b88');
  const expand = Eout(lt, 0.0, 1.05);
  group(CX, STAGE_Y, lerp(0.72, 1.0, expand), 0, () => {
    fade(clamp(expand * 1.15), () => c.drawImage(matrixBase, -M_SIZE / 2, -M_SIZE / 2));
    // 呼吸发光脉冲环
    const rr = 60 + 380 * E(lt, 0.05, 1.55);
    fade(1 - E(lt, 0.70, 1.65), () => circle(0, 0, rr, null, ice, 6));
  });

  // 中央半透明黑金压层 + 鎏金片名
  const titleIn = Eout(lt, 0.25, 0.85);
  fade(titleIn, () => {
    roundRect(CX, STAGE_Y, 720, 250, 24, 'rgba(4, 10, 20, 0.88)', gold, 3.5);
    goldTitle('假阳性陷阱', CX, STAGE_Y - 22, 108);
    rule(CX, STAGE_Y + 52, 460, gold);
    txt('FALSE POSITIVE TRAP  ·  10,000 SAMPLES', CX, STAGE_Y + 90, 21, '#e6c98e', 600, 'VK Mono');
  });

  drawSubtitle(['抓 10,000 个人来做体检，一秒看穿！']);
}

/* ==================== 场景 5：21.40–25.41s 真病人只有 10 人 ==================== */
function sceneTenTrue(t) {
  const lt = t - 21.40;
  drawBackdrop(t, redDk);
  drawTopBar('第一步 · 找出真生病的人', red);

  stageFrame('#ff4f4288');
  // 万人矩阵底图（微暗突出红点）
  fade(0.72, () => c.drawImage(matrixBase, M_X0, M_Y0));

  const pop = Eout(lt, 0.20, 0.95);
  // 左上角 10 颗真阳性猩红点放大闪亮
  const [hx1, hy1] = cellCenter(2, 2);
  const [hx2, hy2] = cellCenter(3, 6);
  const bx = (hx1 + hx2) / 2, by = (hy1 + hy2) / 2;

  fade(pop, () => {
    radGlow(bx, by, 72 + 12 * Math.sin(t * 6), red, 0.72);
    roundRect(bx, by, 68, 42, 8, 'rgba(110, 14, 14, 0.75)', '#ff9088', 2.8);
    for (const [r, col] of truePosGrid) {
      const [px, py] = cellCenter(r, col);
      circle(px, py, 3.9, red, '#fff5f2', 1);
    }
    // 引线标注框（保持完全在舞台边框内）
    line(bx, by + 22, bx, by + 84, '#ff8075', 3);
    line(bx, by + 84, bx + 98, by + 84, '#ff8075', 3);
    roundRect(bx + 266, by + 84, 336, 86, 14, '#360e10f2', red, 2.8);
    txt('真患病：仅 10 人', bx + 266, by + 70, 34, '#ffccc7', 850);
    txt('千分之一 (0.1%)', bx + 266, by + 105, 22, cream, 600);
  });

  // 右下角健康人群标识
  const okIn = Eout(lt, 1.15, 1.80);
  fade(okIn, () => {
    roundRect(CX + 120, STAGE_Y + 280, 440, 88, 16, '#071b30f2', ice, 2.6);
    txt('健康人：9,990 人', CX + 120, STAGE_Y + 266, 36, ice, 850);
    txt('占全场的 99.9%', CX + 120, STAGE_Y + 303, 22, cream, 600);
  });

  drawSubtitle(['千分之一真生病——其实只有 10 个人。', '剩下 9,990 个，全都是健康人。']);
}

/* ==================== 场景 6：25.41–29.43s 激光扫描炸出 100 假阳性 ==================== */
function sceneLaserScan(t) {
  const lt = t - 25.41;
  const scanP = E(lt, 0.20, 3.20);
  const scanY = M_Y0 + scanP * M_SIZE;

  drawBackdrop(t, orgDk);
  // 动态假阳性计数
  let fpCount = 0;
  for (const [r, col] of falsePosGrid) {
    if (cellCenter(r, col)[1] <= scanY) fpCount++;
  }
  drawTopBar(`误报假阳性：${fpCount} 人`, orange);

  stageFrame('#ff9e3d99');
  fade(0.68, () => c.drawImage(matrixBase, M_X0, M_Y0));

  // 真阳性 10 人（已亮红灯）
  for (const [r, col] of truePosGrid) {
    const [px, py] = cellCenter(r, col);
    radGlow(px, py, 16, red, 0.45);
    circle(px, py, 3.9, red, '#fff5f2', 0.9);
  }

  // 扫过的 100 个假阳性点炸亮成琥珀橙光
  for (const [r, col] of falsePosGrid) {
    const [px, py] = cellCenter(r, col);
    if (py <= scanY) {
      const age = clamp((scanY - py) / 48);
      radGlow(px, py, 20 + 10 * (1 - age), orange, 0.65);
      circle(px, py, 4.3 + 2 * (1 - age), orange, '#fff7dc', 1);
    }
  }

  // 激光扫描线
  if (scanP > 0 && scanP < 0.995) {
    box(M_X0, scanY - 26, M_SIZE, 26, gradV(scanY - 26, scanY, [[0, 'rgba(114,201,255,0)'], [1, 'rgba(114,201,255,0.42)']]));
    line(M_X0, scanY, M_X0 + M_SIZE, scanY, '#aef0ff', 4);
  }

  // 左下角实时双数对照
  roundRect(CX, STAGE_Y + 318, 690, 96, 16, '#0b101aee', gold, 2.5);
  txt('真阳性', CX - 235, STAGE_Y + 300, 24, '#ff9c94', 650);
  txt('10 人', CX - 235, STAGE_Y + 338, 34, red, 900, 'VK Mono');
  box(CX - 70, STAGE_Y + 286, 2, 64, '#efc97b55');
  txt('假阳性（误报）', CX + 135, STAGE_Y + 300, 24, '#ffd29c', 650);
  txt(`${fpCount} 人`, CX + 135, STAGE_Y + 338, 34, orange, 900, 'VK Mono');

  drawSubtitle(['99% 准确，意味着健康人也有 1% 误报。', '9,990 人的 1%，就是整整 100 个假阳性！']);
}

/* ==================== 共享：110 颗阳性大圆珠布局（11 行 × 10 列） ==================== */
function orbPos(idx) {
  const row = Math.floor(idx / 10), col = idx % 10;
  const spX = 64, spY = 54;
  return [CX + (col - 4.5) * spX, 558 + row * spY];
}

/* ==================== 场景 7：29.43–34.78s 蓄力吸磁 → 32.10s Gasolina Drop 锁阵 ==================== */
function sceneCluster(t) {
  const lt = t - 29.43;
  const bgFade = 1 - E(lt, 0.1, 1.50);

  drawBackdrop(t, orange);
  drawTopBar('全部阳性拉出来站成一排', orange);

  stageFrame('#efc97b77');
  fade(bgFade * 0.65, () => c.drawImage(matrixBase, M_X0, M_Y0));

  // 顶部图例（随 32.10s Drop 瞬间弹入，严格居中对称）
  fade(E(lt, 2.55, 2.90), () => {
    circle(CX - 332, 478, 11, red, '#fff', 1.5);
    txt('真患病 10 人（仅 1 排）', CX - 310, 478, 24, '#ffbbb5', 750, 'VK Sans', 'left');
    circle(CX + 42, 478, 11, orange, '#fff', 1.5);
    txt('误报 100 人（整 10 排）', CX + 64, 478, 24, '#ffd7a8', 750, 'VK Sans', 'left');
  });

  // 110 颗发光珠子在低音抽空期蓄力吸磁，恰在 32.10s (lt=2.67s) Drop 炸响瞬间锁阵！
  for (let i = 0; i < allPosSorted.length; i++) {
    const it = allPosSorted[i];
    const [sx, sy] = cellCenter(it.r, it.col);
    const [tx, ty] = orbPos(i);
    const delay = (i / allPosSorted.length) * 0.24;
    const u = EinOut(lt, 0.15 + delay, 2.35 + delay);
    const px = lerp(sx, tx, u), py = lerp(sy, ty, u);
    const rad = lerp(4.2, 20.5, u);
    const col = it.isTrue ? red : orange;
    if (u > 0.4) radGlow(px, py, rad * 1.45, col, 0.22);
    circle(px, py, rad, col, '#fff7e8aa', lerp(0.8, 1.8, u));
  }

  // 下方强调条（随 32.10s Drop 同步砸出）
  fade(E(lt, 2.55, 2.90), () => {
    roundRect(CX, 1170, 650, 64, 14, '#24140be8', orange, 2.4);
    txt('110 个阳性里，整整 100 个都是健康的！', CX, 1170, 29, cream, 820);
  });

  drawSubtitle(['把所有阳性拉出来站成一排：', '110 个阳性里，100 个都是健康的！']);
}

/* ==================== 场景 8：34.78–38.79s 算式定格 + 基准率谬误 ==================== */
function sceneFormula(t) {
  const lt = t - 34.78;
  drawBackdrop(t, iceDk);
  drawTopBar('贝叶斯定理 · 基准率谬误', gold);

  stageFrame('#efc97b88');
  group(CX, STAGE_Y, 1, 0, () => {
    // 顶部红橙比例条（10 : 100，直观绝杀）
    txt('全部 110 个阳性结果构成', 0, -296, 30, slate, 680);
    const barW = 680, redW = Math.round(barW * 10 / 110);
    roundRect(0, -214, barW, 82, 16, '#2b160a', '#efc97b66', 2);
    box(-barW / 2, -255, redW, 82, red);
    box(-barW / 2 + redW, -255, barW - redW, 82, orange);
    txt('10', -barW / 2 + redW / 2, -214, 30, '#fff', 900, 'VK Mono');
    txt('100 个假阳性（90.9%）', -barW / 2 + redW + (barW - redW) / 2, -214, 34, '#210f03', 880);

    // 巨大算式卡片
    const k = Eout(lt, 0.25, 0.90);
    fade(k, () => group(0, 32, lerp(0.92, 1.0, k), 0, () => {
      roundRect(0, 0, 700, 310, 26, '#091628f2', gold, 3.5);
      txt('真得病的真实概率', 0, -98, 30, gold, 700);
      txt('10 ÷ 110 ≈', -108, 12, 68, cream, 850, 'VK Mono');
      txt('9%', 224, 12, 106, ice, 900, 'VK Mono');
      rule(0, 92, 540, '#efc97b66');
      txt('精确值 9.02%  ·  受限于 0.1% 超低患病率', 0, 126, 23, '#b8cae0', 600);
    }));

    // 底部结论徽章
    fade(Eout(lt, 1.25, 1.9), () => {
      roundRect(0, 276, 660, 86, 16, '#142a40ee', ice, 2.5);
      txt('不是仪器烂，是健康人基数太大了', 0, 276, 33, white, 800);
    });
  });

  drawSubtitle(['所以你拿到阳性，真得病只有 9%！', '不是仪器烂，是健康人基数太大了。']);
}

/* ==================== 场景 9：38.79–44.14s 二次复查反转 → 91% ==================== */
function sceneRetest(t) {
  const lt = t - 38.79;
  const sweep = E(lt, 0.35, 2.35);
  const sweepY = 530 + sweep * 630;
  const gaugeK = Eout(lt, 1.85, 3.30);
  const probVal = Math.round(lerp(9, 91, gaugeK));

  drawBackdrop(t, mint);
  drawTopBar('独立复查一次 · 奇迹反转', mint);

  stageFrame('#63f0c488');

  // 110 颗珠子（紧凑排版 y∈[478, 938]，与下方概率表盘留出充足呼吸空间）
  const sweepLineY = 468 + sweep * 490;
  for (let i = 0; i < allPosSorted.length; i++) {
    const it = allPosSorted[i];
    const row = Math.floor(i / 10), col = i % 10;
    const tx = CX + (col - 4.5) * 62, ty = 480 + row * 46;
    const keepOrange = !it.isTrue && (i - 10) === doublePosFalseIdx;
    const passed = ty <= sweepLineY;
    if (it.isTrue) {
      radGlow(tx, ty, 26, red, 0.45);
      circle(tx, ty, 17, red, '#fff', 2);
    } else if (keepOrange) {
      radGlow(tx, ty, 25, orange, 0.42);
      circle(tx, ty, 17, orange, '#fff', 2);
    } else if (passed) {
      circle(tx, ty, 10.5, '#102133', '#36546d44', 1);
    } else {
      circle(tx, ty, 17, orange, '#fff7e888', 1.4);
    }
  }

  // 薄荷绿二次复查激光线
  if (sweep > 0.01 && sweep < 0.99) {
    box(M_X0, sweepLineY - 22, M_SIZE, 22, gradV(sweepLineY - 22, sweepLineY, [[0, 'rgba(99,240,196,0)'], [1, 'rgba(99,240,196,0.45)']]));
    line(M_X0, sweepLineY, M_X0 + M_SIZE, sweepLineY, '#a6ffe5', 4.5);
  }

  // 下半区飙升概率表盘
  fade(E(lt, 0.65, 1.35), () => {
    roundRect(CX, 1106, 700, 166, 22, '#06211cee', mint, 3.2);
    txt('二次复查仍为阳性 · 真得病概率', CX - 115, 1066, 26, '#9cf5d8', 700);
    txt('10 ÷ (10 + 1)  ·  精确 90.75%', CX - 115, 1138, 25, cream, 600, 'VK Mono');
    txt(`${probVal}%`, CX + 225, 1106, 98, mint, 900, 'VK Mono');
  });

  drawSubtitle(['所以医生总让你“再复查一次”：', '如果二次还是阳，概率瞬间飙到 91%！']);
}

/* ==================== 场景 10：44.14–48.15s 护盾结论 ==================== */
function sceneShield(t) {
  const lt = t - 44.14;
  drawBackdrop(t, goldDk);
  drawTopBar('看懂体检单的保命常识', gold);

  const k = Eout(lt, 0.0, 0.65);
  group(CX, STAGE_Y, lerp(0.92, 1.0, k), 0, () => {
    radGlow(0, -40, 360, gold, 0.25);
    // 简约几何发光护盾
    c.save();
    c.beginPath();
    c.moveTo(0, -295);
    c.lineTo(260, -205);
    c.quadraticCurveTo(268, 108, 0, 234);
    c.quadraticCurveTo(-268, 108, -260, -205);
    c.closePath();
    c.fillStyle = '#09182aee'; c.fill();
    c.strokeStyle = gold; c.lineWidth = 6; c.stroke();
    c.restore();

    txt('初筛阳性', 0, -142, 42, red, 850);
    txt('≠', 0, -58, 86, gold, 900, 'VK Mono');
    txt('最终确诊', 0, 28, 46, mint, 850);

    rule(0, 96, 220, '#efc97b88');
    txt('先别慌 · 等复查', 0, 138, 25, cream, 720);

    // 下方总结卡
    roundRect(0, 315, 720, 96, 18, '#23170aee', gold, 2.6);
    txt('越罕见的病，初筛假阳性越吓人', 0, 315, 34, gold, 820);
  });

  drawSubtitle(['越罕见的病，初筛假阳性越吓人。', '别被单次红灯吓垮，一定要等复查！']);
}

/* ==================== 场景 11：48.15–53.50s 扣数字互动尾卡 ==================== */
function sceneCTA(t) {
  const lt = t - 48.15;
  drawBackdrop(t, goldDk);
  drawTopBar('说实话 · 别偷改答案', gold);

  const bPulse = 1 + 0.025 * Math.sin(lt * 5.0);
  group(CX, STAGE_Y, 1, 0, () => {
    goldTitle('假阳性陷阱', 0, -296, 84);
    rule(0, -220, 520, '#efc97b88');
    txt('刚才第一反应，你以为真得病率是多少？', 0, -158, 32, cream, 760);

    // 巨型互动选项 1
    group(0, -28, bPulse, 0, () => {
      roundRect(0, 0, 720, 148, 24, '#361315ee', red, 3.5);
      txt('以为是 99% · 中招了', -296, -24, 34, cream, 820, 'VK Sans', 'left');
      txt('正常！一半哈佛医生也踩坑', -296, 26, 24, '#ffb5ad', 600, 'VK Sans', 'left');
      roundRect(245, 0, 150, 86, 16, red);
      txt('扣 1', 245, 1, 42, '#fff', 900);
    });

    // 巨型互动选项 2
    group(0, 162, 1, 0, () => {
      roundRect(0, 0, 720, 148, 24, '#0c2e28ee', mint, 3.5);
      txt('算对不到 10% · 大神', -296, -24, 34, cream, 820, 'VK Sans', 'left');
      txt('你跑赢了大多数人的直觉', -296, 26, 24, '#9ef5da', 600, 'VK Sans', 'left');
      roundRect(245, 0, 150, 86, 16, mint);
      txt('扣 2', 245, 1, 42, '#052b22', 900);
    });

    // 参考文献与系列落款（保持高亮，不黑屏利于停留评论）
    txt('来源：Casscells et al., N. Engl. J. Med. 1978（模型数值为教学示意）', 0, 314, 21, '#9ab0c7', 500);
    txt('夜航船 · 数学反常识', 0, 356, 25, gold, 700);
  });

  drawSubtitle(['说实话，开头你是不是也以为 99%？', '中招扣 1，算对扣 2！']);
}

/* ==================== 主渲染函数 seek(t) ==================== */
function render(t) {
  initAssets();
  c = stage.getContext('2d');
  c.clearRect(0, 0, W, H);

  if (t < 5.35)       sceneHook(t);
  else if (t < 10.70) sceneShock(t);
  else if (t < 14.71) sceneHarvard(t);
  else if (t < 18.73) scenePremise(t);
  else if (t < 21.40) sceneTitleMatrix(t);
  else if (t < 25.41) sceneTenTrue(t);
  else if (t < 29.43) sceneLaserScan(t);
  else if (t < 34.78) sceneCluster(t);
  else if (t < 38.79) sceneFormula(t);
  else if (t < 44.14) sceneRetest(t);
  else if (t < 48.15) sceneShield(t);
  else                sceneCTA(t);

  // 重拍微闪转场（10.70s 主歌鼓点进 + 32.10s Gasolina 副歌 Drop 强暖金爆闪）
  for (const at of [5.35, 14.71, 18.73, 21.40, 25.41, 29.43, 34.78, 38.79, 44.14, 48.15]) {
    const v = E(t, at - 0.05, at) * (1 - E(t, at, at + 0.22));
    if (v > 0.005) fade(v * 0.14, () => box(0, 0, W, H, '#ffe5b0'));
  }
  const verseHit = E(t, 10.58, 10.70) * (1 - E(t, 10.70, 11.12));
  if (verseHit > 0.005) fade(verseHit * 0.36, () => box(0, 0, W, H, '#fff2d0'));
  const dropHit = E(t, 31.96, 32.10) * (1 - E(t, 32.10, 32.58));
  if (dropHit > 0.005) fade(dropHit * 0.50, () => box(0, 0, W, H, '#fff2d0'));
}

/* ==================== 抖音多规格封面 paintCover(canvas, w, h) ==================== */
window.paintCover = (canvas, w, h) => {
  initAssets();
  canvas.width = w; canvas.height = h;
  c = canvas.getContext('2d');
  const tall = h > w;

  box(0, 0, w, h, gradV(0, h, [[0, '#040a16'], [0.5, '#071426'], [1, '#02060d']]));
  radGlow(w / 2, h * (tall ? 0.56 : 0.54), Math.max(w, h) * 0.55, '#194a70', 0.28);
  radGlow(w / 2, h * (tall ? 0.60 : 0.60), Math.min(w, h) * 0.42, orange, 0.22);

  // 背景暗渐变置于高亮红橙珠子下方，确保封面色泽鲜明抓眼
  box(0, 0, w, h, gradV(0, h, [[0, 'rgba(3,7,16,0.92)'], [0.36, 'rgba(3,7,16,0.38)'], [0.76, 'rgba(3,7,16,0.38)'], [1, 'rgba(2,5,10,0.94)']]));

  // 背景矩阵示意（居中 11×10 大珠方阵视觉锤）
  const mx = w / 2, my = h * (tall ? 0.60 : 0.58);
  const sc = tall ? (w === 1080 && h === 1920 ? 1.05 : 0.96) : 0.68;
  group(mx, my, sc, 0, () => {
    fade(0.32, () => c.drawImage(matrixBase, -400, -400));
    const spX = 64, spY = 54;
    for (let i = 0; i < 110; i++) {
      const r = Math.floor(i / 10), col = i % 10;
      const px = (col - 4.5) * spX, py = (r - 5) * spY;
      const isT = i < 10;
      radGlow(px, py, 32, isT ? red : orange, 0.36);
      circle(px, py, 20, isT ? red : orange, '#fff7e8cc', 2);
    }
  });

  const topY = tall ? (h === 1920 ? 225 : 108) : 82;
  txt('夜航船 · 数学反常识', mx, topY, tall ? 38 : 34, gold, 720);
  rule(mx, topY + 38, tall ? 420 : 380, '#efc97b88');

  if (tall) {
    goldTitle('体检阳性', mx, h === 1920 ? 415 : 292, 168);
    txt('其实 9 成没病？', mx, h === 1920 ? 580 : 458, 108, white, 900);
    roundRect(mx, h - (h === 1920 ? 275 : 148), 720, 88, 44, '#0c182bee', gold, 3);
    txt('准确率 99% · 真患病率仅 9%？', mx, h - (h === 1920 ? 275 : 148), 36, gold, 820);
  } else {
    goldTitle('体检阳性，其实9成没病？', mx, 224, 106);
    roundRect(mx, h - 102, 760, 82, 41, '#0c182bee', gold, 3);
    txt('假阳性陷阱 · 准确率 99% 背后的贝叶斯反转', mx, h - 102, 33, gold, 800);
  }
  c = stage.getContext('2d');
};

/* ==================== 引擎接口暴露 ==================== */
window.FPS = FPS;
window.END = END;
window.META = { title: '数学反常识 · 体检“假阳性”陷阱（9:16 竖屏）' };
window.seek = t => render(clamp(t, 0, END));
window.READY = false;

Promise.all(
  document.fonts && document.fonts.load
    ? [
        document.fonts.load('700 108px "VK Serif"', '假阳性陷阱体检其实9成没病'),
        document.fonts.load('700 58px "VK Sans"', '夜航船数学反常识'),
        document.fonts.load('800 120px "VK Mono"', '0123456789%≈'),
        document.fonts.ready,
      ]
    : [Promise.resolve()]
).then(() => {
  initAssets();
  render(0);
  window.READY = true;
});
})();
