const puppeteer = require('puppeteer-core');
const { spawn } = require('child_process');
const path = require('path');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const FFMPEG = 'C:\\Users\\Lenovo\\AppData\\Local\\Microsoft\\WinGet\\Packages\\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\\ffmpeg-9.0.2-full_build\\bin\\ffmpeg.exe';
const HTML = 'file:///E:/opencliuse/memory_v2_cinematic.html?render=1';
const OUT = 'E:\\opencliuse\\memory_reconsolidation.mp4';
const FPS = 30;
const W = 1920;
const H = 1080;

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-gpu-vsync',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      `--window-size=${W},${H}`,
      '--allow-file-access-from-files'
    ],
    defaultViewport: { width: W, height: H, deviceScaleFactor: 1 }
  });

  const page = await browser.newPage();
  page.on('console', m => { const t = m.text(); if (t.includes('Error') || t.includes('error')) console.log('[page]', t); });
  page.on('pageerror', e => console.log('[pageerror]', e.message));

  await page.goto(HTML, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction('window.__ready === true', { timeout: 60000 });

  const duration = await page.evaluate('window.__duration');
  const totalFrames = Math.round(duration * FPS);
  console.log('duration', duration, 'frames', totalFrames);

  const ff = spawn(FFMPEG, [
    '-y',
    '-f', 'image2pipe',
    '-vcodec', 'mjpeg',
    '-framerate', String(FPS),
    '-i', '-',
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-crf', '18',
    '-pix_fmt', 'yuv420p',
    '-r', String(FPS),
    '-movflags', '+faststart',
    OUT
  ], { stdio: ['pipe', 'ignore', 'pipe'] });

  let ffErr = '';
  ff.stderr.on('data', d => { ffErr += d.toString(); if (ffErr.length > 4000) ffErr = ffErr.slice(-4000); });

  const writeAsync = (buf) => new Promise((resolve, reject) => {
    if (!ff.stdin.write(buf)) ff.stdin.once('drain', resolve);
    else resolve();
  });

  const t0 = Date.now();
  for (let f = 0; f < totalFrames; f++) {
    const t = f / FPS;
    await page.evaluate(`window.__seek(${t})`);
    const buf = await page.screenshot({
      type: 'jpeg',
      quality: 95,
      clip: { x: 0, y: 0, width: W, height: H },
      captureBeyondViewport: false
    });
    await writeAsync(buf);
    if (f % 150 === 0) {
      const el = ((Date.now() - t0) / 1000).toFixed(1);
      console.log(`frame ${f}/${totalFrames}  t=${t.toFixed(1)}s  elapsed=${el}s`);
    }
  }

  ff.stdin.end();
  await new Promise(res => ff.on('close', res));
  await browser.close();

  console.log('done ->', OUT);
  if (ffErr) console.log('ffmpeg stderr tail:\n' + ffErr.split('\n').slice(-8).join('\n'));
})().catch(e => { console.error('FAILED', e); process.exit(1); });
