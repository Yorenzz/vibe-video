/* shared_visuals.js — 画风 01「黑金观测仪」高精物理组件与公共绘制库 */
(function (G) {
'use strict';
const { W, H, clamp, lerp, seg, smooth, ss, E, fade, hash, rng, rgba, mix } = G.VK;

const COL = {
  bg: '#03050A',
  bgGlow: '#0B182E',
  silver: '#80D9FF',
  silverLt: '#D9F3FF',
  gold: '#F2C35B',
  goldHi: '#FFF3CC',
  goldDeep: '#995809',
  red: '#FF2A58',
  redDeep: '#8A122C',
  text: '#F6F8FB',
  sub: '#8B9EB8',
  mute: '#506178',
  panel: '#060B16',
};

function toWorld(cx, cy, rot, lx, ly) {
  const c = Math.cos(rot), s = Math.sin(rot);
  return [cx + lx * c - ly * s, cy + lx * s + ly * c];
}

function drawObsidianBg(fr, t, opts = {}) {
  const x = fr.x;
  fr.rect(0, 0, W, H, { fill: COL.bg });
  const cx = opts.cx == null ? W * 0.50 : opts.cx;
  const cy = opts.cy == null ? H * 0.44 : opts.cy;
  fr.rect(0, 0, W, H, {
    fill: fr.rgrad(cx, cy, 40, W * 0.65, [
      [0, COL.bgGlow, opts.glowA == null ? 0.85 : opts.glowA],
      [0.55, '#060E1E', 0.42],
      [1, COL.bg, 0],
    ]),
  });

  // 确定性微闪烁星尘
  const starCount = opts.stars == null ? 190 : opts.stars;
  const r = rng(164199);
  for (let i = 0; i < starCount; i++) {
    const px = r() * W, py = r() * H;
    const rad = 0.5 + r() * 1.4;
    const baseA = 0.08 + r() * 0.44;
    const tw = 0.72 + 0.28 * Math.sin(t * (0.7 + r() * 1.4) + i * 1.9);
    fr.circle(px, py, rad, { fill: i % 4 === 0 ? COL.goldHi : '#D9EBFF', a: baseA * tw });
  }

  // 极淡极坐标观测环
  if (opts.rings !== false) {
    fr.circle(960, 445, 290, { color: COL.silver, w: 0.8, a: 0.065 });
    fr.circle(960, 445, 480, { color: COL.silver, w: 0.8, a: 0.045, dash: [5, 9] });
  }
}

function drawChapterTag(fr, no, zh, en, a = 1) {
  if (a <= 0.01) return;
  let x = 96;
  x += fr.text(no, x, 68, { font: 'mono', size: 16, color: COL.sub, align: 'l', a }) + 16;
  x += fr.text(zh, x, 67, { font: 'serifm', size: 22, color: COL.text, align: 'l', track: 3, a }) + 18;
  fr.text(en, x, 68, { font: 'mono', size: 12.5, color: COL.sub, align: 'l', a: a * 0.72, track: 2 });
  fr.line(96, 90, 96 + 400 * clamp(a * 1.2), 90, { w: 1, color: COL.silver, a: 0.24 * a });
}

function drawGoldDroplet(fr, x, y, r, stretch = 1, rot = 0, a = 1) {
  if (a <= 0.01 || r <= 0) return;
  fr.g({ at: [x, y], rot, a }, () => {
    fr.ellipse(0, 0, r * 0.95, r * stretch, {
      fill: fr.rgrad(-r * 0.28, -r * 0.3 * stretch, r * 0.1, r * 1.15 * stretch, [
        [0, '#FFF8DF', 1],
        [0.35, '#F6CE6C', 0.98],
        [0.78, '#BA7212', 0.96],
        [1, '#582F03', 0.95],
      ]),
      color: '#462502',
      w: 0.8,
    });
    fr.circle(-r * 0.26, -r * 0.28 * stretch, Math.max(1.1, r * 0.22), { fill: '#FFFFFF', a: 0.92 });
  });
}

/* 绘制高精 3D 光学玻璃加百列号角 + 可控液面 + 可控倾倒漆桶 + 激光扫描 */
function drawHornSystem(fr, t, o = {}) {
  const ctx = fr.x;
  const axisY = o.axisY == null ? 445 : o.axisY;
  const hornX0 = o.hornX0 == null ? 665 : o.hornX0;
  const xScale = o.xScale == null ? 190 : o.xScale;
  const rScale = o.rScale == null ? 186 : o.rScale;
  const xMax = o.xMax == null ? 6.2 : o.xMax;
  const hornEnd = hornX0 + (xMax - 1) * xScale;
  const steps = 110;

  const fillLevel = o.fillLevel == null ? 1.0 : clamp(o.fillLevel);       // 0..1 内部油漆充盈度
  const pourA = o.pourA == null ? 1.0 : clamp(o.pourA);                   // 0..1 倾倒液柱透明度/进度
  const bucketA = o.bucketA == null ? 1.0 : clamp(o.bucketA);             // 0..1 油漆桶透明度
  const bucketTilt = o.bucketTilt == null ? 1.0 : clamp(o.bucketTilt);    // 0..1 倾斜程度
  const scanK = o.scanK == null ? 0.42 : clamp(o.scanK);                  // 0..1 激光扫描从 x=1 到 x=6.2
  const scanA = o.scanA == null ? 1.0 : clamp(o.scanA);                   // 0..1 激光扫描系统透明度
  const showRuler = o.showRuler !== false;

  const topIn = [], botIn = [], topOut = [], botOut = [];
  for (let i = 0; i <= steps; i++) {
    const xv = 1 + (i / steps) * (xMax - 1);
    const px = hornX0 + (xv - 1) * xScale;
    const rad = rScale / xv;
    const wall = Math.max(2, 6.2 / Math.sqrt(xv));
    topIn.push([px, axisY - rad]);
    botIn.push([px, axisY + rad]);
    topOut.push([px, axisY - rad - wall]);
    botOut.push([px, axisY + rad + wall]);
  }
  const outerAll = [...topOut, ...botOut.slice().reverse()];

  // 1. 远景玻璃腔体
  fr.poly(outerAll, {
    close: true,
    fill: fr.grad(hornX0, axisY - rScale, hornX0, axisY + rScale, [
      [0, '#4F88B8', 0.16],
      [0.25, '#193556', 0.12],
      [0.80, '#0D1E33', 0.18],
      [1, '#3A6B96', 0.14],
    ]),
  });

  // 号角大口深腔底影
  fr.ellipse(hornX0, axisY, 48, rScale, {
    fill: fr.rgrad(hornX0 + 18, axisY, 8, rScale, [
      [0, '#10223A', 0.72],
      [0.75, '#071221', 0.85],
      [1, '#1B3A5C', 0.6],
    ]),
  });

  // LAYER 1（远景）：开口远唇左半弧 + 结构环后半弧 + 激光网格后半弧
  fr.ellipse(hornX0, axisY, 48, rScale, { a0: Math.PI * 0.5, a1: Math.PI * 1.5, color: COL.silver, w: 3.4, a: 0.42 });
  fr.ellipse(hornX0, axisY, 44, rScale - 3, { a0: Math.PI * 0.5, a1: Math.PI * 1.5, color: '#FFFFFF', w: 1.0, a: 0.45 });
  [1.45, 2.1, 3.0, 4.2, 5.5].forEach((xv) => {
    if (xv > xMax) return;
    const cx = hornX0 + (xv - 1) * xScale;
    const ry = rScale / xv;
    const rx = Math.max(4.5, ry * 0.22);
    fr.ellipse(cx, axisY, rx, ry, { a0: Math.PI * 0.5, a1: Math.PI * 1.5, color: COL.silver, w: 1.0, a: 0.16 });
  });

  const scanXv = 1 + scanK * (xMax - 1);
  const scanCx = hornX0 + (scanXv - 1) * xScale;
  const scanRy = rScale / scanXv + 4;
  if (scanA > 0.01) {
    for (let xv = 1.25; xv <= Math.min(scanXv, xMax - 0.15); xv += 0.28) {
      const cx = hornX0 + (xv - 1) * xScale;
      const ry = rScale / xv + 4;
      const rx = Math.max(5, ry * 0.22);
      fr.ellipse(cx, axisY, rx, ry, { a0: Math.PI * 0.5, a1: Math.PI * 1.5, color: COL.red, w: 0.8, a: 0.22 * scanA, dash: [3, 4] });
    }
    fr.ellipse(scanCx, axisY, Math.max(4, scanRy * 0.22), scanRy, { a0: Math.PI * 0.5, a1: Math.PI * 1.5, color: COL.red, w: 1.8, a: 0.45 * scanA });
  }

  // 2. 内部水平液态流金（fillLevel 0..1 控制液面高度：从底 axisY+rScale*0.85 升到 axisY-44）
  const liqY = lerp(axisY + rScale * 0.72, axisY - 44, E.out3(fillLevel));
  if (fillLevel > 0.02) {
    const liqTop = [];
    for (let i = 0; i <= steps; i++) {
      const xv = 1 + (i / steps) * (xMax - 1);
      const px = hornX0 + (xv - 1) * xScale;
      const rad = rScale / xv;
      liqTop.push([px, Math.max(liqY, axisY - rad)]);
    }
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(hornX0, Math.min(liqY, axisY + rScale));
    for (let i = 0; i < liqTop.length; i++) ctx.lineTo(liqTop[i][0], liqTop[i][1]);
    for (let i = botIn.length - 1; i >= 0; i--) ctx.lineTo(botIn[i][0], botIn[i][1]);
    const dyMouth = clamp((axisY - liqY) / rScale, -0.98, 0.98);
    const aStart = Math.PI * 0.5;
    const aEnd = Math.PI + Math.asin(dyMouth);
    for (let k = 1; k <= 36; k++) {
      const a = aStart + (aEnd - aStart) * (k / 36);
      ctx.lineTo(hornX0 + 46 * Math.cos(a), axisY + rScale * Math.sin(a));
    }
    ctx.closePath();
    ctx.clip();

    fr.rect(hornX0 - 60, liqY - 10, hornEnd - hornX0 + 80, axisY + rScale - liqY + 30, {
      fill: fr.grad(hornX0, liqY, hornX0, axisY + rScale, [
        [0, '#FFEFA8', 0.88],
        [0.18, '#F2BC49', 0.90],
        [0.58, '#C87E12', 0.92],
        [0.90, '#784004', 0.95],
        [1, '#4C2601', 0.96],
      ]),
    });
    fr.rect(hornX0 - 60, liqY - 10, hornEnd - hornX0 + 80, axisY + rScale - liqY + 30, {
      fill: fr.grad(hornX0, axisY, hornEnd, axisY, [
        [0, '#FFD978', 0.08],
        [0.45, '#FFE89E', 0.25],
        [0.85, '#FFF3C4', 0.42],
        [1, '#FFE699', 0.35],
      ]),
    });
    ctx.restore();

    // 大口处水平液面透视薄膜
    const ratio = clamp((axisY - liqY) / rScale, -0.95, 0.95);
    const mouthHalfW = 45 * Math.sqrt(Math.max(0, 1 - ratio * ratio));
    const distToTop = Math.max(12, axisY - liqY);
    const surfRightX = Math.min(hornEnd, hornX0 + (rScale / distToTop - 1) * xScale);
    if (surfRightX > hornX0 && liqY < axisY + rScale * 0.9) {
      fr.poly([
        [hornX0 - mouthHalfW, liqY],
        [surfRightX, liqY],
        [hornX0 + mouthHalfW, liqY + 8],
        [hornX0 - mouthHalfW * 0.6, liqY + 11],
      ], {
        close: true,
        fill: fr.grad(hornX0, liqY, surfRightX, liqY, [
          [0, '#FFF8D8', 0.66],
          [0.4, '#F6CA60', 0.40],
          [1, '#FFE89A', 0.14],
        ]),
      });
      fr.line(hornX0 - mouthHalfW, liqY, hornX0 + mouthHalfW, liqY, { w: 2.0, color: '#FFF7D6', a: 0.75 });
    }
  }

  // 3. LAYER 2（中景主角）：漆桶 + 刚体垂挂提手 + 重力流金液柱 + 动态涟漪水花
  const impactX = hornX0 + 10;
  const impactY = Math.min(axisY + rScale * 0.72, liqY + 2);
  const bCx = o.bucketX == null ? 300 : o.bucketX;
  const bCy = o.bucketY == null ? 232 : o.bucketY;
  const bRot = lerp(0.18, 0.72, bucketTilt);

  if (bucketA > 0.01) {
    const lugFront = toWorld(bCx, bCy, bRot, 0, -54);
    const lugBack = toWorld(bCx, bCy, bRot, 18, -66);
    const gripPos = [lugFront[0] - 8, lugFront[1] + 158];

    fr.g({ a: bucketA }, () => {
      // 背面提手
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(lugBack[0], lugBack[1]);
      ctx.quadraticCurveTo(lugBack[0] + 12, lugBack[1] + 90, gripPos[0] + 12, gripPos[1]);
      ctx.strokeStyle = '#334254';
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();

      // 桶身
      fr.g({ at: [bCx, bCy], rot: bRot }, () => {
        fr.rect(-74, -88, 148, 176, {
          r: 8,
          fill: fr.grad(-74, 0, 74, 0, [
            [0, '#0E141D', 1],
            [0.18, '#2C3A4E', 1],
            [0.36, '#8FA5BF', 1],
            [0.48, '#D7E5F5', 1],
            [0.64, '#3D4D63', 1],
            [0.86, '#1E2736', 1],
            [1, '#4C3D28', 1],
          ]),
          color: '#5C738F',
          w: 1.6,
        });
        [-38, 44].forEach((ry) => {
          fr.line(-74, ry, 74, ry, { w: 3.5, color: '#0B1018', a: 0.7 });
          fr.line(-74, ry + 2.5, 74, ry + 2.5, { w: 1.5, color: '#A9BED6', a: 0.55 });
        });
        fr.rect(-73, -24, 146, 52, {
          fill: fr.grad(-73, 0, 73, 0, [
            [0, '#0B0F16', 0.96],
            [0.42, '#282520', 0.96],
            [0.72, '#14171D', 0.96],
            [1, '#090C11', 0.96],
          ]),
          color: COL.gold,
          w: 1.2,
        });
        fr.text('1 BUCKET · V = π', 0, 2, { font: 'mono', size: 15, color: COL.goldHi, align: 'c', track: 0.5 });
        fr.ellipse(0, 88, 74, 21, {
          fill: fr.grad(-74, 0, 74, 0, [[0, '#131A24', 1], [0.45, '#7288A3', 1], [1, '#1A222E', 1]]),
          color: '#8DA3BD',
          w: 1.8,
        });
        fr.rect(-8, -62, 16, 18, { r: 4, fill: '#8CA2BC', color: '#18212E', w: 1.4 });
        fr.circle(0, -54, 4, { fill: '#E3EFFC', color: '#2C3A4E', w: 1 });
        fr.ellipse(0, -88, 76, 23, { fill: '#0A1018', color: '#B4C8DF', w: 3.2 });
        fr.ellipse(0, -88, 71, 19, { color: '#394B63', w: 1.5 });

        // 桶内金漆液面
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(0, -88, 70, 18, 0, 0, Math.PI * 2);
        ctx.clip();
        fr.ellipse(18, -84, 64, 22, {
          fill: fr.rgrad(24, -88, 4, 60, [
            [0, '#FFF6D6', 1],
            [0.45, '#F5C451', 0.98],
            [0.9, '#9F5C0A', 0.96],
            [1, '#5A2F02', 0.96],
          ]),
        });
        ctx.restore();

        if (pourA > 0.1) {
          fr.ellipse(54, -85, 20, 7, { fill: '#F8CB5C', a: pourA });
          fr.ellipse(56, -87, 14, 4, { fill: '#FFF4C8', a: 0.9 * pourA });
        }
      });

      // 前景重力垂挂刚性提手
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(lugFront[0], lugFront[1]);
      ctx.quadraticCurveTo(lugFront[0] - 10, lugFront[1] + 88, gripPos[0] - 14, gripPos[1]);
      ctx.strokeStyle = '#536780';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.strokeStyle = '#C7DAEE';
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.restore();
      fr.rect(gripPos[0] - 20, gripPos[1] - 7, 44, 14, { r: 7, fill: '#10161F', color: '#6E85A1', w: 1.5 });
      fr.circle(lugFront[0], lugFront[1], 3.5, { fill: '#EFF6FF' });
    });
  }

  // 重力抛物线流金液柱 + 涟漪 + 飞溅（完全盖在号角远唇左半弧之上）
  if (pourA > 0.02) {
    const rimTop = toWorld(bCx, bCy, bRot, 44, -88);
    const rimBot = toWorld(bCx, bCy, bRot, 72, -82);
    fr.g({ a: pourA }, () => {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(rimTop[0], rimTop[1]);
      ctx.bezierCurveTo(rimTop[0] + 108, rimTop[1] + 22, impactX - 42, impactY - 140, impactX + 9, impactY + 4);
      ctx.lineTo(impactX - 11, impactY + 6);
      ctx.bezierCurveTo(impactX - 66, impactY - 122, rimBot[0] + 82, rimBot[1] + 34, rimBot[0] - 8, rimBot[1] + 10);
      ctx.closePath();
      ctx.clip();

      fr.rect(340, 170, 390, 440, {
        fill: fr.grad(395, 215, impactX, impactY, [
          [0, '#F8CE65', 0.98],
          [0.45, '#E9A72B', 0.98],
          [0.85, '#CF8113', 0.98],
          [1, '#FFF1BA', 0.98],
        ]),
      });

      ctx.beginPath();
      ctx.moveTo(rimBot[0] - 8, rimBot[1] + 10);
      ctx.bezierCurveTo(rimBot[0] + 82, rimBot[1] + 34, impactX - 66, impactY - 122, impactX - 11, impactY + 6);
      ctx.strokeStyle = '#6E3803';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(rimTop[0] + 4, rimTop[1] + 6);
      ctx.bezierCurveTo(rimTop[0] + 102, rimTop[1] + 28, impactX - 48, impactY - 134, impactX + 2, impactY - 2);
      ctx.strokeStyle = 'rgba(255, 251, 232, 0.92)';
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();

      // 桶口垂珠（轻微周期伸长）
      const dripPhase = (t * 0.9) % 1;
      drawGoldDroplet(fr, rimBot[0] - 10, rimBot[1] + 20 + dripPhase * 8, 5.2, 1.55, 0.08, pourA);
      drawGoldDroplet(fr, rimBot[0] - 24, rimBot[1] + 13, 3.6, 1.4, 0.12, pourA);

      // 撞击涟漪（随时间周期向外扩散）
      for (let k = 0; k < 3; k++) {
        const ph = (t * 1.4 + k * 0.33) % 1;
        fr.ellipse(impactX, impactY, 10 + ph * 42, 3.2 + ph * 13, {
          color: '#FFF4C8',
          w: 1.8 * (1 - ph * 0.6),
          a: (1 - ph) * 0.85 * pourA,
          glow: 8,
          glowColor: COL.gold,
        });
      }
      fr.glow(impactX, impactY, 80, COL.gold, 0.5 * pourA);

      // 飞溅立体水珠（随 t 做弹道循环）
      const splashes = [
        [-32, -20, 4.0, -0.5], [-44, -40, 2.8, -0.4], [26, -26, 4.2, 0.45],
        [42, -40, 3.0, 0.6], [-18, -32, 2.8, -0.2], [18, -36, 3.2, 0.25],
        [-52, -14, 2.6, -0.7], [34, -14, 2.4, 0.55],
      ];
      splashes.forEach(([dx, dy, sr, rt], idx) => {
        const ph = (t * 1.8 + idx * 0.17) % 1;
        const arcY = -Math.sin(ph * Math.PI) * 14;
        drawGoldDroplet(fr, impactX + dx * (0.75 + ph * 0.35), impactY + dy * (0.75 + ph * 0.25) + arcY, sr, 1.25, rt, (1 - Math.pow(ph - 0.5, 2) * 2.5) * pourA);
      });
    });
  }

  // 4. LAYER 3（近景透明玻璃壁 + 右半弧近唇 + 激光扫描前半弧）
  fr.poly(topIn, { color: 'rgba(180, 228, 255, 0.50)', w: 2.0 });
  fr.poly(botIn, { color: 'rgba(140, 200, 240, 0.35)', w: 1.6 });
  const glassSpec = topIn.map(([px, py], i) => {
    const xv = 1 + (i / steps) * (xMax - 1);
    const rad = rScale / xv;
    return [px, py + Math.max(2.5, rad * 0.12)];
  });
  fr.poly(glassSpec, { color: 'rgba(235, 248, 255, 0.30)', w: 3.8 });

  [1.45, 2.1, 3.0, 4.2, 5.5].forEach((xv) => {
    if (xv > xMax) return;
    const cx = hornX0 + (xv - 1) * xScale;
    const ry = rScale / xv;
    const rx = Math.max(4.5, ry * 0.22);
    fr.ellipse(cx, axisY, rx, ry, { a0: -Math.PI * 0.5, a1: Math.PI * 0.5, color: COL.silver, w: 1.2, a: 0.32 });
  });

  fr.ellipse(hornX0, axisY, 48, rScale, { a0: -Math.PI * 0.5, a1: Math.PI * 0.5, color: COL.silver, w: 4.4, a: 0.78, glow: 10 });
  fr.ellipse(hornX0, axisY, 44, rScale - 3, { a0: -Math.PI * 0.5, a1: Math.PI * 0.5, color: '#FFFFFF', w: 1.5, a: 0.90 });

  // 外表面激光扫描红线
  if (scanA > 0.01) {
    fr.g({ a: scanA }, () => {
      fr.poly(topOut, { color: COL.red, w: 3.4, glow: 14, glowColor: COL.red, k: scanK < 0.98 ? clamp(scanK * 1.05) : 1 });
      fr.poly(botOut, { color: COL.red, w: 3.4, glow: 14, glowColor: COL.red, k: scanK < 0.98 ? clamp(scanK * 1.05) : 1 });

      for (let xv = 1.25; xv <= Math.min(scanXv, xMax - 0.15); xv += 0.28) {
        const cx = hornX0 + (xv - 1) * xScale;
        const ry = rScale / xv + 4;
        const rx = Math.max(5, ry * 0.22);
        fr.ellipse(cx, axisY, rx, ry, { a0: -Math.PI * 0.5, a1: Math.PI * 0.5, color: COL.red, w: 1.0, a: 0.38, dash: [3, 4] });
      }
      fr.ellipse(scanCx, axisY, Math.max(4, scanRy * 0.22), scanRy, { a0: -Math.PI * 0.5, a1: Math.PI * 0.5, color: COL.red, w: 2.8, glow: 14, glowColor: COL.red });
      fr.spark(scanCx, axisY - scanRy, 5.5, COL.red, scanA);
    });
  }

  // 右端无穷虚线箭头
  if (o.infArrow !== false) {
    const ia = o.infArrowA == null ? 1 : o.infArrowA;
    fr.line(hornEnd, axisY - 34, hornEnd + 130, axisY - 10, { w: 2, color: COL.red, dash: [6, 7], a: 0.85 * ia });
    fr.line(hornEnd, axisY + 34, hornEnd + 130, axisY + 10, { w: 2, color: COL.red, dash: [6, 7], a: 0.85 * ia });
    fr.text('x → ∞', hornEnd + 76, axisY - 54, { font: 'latin', size: 28, color: COL.red, align: 'c', glow: 8, a: ia });
  }

  // 底部精密坐标尺（严格停在 y <= 688）
  if (showRuler) {
    const rulerY = axisY + rScale + 34; // ~665
    fr.line(hornX0, rulerY, hornEnd + 80, rulerY, { w: 1, color: COL.sub, a: 0.35 });
    for (let xv = 1; xv <= 6; xv++) {
      const tx = hornX0 + (xv - 1) * xScale;
      fr.line(tx, rulerY - 6, tx, rulerY + 6, { w: 1.4, color: COL.silver, a: 0.65 });
      fr.text('x=' + xv, tx, rulerY + 22, { font: 'mono', size: 12, color: COL.sub, align: 'c', a: 0.78 });
    }
  }

  return { hornX0, axisY, hornEnd, scanCx, scanRy, liqY };
}

/* 引线标签卡（保证所有元素 y <= 810） */
function drawCalloutCard(fr, dotX, dotY, boxX, boxY, boxW, boxH, title, sub, color, k = 1) {
  if (k <= 0.01) return;
  const x = fr.x;
  const tgtX = boxX + boxW * 0.25;
  const tgtY = dotY < boxY ? boxY : boxY + boxH;
  fr.g({ a: k }, () => {
    fr.line(dotX, dotY, lerp(dotX, tgtX, k), lerp(dotY, tgtY, k), { w: 1.6, color, a: 0.9 });
    fr.circle(dotX, dotY, 4.5, { fill: color, glow: 10 });
    fr.rect(boxX, boxY, boxW, boxH, { r: 10, fill: COL.panel, a: 0.92, color, w: 1.6 });
    fr.text(title, boxX + 24, boxY + 30, { font: 'sans', size: 25, color, align: 'l' });
    fr.text(sub, boxX + 24, boxY + 63, { font: 'sansr', size: 16, color: COL.sub, align: 'l' });
  });
}

/* 字幕渲染：严格单行、居中 y=954、支持 {金色} 与 {!激光红} 染色 */
function parseMark(s) {
  const out = [];
  let tone = null, i = 0;
  const cs = Array.from(s);
  while (i < cs.length) {
    const c = cs[i];
    if (c === '{') {
      tone = 'gold';
      if (cs[i + 1] === '!') { tone = 'red'; i++; }
    } else if (c === '}') {
      tone = null;
    } else {
      out.push({ ch: c, tone });
    }
    i++;
  }
  return out;
}

function drawSubs(fr, t, list) {
  for (const s of list) {
    if (t < s.a || t > s.b) continue;
    const k = fade(t, s.a, s.b, 0.28, 0.28);
    if (k <= 0.005) continue;
    const cs = parseMark(s.zh);
    const str = cs.map(c => c.ch).join('');
    const size = s.big ? 48 : 44;
    const baseColor = s.tone === 'gold' ? COL.goldHi : COL.text;
    fr.chars(str, W / 2, s.y || 954, {
      font: 'serif',
      size,
      track: 3,
      color: baseColor,
      a: k,
      shadow: 0.92,
      shadowBlur: 18,
      shadowY: 3,
    }, (i) => {
      const tone = cs[i].tone;
      if (!tone) return null;
      return {
        color: tone === 'red' ? COL.red : COL.goldHi,
        glow: tone === 'red' ? 14 : 10,
        glowColor: tone === 'red' ? COL.red : COL.gold,
      };
    });
  }
}

G.SV = { COL, toWorld, drawObsidianBg, drawChapterTag, drawGoldDroplet, drawHornSystem, drawCalloutCard, drawSubs };
})(window);
