(() => {
'use strict';
const tau = Math.PI * 2, gold = '#f4ca78', ink = '#e8c170', cream = '#fff3da';
const red = '#ff6758', ice = '#7fd6ff', mint = '#61ffbf', dark = '#080a0f';
const W = 1920, H = 1080, white = '#fff6de';
const sin = Math.sin, cos = Math.cos, PI = Math.PI;
let c, seed = 8;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

function ease(t, a, b) { let u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); }
const E = ease;
const clamp = x => Math.max(0, Math.min(x, 1));
const mix = (a, b, k) => a + (b - a) * k;
const mod = (x, n) => ((x % n) + n) % n;
const pt = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)];

function group(x, y, s, r, fn) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(r); fn(); c.restore(); }
function box(x, y, w, h, f) { c.fillStyle = f; c.fillRect(x, y, w, h); }
function path(points, f, l, w = 1) {
  c.beginPath();
  for (let i = 0; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
  if (f) { c.fillStyle = f; c.fill(); }
  if (l) { c.strokeStyle = l; c.lineWidth = w; c.stroke(); }
}
function circle(x, y, r, f, l, w = 1) {
  c.beginPath(); c.arc(x, y, r, 0, tau);
  if (f) { c.fillStyle = f; c.fill(); }
  if (l) { c.lineWidth = w; c.strokeStyle = l; c.stroke(); }
}
function txt(str, x, y, size, color, weight = 700, font = 'VK Serif') {
  c.fillStyle = color; c.font = weight + ' ' + size + 'px "' + font + '"';
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(str, x, y);
}
function txtL(str, x, y, size, color, weight = 600, font = 'VK Sans') {
  c.fillStyle = color; c.font = weight + ' ' + size + 'px "' + font + '"';
  c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(str, x, y);
}
function grad(g, ...colors) { colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v)); return g; }
function star(x, y, r, f, n = 4) {
  let p = [];
  for (let j = 0; j < 2 * n; j++) { let a = j * PI / n, d = j % 2 ? r * 0.34 : r; p.push(x + sin(a) * d, y - cos(a) * d); }
  path(p, f);
}
function cache(w, h, draw) {
  let old = c, el = document.createElement('canvas'); el.width = w; el.height = h;
  c = el.getContext('2d'); c.translate(w / 2, h / 2); draw(); c = old; return el;
}
function stamp(img, x = 0, y = 0) { c.drawImage(img, x - img.width / 2, y - img.height / 2); }
function fade(k, fn) { if (k <= 0.004) return; c.save(); c.globalAlpha *= clamp(k); fn(); c.restore(); }
function rule(x, y, len, col = gold) { box(x - len / 2, y, len, 1.5, col); star(x - len / 2, y, 6, col); star(x + len / 2, y, 6, col); }
function oval(x, y, rx, ry, f, angle = 0) { c.beginPath(); c.ellipse(x, y, rx, ry, angle, 0, tau); c.fillStyle = f; c.fill(); }
function line(a, f, w) { c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; path(a, null, f, w); c.restore(); }
function type(s, x, y, h, f = white, w = 650) { txt(s, x, y, h, f, w, 'VK Sans'); }
function foil(y, h) { return grad(c.createLinearGradient(0, y - h * 0.5, 0, y + h * 0.5), '#d29449', '#fff1bc', '#e9bb69', '#a16630'); }
function vertical(a, b, ...colors) { return grad(c.createLinearGradient(0, a, 0, b), ...colors); }
function horiz(a, b, ...colors) { return grad(c.createLinearGradient(a, 0, b, 0), ...colors); }
function ringText(s, x, y, size) { txt(s, x, y, size, foil(y, size), 850); }
const splash = (x, y, r, color) => circle(x, y, r, grad(c.createRadialGradient(x, y, 0, x, y, r), color, color.slice(0, 7) + '00'));
const num = (str, x, y, size, f = ink) => txt(String(str), x, y, size, f, 800, 'VK Mono');
function round(x, y, w, h, r, f, b, l = 2) {
  c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, r);
  if (f) { c.fillStyle = f; c.fill(); }
  if (b) { c.strokeStyle = b; c.lineWidth = l; c.stroke(); }
}
function glowLine(points, col, w, blur) { c.save(); c.shadowColor = col; c.shadowBlur = blur; line(points, col, w); c.restore(); }

function sub(s, col = cream, h = 58) {
  const fs = Math.min(h, 1660 / Math.max(1, s.length));
  txt(s, 960, 932, fs, '#000c', 800);
  txt(s, 960, 927, fs, col, 800);
}
function finish(s, col = cream, h = 58) {
  box(0, 806, W, 274, vertical(806, 1080, '#06091000', '#060910f2', '#05080d', '#030508'));
  if (s) sub(s, col, h);
}

/* --------------------- 暗夜城市缓存与高精车辆贴图 --------------------- */
let city, vehicles, streetLights;

function bldg(x, y, w, h, z) {
  const dx = z * 0.32, dy = -z * 0.57;
  group(x, y, 1, 0, () => {
    path([0, 0, 0, h, -z * 0.58, h + z * 0.51, w - z * 0.58, h + z * 0.51, w, h, w, 0], '#00071388');
    path([0, 0, dx, dy, dx, dy + h, 0, h], '#17293d');
    path([0, h, w, h, w + dx, h + dy, dx, h + dy], '#25374a');
    for (let j = 4; j < z * 0.57 - 1; j += 5) {
      const off = j * 0.32 / 0.57;
      for (let i = 2; i < w - 3; i += 6) box(i + off, h - j, 3, 2, rand() < 0.17 ? '#ffdc89b4' : '#102033');
      for (let i = 4; i < h - 2; i += 7) box(off - 2, i - j, 1.5, 3, rand() < 0.13 ? '#74cdffbd' : '#111e2c');
    }
    box(dx, dy, w, h, rand() < 0.5 ? '#23384c' : '#1d3043');
    line([dx, dy + h, dx, dy, dx + w, dy], '#395771', 1.5);
    line([dx + w, dy, dx + w, dy + h, dx, dy + h], '#0c1926', 2);
    if (w > 24 && h > 27) {
      const a = dx + w * 0.3, b = dy + h * 0.3;
      box(a, b, w * 0.41, h * 0.42, '#152539');
      box(a + 4, b - 2, w * 0.32, h * 0.34, '#2e475c');
      for (let k = 0; k < 3; k++) box(a + 5, b + 2 + k * 3, w * 0.27, 1, '#17253a');
    }
    if (z > 60) { splash(dx, dy, 11, '#ff645a9c'); circle(dx, dy, 1.8, '#ff7563'); }
  });
}

