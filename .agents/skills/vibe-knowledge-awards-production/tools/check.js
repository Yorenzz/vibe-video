const { spawnSync } = require('child_process');
const FF = 'C:\\Users\\Lenovo\\AppData\\Local\\Microsoft\\WinGet\\Packages\\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\\ffmpeg-9.0.2-full_build\\bin\\ffmpeg.exe';
const MP4 = 'E:\\opencliuse\\memory_reconsolidation_web.mp4';

function grab(sec, cropW, cropH, cropX, cropY) {
  const vf = `crop=${cropW}:${cropH}:${cropX}:${cropY},format=gray`;
  const r = spawnSync(FF, ['-v', 'error', '-ss', String(sec), '-i', MP4, '-frames:v', '1', '-vf', vf, '-f', 'rawvideo', '-'], { maxBuffer: 200 * 1024 * 1024 });
  const buf = r.stdout;
  if (!buf || buf.length === 0) return null;
  let sum = 0, max = 0, bright = 0;
  for (let i = 0; i < buf.length; i++) { sum += buf[i]; if (buf[i] > max) max = buf[i]; if (buf[i] > 170) bright++; }
  return { mean: +(sum / buf.length).toFixed(1), max, brightRatio: +(bright / buf.length * 100).toFixed(2), pixels: buf.length };
}

console.log('0.5s  左下角区域(18%x40%) :', grab(0.5, 345, 432, 0, 648));
console.log('0.5s  左下极小角(6%x10%)   :', grab(0.5, 115, 108, 0, 972));
console.log('171.6s 标题带(全宽x16%)    :', grab(171.6, 1920, 173, 0, 389));
console.log('141.0s 金句带(全宽x16%)    :', grab(141.0, 1920, 173, 0, 389));
console.log('72.2s  撞击区(中部x30%)    :', grab(72.2, 960, 324, 480, 540));
