# -*- coding: utf-8 -*-
"""为《沉没成本陷阱》136 秒全片生成 128 BPM E 小调定制电影配乐（48kHz 立体声）。
完整保留 0–28.0s 已验收通过的高能开头编曲，并按全片情绪精准续写至 136.5s：
  00.0–28.0s   第 0 章：0.35s 砸钩 → 倒带 → 动作规则 → 乒乓飙价 → 22.7s 闭环砸槌 → 沉水红绳
  28.0–34.0s   片名卡：28.35s 闪白 Sub-Drop + 宽广金字弦乐 + 稀疏高音钢琴
  34.0–39.5s   规则卡：简约干净脉冲，收窄张力
  39.5–55.5s   第 1 章前半（1985 滑雪票）：好奇拨弦四拍律动 → 48.5s 54% 揭晓低音重击
  55.5–70.0s   第 1 章后半（剧场季票）：16 分递增脉冲 + 63s 高潮推升
  70.0–89.5s   第 2 章前半（影院烂片 + 生活三连）：压抑 E 小调脉冲 + 沉重铁球底鼓
  89.5–103.0s  昨天|明天沉水天平：厚重战鼓四拍推进 + 宽幅张力和声
  103.0–118.5s 第 3 章（三步反制）：转明亮 E Dorian / G 大调希望感，清亮钢琴推进
  118.5–128.5s 回场剪断红绳：121.2s 清脆剪断停顿后大弦乐高潮阔亮释放
  128.5–136.5s 片尾文献卡：悠长温暖余韵渐弱
"""
import wave
from pathlib import Path
import numpy as np
from scipy.signal import butter, fftconvolve, lfilter

SR = 48000
DUR = 136.5
BPM = 128.0
BEAT = 60.0 / BPM
STEP16 = BEAT / 4.0
STEP8 = BEAT / 2.0


def midi_hz(m):
    return 440.0 * (2.0 ** ((m - 69) / 12.0))


def lowpass(x, fc, order=2):
    b, a = butter(order, min(0.49, fc / (SR / 2.0)), "low")
    return lfilter(b, a, x, axis=0)


def highpass(x, fc, order=2):
    b, a = butter(order, max(1e-4, fc / (SR / 2.0)), "high")
    return lfilter(b, a, x, axis=0)


def pan(x, p):
    ang = (np.clip(p, -1.0, 1.0) + 1.0) * np.pi / 4.0
    return np.stack([x * np.cos(ang), x * np.sin(ang)], axis=1)


def add_at(buf, sig, t0):
    i = int(round(t0 * SR))
    if i >= len(buf) or i + len(sig) <= 0:
        return
    src0 = max(0, -i)
    dst0 = max(0, i)
    n = min(len(sig) - src0, len(buf) - dst0)
    if n > 0:
        buf[dst0:dst0 + n] += sig[src0:src0 + n]


def saw_wave(freq, n, detune=0.0):
    t = np.arange(n) / SR
    return 2.0 * ((freq * (1.0 + detune) * t) % 1.0) - 1.0