function cityNight() {
  box(-1100, -700, 2200, 1400, '#0b1726');
  group(-281, -43, 1, -0.24, () => {
    for (let i = -9; i <= 11; i++) for (let j = -8; j <= 8; j++) {
      const x = i * 139, y = j * 102;
      box(x - 6, y - 6, 132, 96, '#24394a');
      box(x - 4, y - 4, 128, 92, '#112130');
      if (rand() < 0.09) {
        for (let k = 0; k < 44; k++) circle(x + rand() * 117, y + rand() * 74, 4 + rand() * 9, rand() < 0.4 ? '#103136' : '#1c3840');
      } else {
        const split = rand() > 0.37 ? 2 : 3;
        for (let k = 0; k < split; k++) for (let v = 0; v < 2; v++) {
          if (rand() < 0.13) continue;
          const z = Math.pow(rand(), 3) * 82 + 9;
          bldg(x + 3 + k * 118 / split, y + v * 40 + 2, 115 / split - 7 - rand() * 9, 34 - rand() * 9, z);
        }
      }
      for (let k = 0; k < 6; k++) {
        const xx = x + k * 22, yy = y - 9;
        if (rand() < 0.67) { oval(xx, yy, 4, 1.27, '#ffcb7a'); splash(xx, yy, 10, '#ffad4055'); }
        if (rand() < 0.52) box(x - 9, y + k * 16, 2.2, 4.4, rand() < 0.6 ? '#f7d899' : '#a4ceea');
      }
    }
  });
  const river = [];
  for (let y = -710; y < 710; y += 18) river.push(-304 + 121 * sin(0.006 * y + 0.64) - y * 0.26, y);
  line(river, '#05111b', 137); line(river, '#32495c', 125); line(river, '#edb8639b', 118);
  line(river, '#08293c', 115); line(river, '#0a2637', 84);
  for (let j = 0; j < river.length; j += 2) {
    const x = river[j], y = river[j + 1];
    for (let k = 0; k < 6; k++) box(x - 32 + rand() * 68, y + 15 * rand(), rand() * 13, 1.4, '#5898b450');
    for (const d of [-1, 1]) {
      const xx = x + d * 57; circle(xx, y, 1.58, '#e8d08c'); splash(xx, y, 13, '#eeba5050');
    }
  }
  box(-1100, -720, 2200, 1440, grad(c.createRadialGradient(-342, -80, 90, -342, -80, 1250), '#01071035', '#050e225f', '#031326bd', '#01040afb'));
}

function carPaint(body) {
  oval(1, 0, 25, 10, '#030a1191');
  for (const d of [-1, 1]) {
    path([12, 3.4 * d, 39, 8 * d, 45, 2 * d, 12, d], horiz(11, 42, '#fff6cb88', '#fff6cb00'));
    box(-30, 4.7 * d, 16, 1.6, horiz(-30, -14, '#ff3a1500', '#fc4f22'));
  }
  round(0, 0, 33, 15.5, 4.5, vertical(-9, 9, '#314455', body, body, '#20334b'), '#05101a', 1.2);
  round(-1, 0, 21, 13, 3, '#081522');
  round(-2, 0, 12, 12, 2, body); box(-7, -6, 10, 1, '#ffffffe0');
  for (let d of [-1, 1]) {
    box(13, 4.5 * d - 1.3, 3.5, 2.6, white); splash(16, 4 * d, 9, '#ffe5b47a');
    box(-17, 4.5 * d - 1.5, 3, 3, '#ff4a33'); splash(-15, 4 * d, 11, '#ff3a235e');
  }
}

function init() {
  seed = 301;
  city = cache(2200, 1400, cityNight);
  vehicles = ['#e7dbbd', '#7f99af', '#c89d81', '#d9efff', '#ffbc23'].map(col => cache(98, 44, () => carPaint(col)));
  streetLights = Array.from({ length: 105 }, () => [rand() * 1900, rand() * 910, rand() * 5]);
}

function cityView(t) {
  stamp(city, 960, 540);
  for (let [x, y, a] of streetLights) circle(x, y, 1.28 + sin(t * 1.3 + a), a > 3 ? '#edaf52b3' : '#c3edff92');
  box(0, 0, W, 163, vertical(0, 163, '#030712e3', '#020a1500'));
}

/* --------------------- 通用抬头与路网模型 --------------------- */
const start = [170, 455], north = [642, 390], south = [642, 520], end = [1115, 455];

function makeRoad(a, b, c1, c2) {
  const points = [a], dist = [0], coords = [...a];
  for (let i = 1; i <= 60; i++) {
    const u = i / 60;
    let p;
    if (c1 && c2) {
      p = pt(pt(pt(a, c1, u), pt(c1, c2, u), u), pt(pt(c1, c2, u), pt(c2, b, u), u), u);
    } else if (c1) {
      p = pt(pt(a, c1, u), pt(c1, b, u), u);
    } else {
      p = pt(a, b, u);
    }
    const prev = points.at(-1);
    points.push(p); dist.push(dist.at(-1) + Math.hypot(p[0] - prev[0], p[1] - prev[1])); coords.push(...p);
  }
  const len = dist.at(-1);
  function locate(u) {
    const d = len * clamp(u); let j = Math.min(60, Math.max(1, Math.floor(u * 60)));
    while (j > 1 && dist[j - 1] > d) j--;
    while (j < 60 && dist[j] < d) j++;
    const v = points[j - 1], w = points[j], p = pt(v, w, (d - dist[j - 1]) / (dist[j] - dist[j - 1]));
    return [...p, Math.atan2(w[1] - v[1], w[0] - v[0])];
  }
  return { points, dist, coords, len, locate };
}
// 直观几何：外环绕城远路(45分) > 市中心短跨桥(≈0分)，使新捷径像素路程明显短于老路
const roads = [
  makeRoad(start, north),
  makeRoad(north, end, [615, 78], [1150, 105]),
  makeRoad(start, south, [135, 805], [670, 832]),
  makeRoad(south, end),
  makeRoad(north, south),
];

