# -*- coding: utf-8 -*-
"""为《幸存者偏差》150 秒全片生成电影感 D 小调配乐（112 BPM，48kHz 立体声）。
完整保留 0–33s 已被认可的编曲，并按全片各章情绪转折续写至 150.5s：
  00.0–33.0s  第 0 章（1943 轰炸机返航 → 弹孔 → 提问抽空 → 沃尔德强入 → 坠海高潮 → 回场对比）
  33.0–39.5s  片名卡：闪白重低音下潜 + 宽广金字弦乐 + 稀疏高音钢琴
  39.5–45.5s  规则卡：简约干净脉冲，收窄张力
  45.5–71.0s  第 1 章（1987 纽约坠猫）：轻巧好奇拨弦 → 62.5s 反转重低音 + 紧张弦乐
  71.0–98.0s  第 2 章前半（百店熄灯 + 手机拉远）：紧凑 8/16 分脉冲与滴答 → 88.5s 拉远压迫推升
  98.0–113.0s 筛子机制总结图：厚重战鼓四拍推进 + 宽幅和声
  113.0–131.0s 第 3 章（三步解法）：转 D Dorian / F 大调明亮希望感，清亮钢琴推进
  131.0–142.0s 回场 1943 图纸：主旋律大弦乐回归高点，宏阔收束
  142.0–150.5s 片尾文献卡：悠长温暖余韵渐弱
"""
import wave
from pathlib import Path
import numpy as np
from scipy.signal import butter, fftconvolve, lfilter

SR = 48000
DUR = 150.5
BPM = 112.0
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


def bandpass(x, f0, f1, order=2):
    return lowpass(highpass(x, f0, order), f1, order)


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