def piano_note(midi, dur=1.2, vel=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = midi_hz(midi)
    y = np.zeros(n)
    for m, amp, tau in [(1.0, 1.0, 0.95), (2.002, 0.44, 0.65), (3.005, 0.22, 0.42), (4.01, 0.12, 0.25)]:
        y += amp * np.sin(2.0 * np.pi * f * m * t) * np.exp(-t / (tau * (0.6 + 0.4 * vel)))
    return y * np.minimum(1.0, t / 0.003) * vel * 0.28


def bass_pulse(midi, dur=0.18, cutoff=560.0, vel=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = midi_hz(midi)
    raw = lowpass((saw_wave(f, n, -0.004) + saw_wave(f, n, +0.004)) * 0.36, cutoff, order=3)
    raw += np.sin(2.0 * np.pi * f * 0.5 * t) * 0.64
    env = np.minimum(1.0, t / 0.003) * np.exp(-t / (dur * 0.42))
    return raw * env * vel * 0.38


def pad_chord(midis, dur=3.2, cutoff=1200.0, vel=0.5):
    n = int(dur * SR)
    t = np.arange(n) / SR
    y = np.zeros(n)
    for m in midis:
        f = midi_hz(m)
        y += saw_wave(f, n, -0.003) + saw_wave(f, n, +0.003)
    y = lowpass(y / (2.0 * max(1, len(midis))), cutoff, order=2)
    env = np.minimum(1.0, t / 0.22) * np.minimum(1.0, (dur - t) / 0.45)
    return y * np.maximum(0.0, env) * vel * 0.23


def kick(vel=1.0):
    n = int(0.30 * SR)
    t = np.arange(n) / SR
    f = 48.0 + 90.0 * np.exp(-t / 0.020)
    ph = 2.0 * np.pi * np.cumsum(f) / SR
    y = np.sin(ph) * np.exp(-t / 0.088) * np.minimum(1.0, t / 0.002)
    return y * vel * 0.56


def rim_tick(vel=0.5, bright=1.0):
    n = int(0.055 * SR)
    t = np.arange(n) / SR
    rng_ = np.random.default_rng(72)
    y = (np.sin(2.0 * np.pi * (1020 * bright) * t) * 0.5 + highpass(rng_.normal(0, 0.38, n), 1900)) * np.exp(-t / 0.011)
    return y * vel * 0.32


def sub_drop(vel=1.0):
    n = int(1.4 * SR)
    t = np.arange(n) / SR
    f = 38.0 + 70.0 * np.exp(-t / 0.085)
    ph = 2.0 * np.pi * np.cumsum(f) / SR
    y = np.sin(ph) * np.exp(-t / 0.46) * np.minimum(1.0, t / 0.004)
    return y * vel * 0.62


def main():
    out = Path(__file__).resolve().parent / "audio" / "bgm_full.wav"
    out.parent.mkdir(exist_ok=True)
    dry = np.zeros((int(DUR * SR), 2), dtype=np.float64)
    wet = np.zeros_like(dry)

    roots = [40, 40, 43, 47, 48, 47, 43, 45]

    # === 0.0–28.0s：已验收高能开头 ===
    add_at(dry, pan(sub_drop(1.0), 0.0), 0.35)
    add_at(dry, pan(kick(0.95), 0.0), 0.35)
    add_at(dry, pan(rim_tick(0.75, 1.3), 0.0), 0.35)
    add_at(wet, pan(pad_chord([40, 47, 55, 59], 3.0, cutoff=1250, vel=0.62), 0.0), 0.36)
    add_at(wet, pan(piano_note(76, 1.4, 0.78), 0.15), 0.38)

    t = 0.50; step = 0
    while t < 9.75:
        r = roots[(step // 4) % len(roots)]
        add_at(dry, pan(bass_pulse(r, 0.16, 560 + step * 3, 0.72 if step % 2 == 0 else 0.44), -0.04), t)
        if step % 4 == 0: add_at(dry, pan(kick(0.72), 0.0), t)
        if step % 2 == 1: add_at(dry, pan(rim_tick(0.36, 1.15), -0.2 if (step // 2) % 2 == 0 else 0.2), t)
        t += STEP16; step += 1
    add_at(dry, pan(sub_drop(0.72), 0.0), 4.25)
    add_at(wet, pan(piano_note(64, 1.1, 0.7), -0.25), 6.25)
    add_at(wet, pan(piano_note(63, 1.1, 0.72), 0.25), 7.55)

    add_at(wet, pan(pad_chord([40, 47, 52, 59], 5.0, cutoff=1300, vel=0.62), 0.0), 9.8)
    t = 9.8; step = 0
    while t < 14.75:
        r = roots[(step // 4) % len(roots)]
        add_at(dry, pan(bass_pulse(r, 0.15, 680 + step * 6, 0.78 if step % 2 == 0 else 0.48), 0.0), t)
        if step % 4 == 0: add_at(dry, pan(kick(0.84), 0.0), t)
        if step % 2 == 1: add_at(dry, pan(rim_tick(0.42, 1.25), -0.22 if (step // 2) % 2 == 0 else 0.22), t)
        t += STEP16; step += 1
    for mt, mm, p in [(9.9, 64, -0.35), (10.65, 67, 0.35), (11.45, 71, -0.35), (12.25, 72, 0.35), (13.15, 74, 0.35)]:
        add_at(wet, pan(piano_note(mm, 1.0, 0.85), p), mt)

    add_at(wet, pan(pad_chord([40, 48, 54, 59], 4.8, cutoff=920, vel=0.52), 0.0), 14.8)
    t = 14.8; idx = 0
    while t < 19.5:
        add_at(dry, pan(kick(0.76), 0.0), t)
        add_at(dry, pan(bass_pulse(40 if idx % 2 == 0 else 43, 0.20, 500, 0.65), 0.0), t)
        t += STEP8 * 1.5; idx += 1
    add_at(wet, pan(piano_note(71, 1.6, 0.72), -0.22), 14.95)
    add_at(wet, pan(piano_note(72, 1.8, 0.78), 0.22), 16.65)

    t = 19.6; step = 0
    while t < 22.52:
        prog = (t - 19.6) / 2.95
        add_at(dry, pan(bass_pulse(40 + int(prog * 8), 0.13, 680 + prog * 1100, 0.78 + 0.22 * prog), 0.0), t)
        add_at(dry, pan(rim_tick(0.45 + 0.32 * prog, 1.25 + 0.45 * prog), 0.25 * np.sin(step)), t)
        if step % 2 == 0: add_at(dry, pan(kick(0.78 + 0.22 * prog), 0.0), t)
        t += STEP16 * (1.0 - 0.22 * prog); step += 1

    add_at(dry, pan(sub_drop(1.0), 0.0), 22.70)
    add_at(dry, pan(kick(0.98), 0.0), 22.70)
    add_at(dry, pan(rim_tick(0.72, 1.35), 0.0), 22.70)
    add_at(wet, pan(pad_chord([40, 47, 52, 55, 64], 5.2, cutoff=1350, vel=0.72), 0.0), 22.72)
    add_at(wet, pan(piano_note(76, 2.2, 0.80), 0.15), 22.75)
    add_at(wet, pan(piano_note(71, 2.4, 0.62), -0.15), 24.45)

    # === 28.0–39.5s：片名卡闪白 + 规则卡 ===
    add_at(dry, pan(sub_drop(0.95), 0.0), 28.35)
    add_at(wet, pan(pad_chord([40, 47, 55, 59, 67], 5.8, cutoff=1450, vel=0.74), 0.0), 28.35)
    for pt, pm, pv in [(28.45, 76, 0.72), (29.8, 74, 0.58), (31.5, 71, 0.54)]:
        add_at(wet, pan(piano_note(pm, 2.4, pv), -0.12), pt)
    t = 34.0; step = 0
    while t < 39.4:
        add_at(dry, pan(bass_pulse(40 if step % 4 == 0 else 47, 0.20, 460, 0.56 if step % 2 == 0 else 0.34), 0.0), t)
        add_at(dry, pan(rim_tick(0.28, 0.95), 0.15 * np.sin(step)), t)
        t += STEP8; step += 1

    # === 39.5–70.0s：第 1 章（1985 滑雪票 & 剧场季票） ===
    add_at(wet, pan(pad_chord([40, 47, 52, 59], 8.5, cutoff=1050, vel=0.52), 0.0), 39.5)
    t = 39.5; step = 0
    while t < 48.3:
        r = [40, 43, 47, 45][(step // 4) % 4]
        add_at(dry, pan(bass_pulse(r, 0.18, 520, 0.58 if step % 2 == 0 else 0.36), -0.05), t)
        if step % 4 == 0: add_at(dry, pan(kick(0.62), 0.0), t)
        t += STEP8; step += 1
    add_at(dry, pan(sub_drop(0.85), 0.0), 49.0)
    add_at(wet, pan(pad_chord([40, 48, 55, 60], 6.2, cutoff=1250, vel=0.64), 0.0), 49.0)

    t = 55.5; step = 0
    while t < 69.8:
        prog = (t - 55.5) / 14.5
        r = roots[(step // 4) % len(roots)]
        add_at(dry, pan(bass_pulse(r, 0.16, 560 + 480 * prog, 0.65 if step % 2 == 0 else 0.38), 0.0), t)
        if step % 4 == 0: add_at(dry, pan(kick(0.72), 0.0), t)
        if step % 2 == 1: add_at(dry, pan(rim_tick(0.32 + 0.18 * prog, 1.1), 0.2 * np.sin(step)), t)
        if step % 8 == 0:
            add_at(wet, pan(piano_note([64, 67, 71, 72][(step // 8) % 4], 1.2, 0.64), -0.25 if step % 16 == 0 else 0.25), t)
        t += STEP16 * 2.0; step += 1

    # === 70.0–103.0s：第 2 章（影院铁球 + 三连 + 昨天|明天机制图） ===
    add_at(dry, pan(sub_drop(0.82), 0.0), 70.0)
    add_at(wet, pan(pad_chord([40, 47, 55, 59], 9.0, cutoff=1000, vel=0.58), 0.0), 70.0)
    t = 70.2; step = 0
    while t < 89.3:
        r = [40, 40, 45, 43, 48, 47][(step // 4) % 6]
        add_at(dry, pan(bass_pulse(r, 0.15, 620 + (step % 16) * 20, 0.72 if step % 2 == 0 else 0.44), 0.0), t)
        if step % 4 == 0: add_at(dry, pan(kick(0.78), 0.0), t)
        if step % 2 == 1: add_at(dry, pan(rim_tick(0.38, 1.2), -0.22 if (step // 2) % 2 == 0 else 0.22), t)
        t += STEP16; step += 1

    # 89.5–103.0s 机制天平重锤四拍推进
    add_at(dry, pan(sub_drop(0.92), 0.0), 89.5)
    add_at(wet, pan(pad_chord([40, 47, 52, 59, 64], 13.0, cutoff=1320, vel=0.72), 0.0), 89.5)
    t = 89.5; b = 0
    while t < 102.6:
        add_at(dry, pan(kick(0.86), 0.0), t)
        add_at(dry, pan(bass_pulse([40, 43, 45, 47][b % 4], 0.26, 700, 0.76), 0.0), t)
        if b % 2 == 1:
            add_at(wet, pan(piano_note([67, 71, 72, 74][b % 4], 1.3, 0.7), 0.2), t)
        t += BEAT; b += 1

    # === 103.0–118.5s：第 3 章（转明亮 E Dorian 三步反制） ===
    add_at(wet, pan(pad_chord([43, 50, 55, 59, 66], 15.0, cutoff=1500, vel=0.66), 0.0), 103.0)
    t = 103.0; step = 0
    bright_notes = [71, 74, 76, 78, 79, 78, 76, 74]
    while t < 118.2:
        r = [43, 47, 45, 50][(step // 4) % 4]
        add_at(dry, pan(bass_pulse(r, 0.20, 620, 0.62), 0.0), t)
        if step % 2 == 0: add_at(dry, pan(kick(0.66), 0.0), t)
        add_at(wet, pan(piano_note(bright_notes[step % len(bright_notes)], 1.4, 0.68), 0.24 * np.sin(step)), t)
        t += STEP8; step += 1

    # === 118.5–128.5s：回场剪断红绳高潮（121.2s 清脆剪断后阔亮大弦乐释放） ===
    add_at(wet, pan(pad_chord([40, 47, 55, 59], 2.5, cutoff=1100, vel=0.55), 0.0), 118.5)
    add_at(dry, pan(kick(0.88), 0.0), 121.2)
    add_at(dry, pan(rim_tick(0.85, 1.5), 0.0), 121.2)
    add_at(wet, pan(pad_chord([43, 50, 55, 59, 67, 71], 7.4, cutoff=1650, vel=0.80), 0.0), 121.25)
    for pt, pm, pv in [(121.3, 79, 0.85), (122.4, 76, 0.75), (124.0, 74, 0.68), (126.0, 71, 0.62)]:
        add_at(wet, pan(piano_note(pm, 2.5, pv), 0.1 * np.sin(pt)), pt)

    # === 128.5–136.5s：片尾文献卡余韵 ===
    add_at(wet, pan(pad_chord([40, 47, 52, 59, 64], 7.8, cutoff=950, vel=0.46), 0.0), 128.5)
    add_at(wet, pan(piano_note(71, 3.2, 0.50), -0.15), 129.0)
    add_at(wet, pan(piano_note(64, 4.2, 0.45), 0.15), 131.5)

    ir_len = int(0.85 * SR)
    it = np.arange(ir_len) / SR
    rng_ir = np.random.default_rng(197103)
    ir = np.stack([
        rng_ir.normal(0, 1, ir_len) * np.exp(-it / 0.24),
        rng_ir.normal(0, 1, ir_len) * np.exp(-it / 0.24),
    ], axis=1)
    ir = lowpass(highpass(ir, 220), 4200)
    ir /= np.sqrt(np.sum(ir[:, 0] ** 2)) + 1e-9

    wet_rev = np.stack([
        fftconvolve(wet[:, 0], ir[:, 0])[:len(dry)],
        fftconvolve(wet[:, 1], ir[:, 1])[:len(dry)],
    ], axis=1)

    mix = dry + wet * 0.66 + wet_rev * 0.44
    fade_out = int(1.8 * SR)
    mix[-fade_out:] *= np.linspace(1.0, 0.0, fade_out)[:, None]

    peak = np.max(np.abs(mix))
    if peak > 0.88:
        mix = mix * (0.88 / peak)
    pcm = (np.clip(mix, -1.0, 1.0) * 32767.0).astype(np.int16)

    with wave.open(str(out), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())
    print("done", out, f"dur={DUR:.2f}s")


if __name__ == "__main__":
    main()