function mark(x, y, txtValue, col = cream, w = 151, h = 61, fs = 35) {
  round(x, y, w, h, 12, '#07101cf7', col, 2.3);
  type(txtValue, x, y - 1, fs, col, 770);
}
function header(rightTag = '1968 经典数学模型') {
  type('布雷斯悖论', 202, 72, 46, cream, 780);
  box(348, 50, 2, 44, '#d1af6c98');
  type(rightTag, 520, 72, 30, gold, 600);
  rule(340, 120, 520, '#f2bf706f');
}
function readout(title, big, units, note, foot, col = cream, top = '') {
  const x = 1550;
  box(1130, 0, 790, 820, horiz(1130, 1920, '#01071100', '#040c19e8', '#020913fa', '#030811'));
  if (top) type(top, x, 118, 32, gold);
  txt(title, x, 224, 56, white, 790);
  rule(x, 294, 419, '#d9b66ba8');
  const size = big.length > 3 ? 132 : 156;
  txt(big, x, 434, size, col, 810, 'VK Mono');
  type(units, x, 564, 42, col, 730);
  if (note) type(note, x, 648, 40, cream, 720);
  if (foot) type(foot, x, 726, 33, gold);
}

/* --------------------- 第一幕：2003 首尔清溪川 + 1990 纽约 42 街 --------------------- */
function seoulScene(t) {
  const demo = E(t, 2.15, 4.10);      // 2.15s 起拆掉高架化为清溪川河道
  const improve = E(t, 4.34, 6.20);   // 4.34s 后周边道路转绿提速
  const strike = E(t, 4.70, 5.25);

  cityView(t);
  header('真实案例 · 2003 韩国首尔');

  // 左侧主舞台：周边平行道路（从堵红转为冰蓝/薄荷绿畅通）+ 中央高架/清溪川
  const netCol = improve > 0.45 ? mint : (improve > 0.15 ? ice : red);
  [215, 655].forEach((ry, idx) => {
    const roadPts = [140, ry, 1080, ry];
    line(roadPts, '#030913', 62);
    glowLine(roadPts, netCol, 50, 12);
    line(roadPts, improve > 0.45 ? '#0f3f35' : '#5e1c20', 42);
    c.save(); c.setLineDash([14, 14]); line(roadPts, '#fff0d088', 1.6); c.restore();
    for (let j = 0; j < 7; j++) {
      const spd = mix(0.06, 0.24, improve);
      const ux = mod(j / 7 + t * spd + idx * 0.09, 1);
      const cx = mix(170, 1050, ux);
      group(cx, ry + (idx ? 10 : -10), 0.85, 0, () => stamp(vehicles[(j + idx) % 4]));
    }
  });
  mark(610, 152, improve > 0.45 ? '周边平行大道：车速提升' : '周边平行大道：拥堵预警', improve > 0.45 ? mint : red, 360, 50, 26);

  // 中央横贯：6 车道清溪川高架（2.15s 后拆除淡出，替换为发光溪流公园）
  const riverAlpha = demo;
  if (riverAlpha > 0.02) {
    fade(riverAlpha, () => {
      const rPts = [110, 435, 1110, 435];
      line(rPts, '#051524', 118);
      glowLine(rPts, '#3cc6ff', 92, 16);
      line(rPts, '#0b3854', 82);
      // 两岸暖金灯带与绿树
      for (let x = 140; x <= 1080; x += 64) {
        circle(x, 382, 11, '#184b3e');
        circle(x, 488, 11, '#184b3e');
        circle(x + 28, 392, 2.2, '#ffe09b');
        circle(x + 28, 478, 2.2, '#ffe09b');
      }
      // 水面流光波纹
      for (let k = 0; k < 10; k++) {
        const wx = mix(150, 1060, mod(k / 10 + t * 0.14, 1));
        box(wx, 424 + (k % 2) * 18, 42, 3, '#a4e8ff88');
      }
      mark(610, 435, '清溪川生态河道（已无机动车）', '#b8efff', 400, 56, 26);
    });
  }

  // 待拆除高架桥主体（红灯拥堵双排车流）
  const bridgeAlpha = 1 - demo;
  if (bridgeAlpha > 0.02) {
    fade(bridgeAlpha, () => {
      const bPts = [120, 435, 1100, 435];
      line(bPts, '#02070e', 120);
      glowLine(bPts, red, 98, 14);
      line(bPts, '#28171c', 88);
      line(bPts, '#5a1a20', 76);
      for (const off of [-24, 0, 24]) {
        c.save(); c.setLineDash([12, 12]); line([130, 435 + off, 1090, 435 + off], '#ffffff50', 1.4); c.restore();
      }
      for (let lane = 0; lane < 3; lane++) {
        for (let j = 0; j < 7; j++) {
          const cx = mix(165, 1055, mod(j / 7 + t * 0.05 + lane * 0.04, 1));
          group(cx, 408 + lane * 27, 0.78, 0, () => stamp(vehicles[(j + lane) % 4]));
        }
      }
      mark(610, 435, '清溪川 6 车道高架 · 16.8 万辆/天', red, 430, 58, 26);
    });
  }

  // 右侧数据读数面板
  if (t < 4.34) {
    readout('拆掉市中心高架', '16.8', '万辆 / 天', '2003 · 韩国首尔', '六车道主干道被彻底夷平', red, '真实城市事件');
    finish('2003 年，韩国首尔拆掉了一条每天通车 16.8 万辆的六车道高架。');
  } else {
    box(1130, 0, 790, 820, horiz(1130, 1920, '#01071100', '#040c19e8', '#020913fa', '#030811'));
    type('拆除后结果', 1550, 118, 32, gold);
    // 上方：被划掉的担忧卡片
    round(1550, 266, 560, 134, 14, '#241214', red, 2.5);
    type('原预测：全城交通彻底瘫痪', 1550, 266, 30, '#ffc4bc', 760);
    if (strike > 0.01) {
      line([1310, 224, mix(1310, 1790, strike), mix(224, 308, strike)], red, 7);
    }
    // 下方：实际结果反转翻绿
    round(1550, 535, 560, 265, 16, '#0b2522', mint, 3);
    type('实际运行结果', 1550, 456, 30, mint, 650);
    txt('不降反升', 1550, 542, 74, white, 850);
    type('车流智能分流 · 市中心车速反而更快', 1550, 622, 26, gold, 650);
    finish('全城原本以为要彻底瘫痪——结果市中心车速反而变快了。');
  }
}