def piano_note(midi, dur=1.5, vel=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = midi_hz(midi)
    y = np.zeros(n)
    for m, amp, tau in [(1.0, 1.0, 1.1), (2.002, 0.42, 0.72), (3.005, 0.22, 0.48), (4.01, 0.10, 0.30)]:
        y += amp * np.sin(2.0 * np.pi * f * m * t) * np.exp(-t / (tau * (0.6 + 0.4 * vel)))
    return y * np.minimum(1.0, t / 0.004) * vel * 0.28


def bass_pulse(midi, dur=0.22, cutoff=420.0, vel=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = midi_hz(midi)
    raw = lowpass((saw_wave(f, n, -0.004) + saw_wave(f, n, +0.004)) * 0.35, cutoff, order=3) + np.sin(2.0 * np.pi * f * 0.5 * t) * 0.65
    return raw * np.minimum(1.0, t / 0.005) * np.exp(-t / (dur * 0.55)) * vel * 0.34


def string_chord(midis, dur, fade_in=0.5, fade_out=0.7, cutoff=2400.0, trem_hz=0.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    out = np.zeros((n, 2))
    for k, m in enumerate(midis):
        f = midi_hz(m)
        s = (saw_wave(f, n, -0.0035) + saw_wave(f, n, +0.0035) + saw_wave(f * 0.5, n, 0.001) * 0.3) / 2.3
        out += pan(lowpass(s, cutoff, order=2), ((k % 3) - 1) * 0.45)
    env = np.minimum(1.0, t / max(0.01, fade_in)) * np.minimum(1.0, (dur - t) / max(0.01, fade_out))
    if trem_hz > 0:
        env *= 0.72 + 0.28 * np.sin(2.0 * np.pi * trem_hz * t)
    return out * env[:, None] * (0.14 / max(1, len(midis) ** 0.5))


def taiko_kick(rng, gain=1.0):
    n = int(0.55 * SR)
    t = np.arange(n) / SR
    f = 128.0 * np.exp(-t * 22.0) + 42.0
    body = np.sin(2.0 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.14)
    punch = lowpass(rng.standard_normal(n), 950.0) * np.exp(-t / 0.025) * 0.45
    return pan(np.tanh((body + punch) * 1.5) * 0.52 * gain, 0.0)


def rim_tick(rng, gain=1.0, p=0.0, bright=3200.0):
    n = int(0.09 * SR)
    t = np.arange(n) / SR
    click = np.sin(2.0 * np.pi * 1150.0 * t) * np.exp(-t / 0.008) * 0.35
    nz = highpass(lowpass(rng.standard_normal(n), bright * 2.1), bright * 0.7) * np.exp(-t / 0.018) * 0.45
    return pan((click + nz) * 0.42 * gain, p)


def snare_hit(rng, gain=1.0):
    n = int(0.28 * SR)
    t = np.arange(n) / SR
    body = np.sin(2.0 * np.pi * 185.0 * np.exp(-t * 12.0) * t) * np.exp(-t / 0.045) * 0.45
    wire = bandpass(rng.standard_normal(n), 1400.0, 6800.0) * np.exp(-t / 0.085) * 0.65
    return pan(np.tanh((body + wire) * 1.3) * 0.45 * gain, 0.08)


def sub_drop(rng, dur=1.6, gain=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = 92.0 * np.exp(-t * 2.2) + 32.0
    body = np.sin(2.0 * np.pi * np.cumsum(f) / SR) * np.minimum(1.0, t / 0.008) * np.exp(-t / 0.65)
    boom = lowpass(rng.standard_normal(n), 280.0) * np.exp(-t / 0.32) * 0.45
    return pan(np.tanh((body + boom) * 1.35) * 0.65 * gain, 0.0)


def riser_swell(rng, dur=1.2, gain=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    k = (t / dur) ** 2.2
    nz = bandpass(rng.standard_normal(n), 350.0, 4800.0)
    sw = np.sin(2.0 * np.pi * np.cumsum(140.0 + 420.0 * k) / SR) * 0.25
    env = k * (1.0 - np.maximum(0.0, (t - (dur - 0.05)) / 0.05))
    return pan((nz * 0.45 + sw) * env * gain, 0.0)


def ping_pong_delay(x, delay_s, fb=0.38, wet=0.36):
    d = int(round(delay_s * SR))
    out = x.copy()
    for tap in range(1, 5):
        shift = d * tap
        if shift >= len(x):
            break
        gain = (fb ** tap) * wet
        if tap % 2 == 1:
            out[shift:, 0] += x[:len(x) - shift, 1] * gain
            out[shift:, 1] += x[:len(x) - shift, 0] * gain * 0.45
        else:
            out[shift:, 1] += x[:len(x) - shift, 0] * gain
            out[shift:, 0] += x[:len(x) - shift, 1] * gain * 0.45
    return out


def hall_reverb(x, rng, t60=2.3, wet=0.26):
    n = int(t60 * SR)
    t = np.arange(n) / SR
    ir = lowpass(rng.standard_normal((n, 2)) * np.exp(-6.9 * t / t60)[:, None], 4800.0)
    ir[:int(0.014 * SR)] *= np.linspace(0.0, 1.0, int(0.014 * SR))[:, None]
    ir /= np.sqrt((ir ** 2).sum(axis=0)).max()
    w = np.stack([fftconvolve(x[:, c], ir[:, c])[:len(x)] for c in (0, 1)], axis=1)
    return x + w * wet


def build_bgm():
    rng = np.random.default_rng(194311)
    n_total = int(DUR * SR)
    bus_pad = np.zeros((n_total, 2))
    bus_bass = np.zeros((n_total, 2))
    bus_piano = np.zeros((n_total, 2))
    bus_perc = np.zeros((n_total, 2))

    # 1) 全片弦乐和声进行
    chords = [
        # 第 0 章（0–33s）
        (0.0,   5.0,   [50, 57, 62, 65],     0.9, 0.8, 1200, 0.0, 0.68),
        (5.0,   8.1,   [50, 57, 62, 65],     0.4, 0.5, 1650, 0.0, 0.78),
        (8.1,   11.2,  [46, 58, 62, 65],     0.4, 0.5, 1900, 0.0, 0.85),
        (11.2,  14.8,  [48, 55, 60, 64],     0.4, 0.5, 2200, 0.0, 0.95),
        (14.8,  16.8,  [69, 76],             0.3, 0.4, 1500, 0.0, 0.35),
        (16.8,  19.6,  [50, 57, 62, 65, 69], 0.15, 0.4, 2800, 0.0, 1.05),
        (19.6,  22.4,  [45, 55, 61, 64, 69], 0.3, 0.4, 3000, 0.0, 1.08),
        (22.4,  26.8,  [50, 57, 62, 65, 69], 0.15, 0.3, 3600, 7.5, 1.25),
        (28.6,  33.0,  [50, 57, 62, 65, 69], 0.6, 0.8, 2400, 0.0, 1.00),
        # 片名卡 & 规则卡（33–45.5s）
        (33.0,  39.5,  [50, 57, 62, 65, 69], 0.25, 0.9, 3000, 0.0, 1.15),
        (39.5,  45.5,  [46, 53, 58, 62],     0.5, 0.6, 1750, 0.0, 0.75),
        # 第 1 章 高楼坠猫（45.5–71.0s）
        (45.5,  53.5,  [50, 57, 62, 65],     0.6, 0.6, 1850, 0.0, 0.78),
        (53.5,  62.5,  [48, 55, 60, 64],     0.5, 0.6, 2100, 0.0, 0.86),
        (62.5,  71.0,  [46, 53, 58, 62, 65], 0.25, 0.6, 2900, 6.0, 1.12),
        # 第 2 章 百店熄灯 + 手机拉远 + 筛子机制（71.0–113.0s）
        (71.0,  78.5,  [50, 57, 62, 65],     0.4, 0.5, 2000, 0.0, 0.85),
        (78.5,  84.0,  [45, 52, 57, 61, 64], 0.4, 0.5, 2400, 0.0, 0.95),
        (84.0,  88.5,  [46, 53, 58, 62],     0.3, 0.5, 2200, 0.0, 0.88),
        (88.5,  98.0,  [50, 57, 62, 65, 69], 0.2, 0.5, 3200, 6.5, 1.15),
        (98.0,  105.5, [48, 55, 60, 64],     0.3, 0.5, 2700, 0.0, 1.02),
        (105.5, 113.0, [45, 55, 61, 64, 69], 0.3, 0.6, 2900, 0.0, 1.05),
        # 第 3 章 三步解法（转为较明亮的 F / Bb / C / Dm，带来掌控感）
        (113.0, 119.0, [53, 60, 65, 69],     0.4, 0.5, 2500, 0.0, 0.92),
        (119.0, 125.0, [46, 53, 58, 62, 65], 0.4, 0.5, 2600, 0.0, 0.96),
        (125.0, 131.0, [48, 55, 60, 64, 67], 0.4, 0.5, 2800, 0.0, 1.02),
        # 回场 1943 & 片尾文献卡（131–150.5s）
        (131.0, 142.0, [50, 57, 62, 65, 69], 0.35, 0.8, 3100, 0.0, 1.18),
        (142.0, 150.4, [50, 57, 62, 69],     0.6, 2.2, 1600, 0.0, 0.72),
    ]
    for t0, t1, notes, fi, fo, cut, trem, gn in chords:
        add_at(bus_pad, string_chord(notes, t1 - t0, fi, fo, cut, trem) * gn, t0)

    # 2) 脉冲贝斯分段根音
    bass_roots = [
        (0.0, 5.0, 38), (5.0, 8.1, 38), (8.1, 11.2, 34), (11.2, 14.8, 36),
        (16.8, 19.6, 38), (19.6, 22.4, 33), (22.4, 26.8, 38), (28.6, 33.0, 38),
        (33.0, 39.5, 38), (39.5, 45.5, 34),
        (45.5, 53.5, 38), (53.5, 62.5, 36), (62.5, 71.0, 34),
        (71.0, 78.5, 38), (78.5, 84.0, 33), (84.0, 88.5, 34), (88.5, 98.0, 38),
        (98.0, 105.5, 36), (105.5, 113.0, 33),
        (113.0, 119.0, 41), (119.0, 125.0, 34), (125.0, 131.0, 36),
        (131.0, 142.0, 38), (142.0, 148.0, 38),
    ]
    t, idx = 0.0, 0
    while t < 148.0:
        root = None
        for a, b, r in bass_roots:
            if a <= t < b:
                root = r
                break
        if root is not None:
            calm = (t < 4.9) or (28.6 <= t < 45.4) or (t >= 142.0)
            if calm:
                if idx % 2 == 0:
                    add_at(bus_bass, pan(bass_pulse(root, 0.42, 360, 0.82), 0.0), t)
            else:
                acc = 1.05 if idx % 4 == 0 else 0.72
                cut = 540.0 if t < 16.8 else (880.0 if (16.8 <= t < 26.8 or 62.5 <= t < 71.0 or 88.5 <= t < 113.0) else 660.0)
                add_at(bus_bass, pan(bass_pulse(root, 0.22, cut, acc), 0.0), t)
        t += STEP8
        idx += 1

    # 3) 钢琴动机（暗调 Dm 动机 vs 三步解法明亮 F/C 动机）
    motif_dm = [62, 69, 65, 64, 62, 69, 67, 65]
    motif_bright = [65, 69, 72, 69, 67, 72, 74, 72]
    t, m_i = 0.0, 0
    while t < 149.0:
        if 26.75 <= t < 28.5:
            t += STEP8
            m_i += 1
            continue
        play, vel = False, 0.78
        use_bright = (113.0 <= t < 131.0)
        midi = (motif_bright if use_bright else motif_dm)[m_i % 8]
        if t < 4.9 or (33.0 <= t < 45.4) or t >= 142.0:
            play = (m_i % 2 == 0)
            vel = 0.62 if t < 142.0 else max(0.22, 0.7 * (1.0 - (t - 142.0) / 8.0))
        elif 14.8 <= t < 16.8:
            play = (m_i % 3 == 0)
            midi = 74 if m_i % 2 == 0 else 76
            vel = 0.75
        elif (16.8 <= t < 26.75) or (62.5 <= t < 71.0) or (88.5 <= t < 113.0) or (131.0 <= t < 142.0):
            play = True
            vel = 0.96 if m_i % 2 == 0 else 0.70
        else:
            play = True
            vel = 0.82 if m_i % 4 == 0 else 0.62
        if play:
            p = ((m_i % 5) - 2) * 0.14
            add_at(bus_piano, pan(piano_note(midi, 1.35, vel), p), t)
        t += STEP8
        m_i += 1
    bus_piano = ping_pong_delay(bus_piano, BEAT * 0.75, fb=0.40, wet=0.36)

    # 4) 电影打击乐
    t, s_i = 0.0, 0
    while t < 147.0:
        bp = s_i % 16
        if t < 4.8 or (33.0 <= t < 45.4) or t >= 142.0:
            if bp in (0, 8):
                add_at(bus_perc, taiko_kick(rng, 0.62 if t < 142.0 else 0.45), t)
        elif (5.0 <= t < 14.8) or (45.5 <= t < 62.5) or (71.0 <= t < 88.5) or (113.0 <= t < 131.0):
            if bp in (0, 6, 8):
                add_at(bus_perc, taiko_kick(rng, 0.88 if bp == 0 else 0.65), t)
            if bp in (4, 12):
                add_at(bus_perc, snare_hit(rng, 0.68), t)
            if bp % 2 == 0:
                add_at(bus_perc, rim_tick(rng, 0.45 if bp % 4 else 0.72, (bp % 4 - 1.5) * 0.18), t)
        elif 14.8 <= t < 16.75:
            if bp % 4 == 0:
                add_at(bus_perc, rim_tick(rng, 0.42, 0.0, 4600.0), t)
        elif (16.8 <= t < 22.4) or (62.5 <= t < 71.0) or (98.0 <= t < 113.0) or (131.0 <= t < 142.0):
            if bp in (0, 3, 6, 8, 12):
                add_at(bus_perc, taiko_kick(rng, 1.02 if bp == 0 else 0.75), t)
            if bp in (4, 12):
                add_at(bus_perc, snare_hit(rng, 0.90), t)
            add_at(bus_perc, rim_tick(rng, 0.52 if bp % 2 == 0 else 0.28, (s_i % 3 - 1) * 0.25), t)
        elif (22.4 <= t < 26.75) or (88.5 <= t < 98.0):
            if bp in (0, 3, 6, 8, 11, 14):
                add_at(bus_perc, taiko_kick(rng, 1.12 if bp == 0 else 0.86), t)
            if bp in (4, 10, 12, 14):
                add_at(bus_perc, snare_hit(rng, 1.00), t)
            add_at(bus_perc, rim_tick(rng, 0.62, (s_i % 3 - 1) * 0.3), t)
        elif 28.6 <= t < 32.8:
            if bp == 0:
                add_at(bus_perc, taiko_kick(rng, 0.8), t)
        t += STEP16
        s_i += 1

    # 关键情绪转折点（Riser 推升 & Sub-drop 重击）
    for rt, rd, rg in [(15.8, 1.0, .78), (21.0, 1.4, .92), (25.7, 1.1, 1.05), (61.3, 1.2, .85), (87.3, 1.2, .88), (129.8, 1.2, .88)]:
        add_at(bus_perc, riser_swell(rng, rd, rg), rt)
    for dt, dd, dg in [(16.8, 1.5, 1.0), (26.8, 1.9, 1.25), (33.35, 1.7, 1.10), (62.5, 1.6, 1.05), (88.5, 1.5, .95), (98.0, 1.5, .95), (113.0, 1.3, .80), (131.0, 1.7, 1.05)]:
        add_at(bus_perc, sub_drop(rng, dd, dg), dt)

    mix = bus_pad * 0.95 + bus_bass * 1.05 + bus_piano * 1.08 + bus_perc * 1.02
    mix = hall_reverb(mix, rng, t60=2.3, wet=0.26)
    mix = np.tanh(mix * 1.15)
    fade_in = np.clip(np.arange(n_total) / (0.25 * SR), 0.0, 1.0)
    fade_out = np.clip((n_total - np.arange(n_total)) / (1.8 * SR), 0.0, 1.0)
    mix *= (fade_in * fade_out)[:, None]

    pk = np.abs(mix).max() or 1.0
    mix = mix / pk * (10.0 ** (-1.0 / 20.0))

    out_path = Path(__file__).resolve().parent / "audio" / "bgm.wav"
    out_path.parent.mkdir(exist_ok=True)
    pcm = (np.clip(mix, -1.0, 1.0) * 32767.0).astype("<i2")
    with wave.open(str(out_path), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    print("bgm:", out_path, f"{len(mix) / SR:.2f}s")


if __name__ == "__main__":
    build_bgm()