function ny42Scene(t) {
  const lt = t - 8.59;
  const closeK = E(lt, 0.85, 1.55);
  const flowK = E(lt, 1.35, 2.45);

  cityView(t);
  header('真实案例 · 1990 纽约曼哈顿');

  // 左半屏：《纽约时报》1990.12.25 复古报道档案卡
  group(520, 455, 1, -0.025, () => {
    round(12, 16, 700, 520, 12, '#0009');
    round(0, 0, 700, 520, 10, '#e8dfca', '#b89448', 3.5);
    box(-315, -222, 630, 3, '#2c241b');
    txt('The New York Times', 0, -182, 42, '#1c1712', 800, 'VK Latin');
    txt('DECEMBER 25, 1990  ·  SCIENCE TIMES', 0, -138, 17, '#5c5040', 600, 'VK Mono');
    box(-315, -112, 630, 2, '#6b5c46');

    txt('“What if They Closed 42d Street', 0, -48, 30, '#1e1812', 700, 'VK Latin');
    txt('and Nobody Noticed?”', 0, -6, 30, '#1e1812', 700, 'VK Latin');
    box(-180, 36, 360, 1.5, '#a89678');
    type('记者：Gina Kolata', 0, 78, 24, '#4e4233', 600);

    round(0, 164, 560, 88, 10, '#1e1510', gold, 2);
    type('封掉最堵的第 42 街，周边竟然不堵反顺！', 0, 164, 24, gold, 700);
  });

  // 右半屏：曼哈顿网格封路示意图
  group(1375, 455, 1, 0, () => {
    round(0, 0, 740, 535, 16, '#08121ff5', '#3d5870', 2.5);
    type('曼哈顿中城街网示意', 0, -228, 26, gold, 650);

    const avCol = flowK > 0.4 ? mint : red;
    // 4 条纵向大道（封 42 街后从红变绿）
    [-220, -75, 75, 220].forEach((ax, idx) => {
      line([ax, -175, ax, 195], '#030810', 34);
      line([ax, -175, ax, 195], avCol, 24);
      line([ax, -175, ax, 195], flowK > 0.4 ? '#0c3a30' : '#581c20', 18);
      for (let k = 0; k < 3; k++) {
        const py = mix(-145, 165, mod(k / 3 + t * (0.14 + 0.16 * flowK) + idx * 0.13, 1));
        oval(ax, py, 5, 10, '#fff2c2');
      }
    });

    // 中部横穿：42nd Street
    const stCol = closeK > 0.5 ? '#555d69' : red;
    line([-310, 12, 310, 12], '#030810', 50);
    line([-310, 12, 310, 12], stCol, 38);
    round(-198, -28, 224, 34, 8, '#08121ff5', '#4a6884', 1.4);
    type('42nd St（第 42 街）', -198, -28, 18, cream, 650);

    if (closeK > 0.05) {
      fade(closeK, () => {
        round(0, 12, 230, 58, 10, '#b9261b', white, 3);
        txt('CLOSED', 0, 12, 30, white, 850, 'VK Mono');
      });
    }
    type(flowK > 0.4 ? '周边纵街畅通 · 车流疏散更快' : '封路前 · 42 街与大道交叉锁死', 0, 226, 25, flowK > 0.4 ? mint : '#ffb5ad', 700);
  });

  finish('更早的 1990 年，纽约临时封掉最堵的第 42 街，周边竟也更通畅。');
}

/* --------------------- 俯拍车海（破构图疲劳复用） --------------------- */
function closeCar(id, light) {
  const body = ['#c8d6e5', '#6789ae', '#d78351', '#efeee6', '#ffb516'][id];
  round(0, 10, 190, 94, 25, '#0009');
  for (const d of [-1, 1]) {
    path([79, d * 33, 154, d * 56, 145, d * 8, 79, d * 15], horiz(79, 146, '#ffe4a296', '#fff9b200'));
    for (let a of [-1, 1]) round(a * 55, d * 38, 32, 13, 5, '#03060a');
  }
  round(0, 0, 174, 82, 20, vertical(-40, 40, '#25313e', body, body, body, '#28405a'), '#111624', 2);
  round(-7, 0, 119, 74, 17, '#071525', body, 1);
  path([43, -29, 29, -24, 29, 24, 43, 29, 53, 19, 53, -19], vertical(-30, 30, '#537e92', '#132235', '#355168'));
  path([-60, -26, -42, -22, -42, 22, -60, 26, -64, 12, -64, -12], vertical(-30, 30, '#273d54', '#0c192d', '#3c5568'));
  round(-7, 0, 71, 57, 8, vertical(-30, 30, white, body, body, body, '#705d44'));
  if (id === 1 || id === 3) round(4, 0, 35, 47, 5, '#182939');
  for (const d of [-1, 1]) {
    line([58, d * 28, 76, d * 22], body, 3); line([-30, d * 32, 19, d * 32], '#657584', 2);
    round(34, d * 45, 15, 10, 4, body);
    round(80, 25 * d, 7, 17, 3, '#fff8cc'); splash(83, 25 * d, 26, '#ffe7aaad');
    round(-83, 25 * d, 8, 20, 3, '#ff462e'); splash(-86, 25 * d, light ? 49 : 28, light ? '#ff3820bd' : '#ff3a1a76');
  }
}
function orbitFocus(x, y, r, t) {
  circle(x, y, r, null, gold, 3); circle(x, y, r + 8, null, '#fbd58370', 2);
  star(x + r * cos(t), y + r * sin(t), 13, white);
}
function motorway(t, topText, subText, t0 = 12.85, bare = false) {
  const mt = t - t0;
  group(960, 420, 1, -0.085, () => {
    round(0, 20, 2350, 540, 1, '#050c14', '#3d5260', 4);
    for (const d of [-1, 1]) {
      box(-1200, 20 + d * 241, 2400, 7, '#cdad74');
      for (let j = -8; j <= 8; j++) {
        const x = j * 166;
        box(x, 20 + d * 264, 134, 5, '#435360');
        splash(x, 20 + d * 260, 91, '#f5a94b5a');
        oval(x, 20 + d * 261, 8, 4, white);
      }
    }
    for (let j = -8; j <= 8; j++) for (let d of [-1, 1]) box(j * 152, d * 78 + 20, 88, 5, '#cbced1a4');
    for (let lane = 0; lane < 3; lane++) {
      const offset = lane === 1 ? 0 : lane * 109;
      for (let j = -8; j < 8; j++) {
        const xx = 232 * j + offset + sin(mt * 1.7 + lane) * 16 + mt * 28 - 40;
        const yy = (lane - 1) * 159 + 20;
        const special = lane === 1 && j === 0;
        if (Math.abs(xx) < 1180) group(xx, yy, 1, 0, () => closeCar(special ? 4 : mod(j + lane, 4), sin(t * 3 + lane + 0.3 * j) > 0.2));
        if (special && !bare) { orbitFocus(xx, yy, 105, t); mark(xx, yy - 93, '你', gold, 77, 56, 40); }
      }
    }
  });
  if (!bare) {
    box(0, 0, W, 165, vertical(0, 165, '#01060afa', '#01060a22'));
    header('真实世界 · 反常识');
    if (topText) type(topText, 1445, 78, 42, red, 780);
    finish(subText);
  }
}

/* --------------------- 17.10s LIFT 1 片名卡（零集数） --------------------- */
function titleScene(t) {
  const q = t - 17.10;
  fade(0.45, () => group(960, 445, 1.02 + 0.14 * E(q, 0, 4.25), 0, () => group(-642, -455, 1, 0, () => network(state(23.5), true))));
  box(0, 0, W, H, '#050b16bb');
  txt('夜航船 · 数学反常识', 960, 210, 32, gold, 700);
  rule(960, 256, 620, '#d8b46ba0');
  ringText('布雷斯悖论', 960, 415, 152 + 8 * E(q, 0, 4.25));
  rule(960, 535, 840);
  const starX = 540 + 840 * E(q, 0.05, 4.0);
  splash(starX, 535, 78, '#f2cc8170'); star(starX, 535, 12, white);
  txt("BRAESS'S PARADOX  ·  1968", 960, 610, 24, '#e2cf9f', 600, 'VK Mono');
  finish('');
}

/* --------------------- 第二幕：4000 车经典模型（21.35–59.61s） --------------------- */
function state(t) {
  const close = E(t, 51.18, 52.00);
  const bridge = E(t, 29.85, 30.65) * (1 - close);
  const rush = E(t, 38.35, 42.61) * (1 - E(t, 51.18, 54.60));
  const detour = t >= 46.86 && t < 51.11;
  function acc(tt, a, b) { const u = clamp((tt - a) / (b - a)); return (b - a) * (Math.pow(u, 3) - 0.5 * Math.pow(u, 4)) + Math.max(tt - b, 0); }
  const offset = acc(t, 38.35, 42.61) - acc(t, 51.18, 54.60);
  return { t, rush, bridge, close, detour, offset, load: 2000 + Math.round(20 * rush) * 100, minutes: 20 + Math.round(20 * rush) };
}

function avenue(i, S) {
  const { t, bridge, rush, detour, offset } = S, road = roads[i];
  const express = i === 4, fixed = i === 1 || i === 2;
  if (express && bridge < 0.01) return;
  let lit = 1;
  if (t >= 25.60 && t < 27.72 && !fixed) lit = 0.45;
  if (t >= 27.72 && t < 29.85 && fixed) lit = 0.56;
  if (t >= 29.85 && t < 38.35 && fixed) lit = 0.43;
  if (detour && (i === 2 || express || i === 3)) lit = 0.48;
  let col = fixed ? gold : ice;
  if (!fixed && rush > 0.58) col = red;
  if (express) col = mint;
  if (detour && (i === 0 || i === 1)) col = gold;
  const coords = express ? road.coords.slice(0, 2 + 2 * Math.floor(60 * bridge)) : road.coords;
  const width = express ? 48 : fixed ? 61 : 53;
  line(coords, '#030913', width + 15);
  fade(lit, () => {
    glowLine(coords, col, width + 5, 14);
    line(coords, '#112436', width);
    if (express && coords.length >= 4) {
      const yEnd = coords[coords.length - 1];
      line([642 - 22, 390, 642 - 22, yEnd], '#5ff0cecc', 2.4);
      line([642 + 22, 390, 642 + 22, yEnd], '#5ff0cecc', 2.4);
    }
    line(coords, express ? '#114036' : fixed ? '#403930' : rush > 0.58 ? '#651e23' : '#164668', width - 9);
    c.save(); c.setLineDash([14, 13]); line(coords, '#ffeccc8c', 1.7); c.restore();
    for (let n = 0; n < (express ? 1 : 2); n++) {
      const speed = express ? t * 1.15 : fixed ? t * 0.155 : (t - 0.67 * offset) * 0.282;
      const count = express ? 3 : fixed ? 14 : 10;
      const total = fixed ? 1 - rush : express ? rush : 1;
      for (let j = 0; j < count; j++) {
        const u = mod((j + n * 0.33) / count + speed + n * 0.17, 1);
        if (express && u > bridge) continue;
        let opacity = clamp((total - (j * 7 % count) / count) * count);
        if (!opacity) continue;
        const [x, y, r] = road.locate(u);
        group(x, y, 1, r, () => {
          const off = express ? 0 : (n ? 1 : -1) * (fixed ? 14 : 12);
          const sc = express ? 0.78 : 0.86;
          c.save(); c.globalAlpha *= opacity; c.translate(0, off); c.scale(sc, sc);
          stamp(vehicles[(i + n + j) % 4]); c.restore();
        });
      }
      if (!fixed && !express && rush > 0.05) {
        for (let j = 0; j < 10; j++) {
          const u = mod((j + 0.5 + n * 0.33) / 10 + speed + n * 0.17, 1);
          const [x, y, r] = road.locate(u);
          fade(rush, () => group(x, y, 0.73, r, () => stamp(vehicles[(i + n + j + 1) % 4], 0, (n ? 1 : -1) * 16)));
        }
      }
    }
  });
}

function terminal(x, y, home) {
  circle(x, y, 50, '#081629', gold, 4); circle(x, y, 42, '#182536', '#f5dca461', 1.5);
  group(x, y, 1, 0, () => {
    if (home) {
      path([-27, 0, 0, -24, 27, 0, 20, 0, 20, 23, 6, 23, 6, 6, -6, 6, -6, 23, -20, 23, -20, 0], cream);
      line([-28, -2, 0, -27, 28, -2], gold, 5);
    } else {
      box(-21, -26, 25, 50, cream); box(6, -12, 15, 36, gold);
      for (let i = 0; i < 3; i++) for (let k = 0; k < 5; k++) box(-17 + i * 7, -21 + k * 8, 4, 4, dark);
    }
  });
  type(home ? '小区' : '公司', home ? x - 53 : x + 4, home ? y - 92 : y + 88, 40, white);
}
function arrowAt(i, u, col = white) {
  let [x, y, a] = roads[i].locate(u);
  group(x, y, 1, a, () => path([-16, -15, 18, 0, -16, 15, -7, 0], col, '#081121', 2));
}
function hero(t, pathIds, startTime, endTime) {
  if (t < startTime || t > endTime) return;
  const q = (t - startTime) / (endTime - startTime), lens = pathIds.length;
  const d = clamp(q) * lens, j = Math.min(Math.floor(d), lens - 1);
  const [x, y, a] = roads[pathIds[j]].locate(d - j), k = E(q, 0, 0.06) * (1 - E(q, 0.94, 1));
  fade(k, () => {
    splash(x, y, 82, '#ffd532da');
    circle(x, y, 36, '#050d1cc4', '#ffdd55', 4);
    group(x, y, 1.66, a, () => stamp(vehicles[4]));
    const road = pathIds[j], tagX = road === 4 ? x - 78 : x;
    const yy = road === 4 ? y : road === 3 ? y - 72 : road === 1 ? y + 60 : y + 72;
    mark(tagX, yy, '你', gold, 70, 52, 34);
  });
}
function barrier(t) {
  const k = E(t, 51.11, 51.60);
  group(642, 455, 0.62 + 0.18 * k, -0.18 * (1 - k), () => {
    round(0, 0, 123, 34, 6, white, dark, 3);
    for (let n = -2; n <= 2; n++) path([n * 22 - 3, -14, n * 22 + 10, -14, n * 22 + 3, 14, n * 22 - 10, 14], red);
    circle(0, -34, 28, '#e14330', white, 3.5);
    box(-18, -39, 36, 10, white);
  });
}

function network(S, cover = false) {
  const { t, bridge, rush, minutes } = S;
  for (const i of [1, 2, 0, 3, 4]) avenue(i, S);
  for (const y of [390, 520]) { circle(642, y, 22, '#102337', gold, 3); circle(642, y, 9, gold); }
  for (let i = 0; i < 4; i++) arrowAt(i, (i === 1 || i === 2) ? 0.50 : (i === 3 ? 0.65 : 0.35));
  terminal(...start, true); terminal(...end, false);
  if (bridge > 0.98) {
    arrowAt(4, 0.50, mint);
    if (t < 51.11) {
      line([666, 455, 686, 405], '#5ff0ceaa', 2.2);
      mark(795, 398, '直通跨桥 · 0分', mint, 228, 54, 27);
    }
  }
  if (t >= 51.11) barrier(t);
  if (cover) return;
  if (t >= 21.35) {
    const early = t < 25.60, fixed = t >= 25.60 && t < 27.72, variable = t >= 27.72 && t < 29.85;
    const col = rush > 0.58 ? red : ice;
    if (!early) {
      for (const [x, y] of [[895, 295], [390, 615]]) {
        fade(variable ? 0.55 : 1, () => mark(x, y, fixed ? '绕城远路 45 分钟' : '45 分钟', gold, fixed ? 305 : 178, 58, 32));
      }
    }
    if (!fixed) {
      const textValue = early ? '2000 辆' : minutes + ' 分钟';
      for (const [x, y] of [[398, 342], [888, 568]]) mark(x, y, textValue, col, 196, 58, 34);
    }
  }
  hero(t, [0, 4, 3], 29.95, 34.05);
  hero(t, [0, 1], 46.90, 51.05);
}

function modelShot(t) {
  const S = state(t), { rush, load } = S;
  cityView(t);
  network(S);
  header('1968 经典数学模型');
  if (t < 25.60) {
    readout('两条上班路', '4000', '辆车', '每条路各 2000 辆', '教材模型示意', ice, '修路前');
    finish('1968 年德国数学家布雷斯，用一张极简通勤模型算出了真相。');
  } else if (t < 29.85) {
    if (t < 27.72) readout('绕远的路段', '45', '分钟', '不随车流量变化', '', gold, '修路前');
    else readout('原来每人都要', '65', '分钟', '20 + 45 = 65', '窄路每多100辆慢1分', ice, '修路前');
    finish('两条老路各有一段 45 分钟远路，和一段车越多越慢的窄路。');
  } else if (t < 34.10) {
    readout('按旧车流估算', '40', '分钟', '20 + 20 = 40', '跨桥极短 · 耗时近似 0 分', mint, '捷径通车');
    finish('现在，市中心新修了一条单向捷径，把两段 20 分钟的窄路连起来了。');
  } else if (t < 42.61) {
    readout('每段窄路', '' + load, '辆车', '原来只有 2000 辆', '', rush > 0.36 ? red : ice, '大家都走捷径');
    finish('选捷径对吧？可另外 3999 个聪明人，也跟你做了同样选择。');
  } else if (t < 44.75) {
    readout('实际通勤', '80', '分钟', '40 + 40 = 80', '比修路前慢了 15 分钟', red, '全部走捷径');
    finish('两段窄路全挤满，各变 40 分钟——所有人反而慢了 15 分钟！');
  } else if (t < 51.11) {
    readout('你单独改道', '85', '分钟', '40 + 45 = 85', '纳什均衡 · 集体锁死', gold, '其他人仍走捷径');
    finish('想退回老路？你一个人改道要 85 分钟——谁也不敢先退出！');
  } else if (t < 55.36) {
    readout('重新分流', String(load), '辆 / 段', '窄路上的车变少了', '', ice, '封闭捷径');
    finish('唯一的解法反常识到离谱：干脆把这条捷径直接封死。');
  } else {
    readout('通勤时间', '65', '分钟', '20 + 45 = 65', '每人省下 15 分钟', mint, '恢复平衡');
    finish('少了一条路，所有人反而重新回到了 65 分钟。');
  }
}

function compareScene(t) {
  const q = t - 34.10;
  cityView(t);
  fade(0.38, () => network(state(t), true));
  box(0, 0, W, 820, '#010816b2');
  txt('导航给你两个选择', 960, 152, 74, cream, 850);
  rule(960, 234, 820);
  for (let i = 0; i < 2; i++) {
    const x = 578 + i * 764, col = i ? mint : gold;
    group(x, 504, 1 + (i ? 0.035 * sin(PI * E(q, 0.35, 1.4)) : 0), 0, () => {
      round(0, 0, 620, 390, 30, i ? '#092423f7' : '#101a28fc', col, 3);
      type(i ? '新捷径' : '原路线', 0, -108, 52, col, 770);
      num(i ? '40' : '65', -54, 24, 134, white); type('分钟', 112, 48, 40, white);
      type(i ? '预计立省 25 分钟' : '原来用时', 0, 138, 34, col, 640);
    });
  }
  finish('导航提示立省 25 分钟——换作是你，你走老路还是走捷径？');
}

/* --------------------- 第三幕：跨领域与“内卷”升维（59.61–78.80s） --------------------- */
function domainsScene(t) {
  const lt = t - 59.61;
  cityView(t);
  box(0, 0, W, H, '#050a14cc');
  txt('这不只是交通堵车', 960, 148, 58, cream, 820);
  rule(960, 212, 680);

  const cards = [
    { x: 380, tag: '01 · POWER GRID', title: '城市电网', sub: '加一条输电线', res: '反而触发局部过载跳闸', col: ice },
    { x: 960, tag: '02 · INTERNET',   title: '互联网路由', sub: '加一个高速节点', res: '数据包涌入反而更拥塞', col: gold },
    { x: 1540, tag: '03 · SOCIETY',   title: '现实内卷', sub: '人人抢一条捷径', res: '全员更累却停不下来', col: red },
  ];
  cards.forEach((cd, i) => {
    const k = E(lt, 0.15 + i * 0.45, 0.75 + i * 0.45);
    fade(k, () => {
      group(cd.x, 492 + mix(32, 0, k), 1, 0, () => {
        round(0, 0, 490, 420, 20, '#0d1726ee', cd.col, 2.5);
        txt(cd.tag, 0, -142, 18, cd.col, 600, 'VK Mono');
        txt(cd.title, 0, -64, 52, white, 820);
        box(-160, -8, 320, 1.5, '#ffffff35');
        type(cd.sub, 0, 52, 28, '#dce4ee', 600);
        round(0, 134, 380, 70, 10, '#18141c', cd.col, 2);
        type(cd.res, 0, 134, 24, cd.col, 720);
      });
    });
  });
  finish('这不只是堵车——它藏着电网、互联网，甚至“内卷”的数学真相。');
}

function involutionScene(t) {
  const lt = t - 63.86;
  const flip = E(lt, 1.70, 2.30); // 65.56s 后从绿色捷径齐变朱红死胡同

  cityView(t);
  box(0, 0, W, H, '#050a14d4');
  txt('生活里无处不在的“新捷径”', 960, 144, 56, cream, 820);
  rule(960, 208, 720);

  const items = [
    { x: 380, title: '抢票加速包', desc: '先买的人抢先一步', bad: '人人加钱 · 依然排原位' },
    { x: 960, title: '疯狂加班',   desc: '先卷的人拿走绩效', bad: '全员加班 · 产出并未翻倍' },
    { x: 1540, title: '盲目报班',  desc: '先报的人多考几分', bad: '分数线水涨船高 · 全员更累' },
  ];
  items.forEach((it, idx) => {
    const col = flip > 0.5 ? red : mint;
    group(it.x, 488, 1, 0, () => {
      round(0, 0, 490, 420, 20, flip > 0.5 ? '#201015ee' : '#0b2220ee', col, 2.8);
      txt(it.title, 0, -110, 48, white, 820);
      // 模拟蜂拥光点进入“捷径”
      for (let d = 0; d < 9; d++) {
        const px = mix(-180, 180, d / 8);
        const py = -12 + sin(lt * 5 + d + idx) * 14;
        circle(px, py, 6 + 5 * flip, col);
      }
      round(0, 108, 410, 96, 12, flip > 0.5 ? '#3c1215' : '#0e332d', col, 2);
      type(flip > 0.5 ? '全员跟进 · 集体变慢' : '诱人捷径 · 快人一步', 0, 88, 26, col, 780);
      type(flip > 0.5 ? it.bad : it.desc, 0, 128, 21, cream, 600);
    });
  });
  finish('抢票加速包、疯狂加班、盲目报班——全都是那条诱人的“新捷径”。');
}

function summaryScene(t) {
  const lt = t - 68.12;
  cityView(t);
  fade(0.42, () => motorway(t, '', '', 68.12, true));
  box(0, 0, W, H, '#040812c4');

  group(960, 420, 1, 0, () => {
    round(0, 0, 1240, 410, 26, '#0b1422f0', gold, 3);
    txt('个体最理性', 340 - 620, -40, 74, mint, 850);
    txt('→', 0, -40, 76, gold, 800, 'VK Sans');
    txt('集体变最慢', 900 - 620, -40, 74, red, 850);
    rule(0, 62, 920);
    type('每个人都理性避开了“85 分钟”的吃亏', 0, 120, 32, cream, 650);
    type('结果全员被锁死在“80 分钟”的死胡同里', 0, 166, 30, gold, 700);
  });
  fade(E(lt, 0.1, 0.6), () => {});
  finish('每个人都选了对自己最有利的捷径，结果把全员锁死在更慢的死胡同。');
}

function ctaScene(t) {
  const lt = t - 72.37;
  cityView(t);
  fade(0.42, () => group(960, 440, 1.0, 0, () => group(-642, -455, 1, 0, () => network(state(44.0), true))));
  box(0, 0, W, H, '#050a14bd');

  group(960, 425, 1 + 0.02 * sin(lt * 3.5), 0, () => {
    round(0, 0, 1180, 380, 26, '#0d1626f5', gold, 3.5);
    type('谁先松手，谁就先变成 85 分钟', 0, -96, 40, red, 780);
    rule(0, -34, 720);
    txt('你身边还有哪种“布雷斯悖论”？', 0, 44, 56, cream, 850);
    round(0, 134, 420, 64, 32, gold);
    type('评论区点名聊聊', 0, 134, 30, '#140f08', 820);
  });
  finish('而且谁先松手谁吃亏——你身边还有哪种“布雷斯悖论”？评论区点名！');
}

function creditsScene(t) {
  const lt = t - 76.62;
  cityView(t);
  box(0, 0, W, H, '#050912ea');
  ringText('布雷斯悖论', 960, 240, 112);
  rule(960, 330, 740);
  type('夜航船 · 数学反常识', 960, 390, 34, gold, 700);

  txt('Dietrich Braess (1968), Unternehmensforschung 12, 258–268', 960, 505, 22, '#cfd8e3', 500, 'VK Mono');
  txt('New York Times (1990.12.25), "What if They Closed 42d Street..."', 960, 558, 22, '#cfd8e3', 500, 'VK Mono');
  txt('Easley & Kleinberg, Networks, Crowds, and Markets, Chapter 8', 960, 611, 22, '#cfd8e3', 500, 'VK Mono');
  type('模型数值为经典教学示意 · 真实案例来自公开报道', 960, 705, 24, '#8fa0b5', 500);

  if (lt > 1.15) fade(E(lt, 1.15, 2.15), () => box(0, 0, W, H, '#000'));
}

/* --------------------- 主控时间轴（2364 帧 = 78.80s） --------------------- */
VK.film({
  dur: 2364 / 30,
  theme: 'flat',
  bloom: 0.075,
  grain: 0.03,
  meta: { title: '数学反常识 · 布雷斯悖论（v2 升级版）' },
  draw(fr, t) {
    c = fr.x;
    if (!city) init();

    if (t < 8.59) seoulScene(t);
    else if (t < 12.85) ny42Scene(t);
    else if (t < 17.10) motorway(t, '少一条路更快 · 多一条路更堵？', '少一条路反而更快，多修一条近路却更堵——这到底是怎么回事？', 12.85);
    else if (t < 21.35) titleScene(t);
    else if (t >= 34.10 && t < 38.35) compareScene(t);
    else if (t >= 44.75 && t < 46.86) motorway(t, '实际 80 分钟 · 慢了 15 分钟', '两段窄路全挤满，各变 40 分钟——所有人反而慢了 15 分钟！', 44.75);
    else if (t < 59.61) modelShot(t);
    else if (t < 63.86) domainsScene(t);
    else if (t < 68.12) involutionScene(t);
    else if (t < 72.37) summaryScene(t);
    else if (t < 76.62) ctaScene(t);
    else creditsScene(t);

    // 关键重拍闪白过门（重点强化 17.10s LIFT 1 进片名卡）
    for (const at of [2.15, 4.34, 8.59, 12.85, 21.35, 34.10, 44.75, 51.11, 59.61, 63.86, 68.12, 72.37]) {
      const v = E(t, at - 0.06, at) * (1 - E(t, at, at + 0.22));
      if (v > 0) fade(v * 0.12, () => box(0, 0, W, H, '#f7ddab'));
    }
    const liftFlash = E(t, 16.95, 17.10) * (1 - E(t, 17.10, 17.55));
    if (liftFlash > 0) fade(liftFlash * 0.58, () => box(0, 0, W, H, '#fff2cf'));
  },
});

/* --------------------- 抖音三版封面（无集数、无进度条） --------------------- */
window.paintCover = (canvas, w, h) => {
  canvas.width = w; canvas.height = h; c = canvas.getContext('2d');
  if (!city) init();
  const tall = h > w;
  group(w / 2, h / 2, Math.max(w / W, h / H), 0, () => stamp(city));
  box(0, 0, w, h, '#04091378');
  group(w / 2, h / 2, tall ? 0.96 : 1, 0, () => {
    group(0, tall ? 115 : 64, tall ? 0.84 : 0.92, 0, () => group(-642, -455, 1, 0, () => network(state(52.0), true)));
    const topY = tall ? -565 : -452;
    txt('夜航船 · 数学反常识', 0, topY, 40, gold, 750);
    rule(-356, topY, 200); rule(356, topY, 200);

    if (tall) {
      ringText('拆掉近路', 0, -420, 144);
      txt('反而更快？', 16, -260, 140, white, 870);
    } else {
      ringText('拆掉近路，反而更快？', 0, -322, 114);
    }
    txt('布雷斯悖论 · 越卷越慢的数学真相', 0, tall ? 528 : 434, tall ? 44 : 46, gold, 800);
    rule(tall ? -395 : -410, tall ? 528 : 434, 100);
    rule(tall ? 395 : 410, tall ? 528 : 434, 100);
  });
};
})();
