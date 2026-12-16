# -*- coding: utf-8 -*-
"""为《沉没成本陷阱》114.5s 全片创作统一无缝电影室内乐配乐（96 BPM，D 小调 → 关系大调 F 大调）。
三大核心解决彻底消除段落割裂：
  1. 调性 100% 对齐 engine/audio.py 的 D 调体系（D3 = 146.83 Hz），零音高打架；
  2. 全片共用 96 BPM（1 拍 = 0.625s，1 小节 = 2.500s）连续拍网，46 小节弦乐和声底床前后重叠 1.1s 交叉淡化，永不断气；
  3. 同一条 5 音核心主题动机（A4-D5-E5-F5-C5）贯穿全片变奏，靠 2 小节渐入渐出叠加配器与第 4 拍通鼓气浪过门无缝衔接。
"""
import wave
from pathlib import Path
import numpy as np
from scipy.signal import butter, fftconvolve, lfilter

SR = 48000
DUR = 114.5
BPM = 96.0
BEAT = 60.0 / BPM     # 0.625s
BAR = BEAT * 4.0      # 2.500s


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


def felt_piano(midi, dur=1.8, vel=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = midi_hz(midi)
    y = np.zeros(n)
    for m, amp, tau in [(1.0, 1.0, 1.45), (2.001, 0.30, 0.90), (3.003, 0.11, 0.50), (4.006, 0.04, 0.25)]:
        y += amp * np.sin(2.0 * np.pi * f * m * t) * np.exp(-t / (tau * (0.65 + 0.35 * vel)))
    y = lowpass(y, 1650 + 1650 * vel, order=2)
    return y * np.minimum(1.0, t / 0.010) * vel * 0.28


def marimba(midi, dur=0.60, vel=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = midi_hz(midi)
    y = (
        np.sin(2.0 * np.pi * f * t) * np.exp(-t / 0.26)
        + 0.24 * np.sin(2.0 * np.pi * (f * 3.98) * t) * np.exp(-t / 0.045)
        + 0.10 * np.sin(2.0 * np.pi * (f * 2.0) * t) * np.exp(-t / 0.11)
    )
    return lowpass(y, 3200, order=2) * np.minimum(1.0, t / 0.004) * vel * 0.22


def pizzicato(midi, dur=0.45, vel=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = midi_hz(midi)
    body = lowpass(saw_wave(f, n, 0.002) * 0.42 + np.sin(2.0 * np.pi * f * t) * 0.72, 820 + 480 * vel, order=2)
    env = np.minimum(1.0, t / 0.005) * np.exp(-t / 0.14)
    return body * env * vel * 0.24


def cello_bass(midi, dur=2.8, cutoff=320.0, vel=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = midi_hz(midi)
    vib = 1.0 + 0.0028 * np.sin(2.0 * np.pi * 4.2 * t) * np.minimum(1.0, t / 0.40)
    ph = 2.0 * np.pi * np.cumsum(f * vib) / SR
    warm = 0.52 * np.sin(ph) + 0.30 * np.sin(2 * ph) + 0.14 * np.sin(3 * ph) + 0.06 * np.sin(4 * ph)
    raw = lowpass(warm, cutoff, order=2)
    env = np.minimum(1.0, t / 0.32) * np.minimum(1.0, np.maximum(0.0, (dur - t) / 0.50))
    return raw * env * vel * 0.34


def strings_bed(midis, dur=3.6, cutoff=1200.0, vel=0.55, overlap=0.55):
    n = int(dur * SR)
    t = np.arange(n) / SR
    y = np.zeros(n)
    for k, m in enumerate(midis):
        f = midi_hz(m)
        vib = 0.0022 * np.sin(2.0 * np.pi * (4.1 + 0.18 * k) * t)
        y += saw_wave(f * (1.0 + vib), n, -0.0028) + saw_wave(f * (1.0 - vib), n, +0.0028)
    y = lowpass(y / (2.0 * max(1, len(midis))), cutoff, order=2)
    # 平滑正弦交叉淡化包络，确保相邻和弦无缝融合成连绵长线条
    up = np.sin(np.minimum(1.0, t / overlap) * np.pi / 2.0)
    dn = np.sin(np.minimum(1.0, np.maximum(0.0, (dur - t) / overlap)) * np.pi / 2.0)
    return y * up * dn * vel * 0.24


def soft_kick(vel=1.0):
    n = int(0.35 * SR)
    t = np.arange(n) / SR
    f = 40.0 + 68.0 * np.exp(-t / 0.026)
    ph = 2.0 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t / 0.12) * np.minimum(1.0, t / 0.005) * vel * 0.44


def low_tom(freq=76.0, vel=0.65):
    n = int(0.40 * SR)
    t = np.arange(n) / SR
    f = freq * 0.66 + freq * 0.50 * np.exp(-t / 0.032)
    ph = 2.0 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t / 0.15) * np.minimum(1.0, t / 0.005) * vel * 0.36


def brush_tick(vel=0.25, seed=7):
    n = int(0.08 * SR)
    t = np.arange(n) / SR
    rng_ = np.random.default_rng(seed)
    noise = lowpass(highpass(rng_.normal(0, 1, n), 2200), 5600)
    return noise * np.exp(-t / 0.022) * np.minimum(1.0, t / 0.004) * vel * 0.24


def air_swell(dur=1.4, vel=0.45):
    n = int(dur * SR)
    t = np.arange(n) / SR
    rng_ = np.random.default_rng(1995)
    raw = lowpass(highpass(rng_.normal(0, 1, n), 260), 1500)
    env = np.sin(np.pi * (t / dur)) ** 1.8
    return raw * env * vel * 0.38


def sub_drop(vel=1.0):
    n = int(1.6 * SR)
    t = np.arange(n) / SR
    f = 36.7 + 62.0 * np.exp(-t / 0.10)  # D1 36.7Hz 与全曲 D 小调完美共振
    ph = 2.0 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t / 0.56) * np.minimum(1.0, t / 0.006) * vel * 0.54


# 46 小节（0–115.0s）连续不断的 D 小调 → F 大调和声进行（相邻和弦共享共同音，零跳脱）
# 格式：(root_midi, [chord_midis], strings_vel, strings_cutoff)
BARS = [
    # Bar 0–11 (0.0–30.0s)：第 0 章 巴林银行（Dm9 → Bbmaj7 → Gm9 → Asus4 呼吸进行）
    (38, [50, 57, 62, 64, 65], 0.58, 1080),  # 00 (0.0s)  Dm9
    (34, [46, 53, 57, 62, 65], 0.52, 980),   # 01 (2.5s)  Bbmaj7
    (43, [50, 55, 58, 62, 69], 0.46, 920),   # 02 (5.0s)  Gm9（小错单轻巧过门）
    (45, [52, 57, 62, 64, 69], 0.50, 960),   # 03 (7.5s)  Asus4
    (38, [50, 57, 62, 65, 69], 0.55, 1050),  # 04 (10.0s) Dm9（88888 秘密账户）
    (40, [52, 55, 60, 64, 67], 0.60, 1140),  # 05 (12.5s) C/E（滚雪球渐进推升）
    (41, [53, 57, 60, 64, 69], 0.65, 1240),  # 06 (15.0s) Fmaj7
    (43, [55, 58, 62, 65, 69], 0.72, 1380),  # 07 (17.5s) Gm9 → 地震临近
    (38, [50, 57, 62, 65, 69], 0.74, 1300),  # 08 (20.0s) Dm9（神户地震落地）
    (34, [46, 53, 57, 62, 65], 0.66, 1120),  # 09 (22.5s) Bbmaj7（帝国崩塌哀歌）
    (43, [50, 55, 58, 62, 69], 0.54, 920),   # 10 (25.0s) Gm9（沉水错单）
    (45, [52, 57, 62, 64, 69], 0.56, 980),   # 11 (27.5s) Asus4（蓄势至片名卡）

    # Bar 12–14 (30.0–37.5s)：片名卡（Dm9 → Bbmaj7 → C9 无缝转进老鼠迷宫）
    (38, [50, 57, 62, 64, 69], 0.70, 1420),  # 12 (30.0s) Dm9
    (34, [46, 53, 57, 62, 65], 0.62, 1280),  # 13 (32.5s) Bbmaj7
    (36, [48, 55, 58, 62, 64], 0.50, 1080),  # 14 (35.0s) C9sus4（枢纽过桥）

    # Bar 15–25 (37.5–65.0s)：第 1 章《Science》老鼠美食街 & 机制卡（共享暖弦底床，永不断气）
    (38, [50, 57, 62, 65, 69], 0.44, 960),   # 15 (37.5s) Dm9
    (41, [53, 57, 60, 64, 69], 0.44, 980),   # 16 (40.0s) Fmaj7
    (34, [46, 53, 57, 62, 65], 0.44, 960),   # 17 (42.5s) Bbmaj7
    (45, [52, 57, 62, 64, 69], 0.46, 980),   # 18 (45.0s) A7sus4
    (43, [50, 55, 58, 62, 69], 0.48, 1040),  # 19 (47.5s) Gm9
    (36, [48, 55, 58, 62, 64], 0.50, 1100),  # 20 (50.0s) C9
    (41, [53, 57, 60, 64, 69], 0.54, 1180),  # 21 (52.5s) Fmaj7
    (45, [52, 57, 61, 64, 69], 0.56, 1160),  # 22 (55.0s) A7（平滑过桥到机制卡）
    (38, [50, 57, 62, 64, 65], 0.54, 1050),  # 23 (57.5s) Dm9
    (34, [46, 53, 57, 62, 65], 0.54, 1040),  # 24 (60.0s) Bbmaj7
    (45, [52, 57, 61, 64, 69], 0.56, 1100),  # 25 (62.5s) A7（平滑引入现代三连）

    # Bar 26–34 (65.0–87.5s)：第 2 章 现代三连 & 沉水天平（枢轴 C9 丝滑转入 F 大调）
    (38, [50, 57, 62, 65, 69], 0.58, 1160),  # 26 (65.0s) Dm9
    (34, [46, 53, 57, 62, 65], 0.58, 1160),  # 27 (67.5s) Bbmaj7
    (43, [50, 55, 58, 62, 69], 0.60, 1200),  # 28 (70.0s) Gm9
    (45, [52, 57, 61, 64, 69], 0.62, 1220),  # 29 (72.5s) A7
    (38, [50, 57, 62, 65, 69], 0.68, 1300),  # 30 (75.0s) Dm9（沉水天平）
    (36, [48, 55, 57, 60, 64], 0.68, 1300),  # 31 (77.5s) C6
    (34, [46, 53, 57, 62, 65], 0.68, 1320),  # 32 (80.0s) Bbmaj7
    (43, [50, 55, 58, 62, 69], 0.70, 1360),  # 33 (82.5s) Gm9
    (36, [48, 55, 58, 62, 64], 0.70, 1400),  # 34 (85.0s) C9（共同属和弦 → 丝滑升华至 F 大调）

    # Bar 35–45 (87.5–115.0s)：第 3 章 两条铁律 & 回场撕单 & 片尾（温暖明亮 F 大调）
    (41, [53, 57, 60, 64, 67], 0.62, 1460),  # 35 (87.5s) Fmaj9
    (38, [50, 57, 60, 64, 69], 0.60, 1400),  # 36 (90.0s) Dm9
    (34, [46, 53, 57, 60, 65], 0.62, 1420),  # 37 (92.5s) Bbmaj9
    (36, [48, 55, 58, 62, 65], 0.64, 1440),  # 38 (95.0s) C9sus4
    (38, [50, 57, 62, 64, 69], 0.60, 1280),  # 39 (97.5s) Dm9（回场撕单前屏息）
    (41, [53, 57, 60, 64, 69], 0.78, 1680),  # 40 (100.0s) Fmaj9（100.2s 撕单大调绽放）
    (40, [52, 55, 60, 64, 67], 0.74, 1580),  # 41 (102.5s) C/E
    (38, [50, 57, 62, 64, 69], 0.68, 1420),  # 42 (105.0s) Dm9
    (34, [46, 53, 57, 62, 65], 0.56, 1180),  # 43 (107.5s) Bbmaj7（片尾文献卡）
    (41, [53, 57, 60, 64, 69], 0.46, 980),   # 44 (110.0s) Fmaj9
    (41, [53, 57, 60, 64, 69], 0.36, 860),   # 45 (112.5s) Fmaj9 余韵淡出
]


def main():
    out = Path(__file__).resolve().parent / "audio" / "bgm_full.wav"
    out.parent.mkdir(exist_ok=True)
    dry = np.zeros((int(DUR * SR), 2), dtype=np.float64)
    wet = np.zeros_like(dry)

    # =========================================================================
    # 第一层：46 小节连续不断、重叠交叉淡化的室内乐弦乐 + 大提琴和声底床
    # =========================================================================
    for idx, (root, chord, vel, cut) in enumerate(BARS):
        t0 = idx * BAR
        start = max(0.0, t0 - 0.55)
        dur = BAR + (0.55 if idx == 0 else 1.10)
        add_at(wet, pan(strings_bed(chord, dur, cutoff=cut, vel=vel, overlap=0.65), 0.0), start)
        add_at(wet, pan(cello_bass(root, BAR + 0.55, cutoff=min(380, cut * 0.32), vel=vel * 1.05), 0.0), t0)

    # =========================================================================
    # 第二层：统一主题动机（D小调 A4-D5-E5-F5-C5 / 答句 Bb4-A4-G4-F4-E4）的连贯织体演变
    # 所有片段严格走 96 BPM 网格，配器每处用 2 小节渐入渐出，过渡小节第 4 拍加气浪/通鼓衔接
    # =========================================================================

    # 四个精准画面炸点的 D 调低频冲击与气浪过渡（不破坏 96 BPM 乐句）
    add_at(dry, pan(sub_drop(0.95), 0.0), 0.35)
    add_at(dry, pan(soft_kick(0.88), 0.0), 0.35)

    add_at(wet, pan(air_swell(1.35, 0.65), 0.0), 18.45)
    add_at(dry, pan(sub_drop(0.96), 0.0), 19.80)
    add_at(dry, pan(soft_kick(0.90), 0.0), 19.80)

    add_at(wet, pan(air_swell(1.10, 0.45), 0.0), 28.75)
    add_at(dry, pan(sub_drop(0.85), 0.0), 29.85)

    add_at(wet, pan(air_swell(1.20, 0.52), 0.0), 99.00)
    add_at(dry, pan(soft_kick(0.86), 0.0), 100.20)
    add_at(dry, pan(sub_drop(0.76), 0.0), 100.20)

    # --- Act 0 (0–30s, Bar 0–11)：主题陈述 → 拨弦轻巧对答 → 逐层渐进堆叠 → 哀歌退潮 ---
    # Bar 0–1：主题钢琴主陈述
    for b, notes in [
        (0, [(0.55, 69, 0.66), (1.25, 74, 0.72), (1.88, 76, 0.68)]),
        (1, [(0.00, 77, 0.74), (0.95, 72, 0.66), (1.88, 70, 0.60)]),
    ]:
        for off, m, v in notes:
            add_at(wet, pan(felt_piano(m, 1.9, v), 0.14 if off < 1.0 else -0.14), b * BAR + off)

    # Bar 2–3：渐入轻巧拨弦（与底床丝滑交织，丝毫不突兀）
    for b, pts in [
        (2, [(0.0, 58, 0.58), (0.625, 62, 0.62), (1.25, 67, 0.65), (1.875, 69, 0.60)]),
        (3, [(0.0, 69, 0.64), (0.625, 64, 0.60), (1.25, 62, 0.58), (1.875, 69, 0.64)]),
    ]:
        for off, m, v in pts:
            add_at(wet, pan(pizzicato(m, 0.45, v), -0.22 if off % 1.25 == 0 else 0.22), b * BAR + off)
    add_at(wet, pan(felt_piano(69, 2.2, 0.64), 0.15), 3 * BAR + 0.10)

    # Bar 4–7：88888 账户到两年滚雪球（随小节渐进叠加木琴分解 + 柔和底鼓/通鼓推进，第 4 拍轻过门）
    for b in range(4, 8):
        t0 = b * BAR
        prog = (b - 4) / 3.0
        chord_notes = BARS[b][1]
        # 每拍温柔推进的木琴与钢琴织体（随小节增密）
        for beat in range(4):
            bt = t0 + beat * BEAT
            if beat in (0, 2):
                add_at(dry, pan(soft_kick(0.54 + 0.22 * prog), 0.0), bt)
            if beat == 3:
                add_at(dry, pan(low_tom(76 + b * 2, 0.48 + 0.18 * prog), 0.18), bt + BEAT * 0.5)
            # 核心主题变奏音
            m = chord_notes[(beat + b) % len(chord_notes)] + 12
            add_at(wet, pan(marimba(m, 0.52, 0.48 + 0.24 * prog), (beat - 1.5) * 0.16), bt)
            if prog >= 0.33:
                add_at(wet, pan(marimba(chord_notes[(beat + 2) % len(chord_notes)] + 12, 0.42, 0.36 + 0.18 * prog), -0.2), bt + BEAT * 0.5)
        add_at(wet, pan(felt_piano(chord_notes[-1] + 12, 1.8, 0.58 + 0.16 * prog), -0.15), t0)

    # Bar 8–11（地震后哀歌 + 沉水错单 → 过桥至片名卡）：节奏渐退，钢琴缓缓奏出主题答句
    for b, notes in [
        (8,  [(0.10, 77, 0.72), (1.25, 76, 0.66)]),
        (9,  [(0.00, 74, 0.68), (1.25, 72, 0.62)]),
        (10, [(0.00, 70, 0.58), (1.25, 69, 0.56)]),
        (11, [(0.00, 67, 0.54), (1.25, 64, 0.56)]),
    ]:
        for off, m, v in notes:
            add_at(wet, pan(felt_piano(m, 2.3, v), 0.12 if off == 0 else -0.12), b * BAR + off)

    # --- Title (30.0–37.5s, Bar 12–14)：主题完整再现，平滑延展进老鼠实验 ---
    for b, notes in [
        (12, [(0.00, 69, 0.74), (0.625, 74, 0.76), (1.25, 76, 0.74), (1.875, 77, 0.78)]),
        (13, [(0.00, 72, 0.70), (0.9375, 70, 0.64), (1.875, 69, 0.60)]),
        (14, [(0.00, 67, 0.56), (1.25, 69, 0.54)]),
    ]:
        for off, m, v in notes:
            add_at(wet, pan(felt_piano(m, 2.1, v), 0.14 if off < 1.0 else -0.14), b * BAR + off)
    # Bar 14 第 3–4 拍用拨弦与木琴提前“引路”，无缝把片名卡带进老鼠迷宫！
    add_at(wet, pan(pizzicato(60, 0.45, 0.42), -0.22), 14 * BAR + 2 * BEAT)
    add_at(wet, pan(marimba(72, 0.50, 0.40), 0.22), 14 * BAR + 3 * BEAT)

    # --- Act 1 (37.5–65.0s, Bar 15–25)：老鼠美食街（同一主题轻快室内乐变奏 + 柔和过桥） ---
    for b in range(15, 23):
        t0 = b * BAR
        chord_notes = BARS[b][1]
        # Bar 15–20 轻快拨弦+木琴室内乐律动，Bar 21–22 渐弱退潮过桥进机制卡
        fade_out = 1.0 if b < 21 else (0.72 if b == 21 else 0.42)
        for beat in range(4):
            bt = t0 + beat * BEAT
            # 拨弦低音与分解和弦交替呼吸（不是机械每拍同音）
            pm = chord_notes[beat % len(chord_notes)]
            add_at(wet, pan(pizzicato(pm, 0.44, 0.62 * fade_out), -0.22 if beat % 2 == 0 else 0.22), bt)
            if beat in (0, 2):
                add_at(wet, pan(marimba(chord_notes[(beat + 2) % len(chord_notes)] + 12, 0.52, 0.52 * fade_out), 0.20), bt + BEAT * 0.5)
            if beat in (1, 3) and b < 21:
                add_at(dry, pan(brush_tick(0.24, seed=100 + b * 4 + beat), 0.25 if beat == 1 else -0.25), bt)
        if b in (18, 22):
            add_at(dry, pan(low_tom(74, 0.52), 0.0), t0 + 3 * BEAT + BEAT * 0.5)

    # Bar 23–25（机制卡「基因里的 BUG」）：柔和钢琴与大提琴呼吸，顺滑把听感交给现代三连
    for b, notes in [
        (23, [(0.00, 69, 0.58), (0.625, 74, 0.60), (1.25, 76, 0.56)]),
        (24, [(0.00, 77, 0.62), (1.25, 74, 0.56)]),
        (25, [(0.00, 73, 0.56), (1.25, 76, 0.60)]),
    ]:
        for off, m, v in notes:
            add_at(wet, pan(felt_piano(m, 2.0, v), 0.1), b * BAR + off)
    # Bar 25 末尾气浪 + 低音通鼓渐入，预告现代三连启动！
    add_at(wet, pan(air_swell(1.15, 0.42), 0.0), 25 * BAR + 2 * BEAT)
    add_at(dry, pan(low_tom(78, 0.58), -0.15), 25 * BAR + 3 * BEAT)
    add_at(dry, pan(low_tom(84, 0.64), 0.15), 25 * BAR + 3.5 * BEAT)

    # --- Act 2 (65.0–87.5s, Bar 26–34)：现代三连 → 沉水天平 → 枢轴和弦 C9 转入 F 大调 ---
    for b in range(26, 35):
        t0 = b * BAR
        prog = (b - 26) / 8.0
        chord_notes = BARS[b][1]
        for beat in range(4):
            bt = t0 + beat * BEAT
            if beat == 0:
                add_at(dry, pan(soft_kick(0.64 + 0.18 * prog), 0.0), bt)
            elif beat == 2 and b >= 28:
                add_at(dry, pan(soft_kick(0.52 + 0.14 * prog), 0.0), bt)
            if beat in (1, 3):
                add_at(dry, pan(brush_tick(0.28 + 0.08 * prog, seed=200 + b * 4 + beat), -0.2 if beat == 1 else 0.2), bt)
            # 用同一主题动机节奏切分在木琴与钢琴之间传递
            if beat in (0, 1, 2):
                add_at(wet, pan(marimba(chord_notes[(beat + 1) % len(chord_notes)] + 12, 0.48, 0.46 + 0.16 * prog), (beat - 1) * 0.22), bt + BEAT * 0.5)
        add_at(wet, pan(felt_piano(chord_notes[-1] + 12, 1.9, 0.64 + 0.12 * prog), -0.15 if b % 2 == 0 else 0.15), t0)
        if b in (29, 34):
            add_at(wet, pan(air_swell(1.05, 0.48), 0.0), t0 + 2.5 * BEAT)
            add_at(dry, pan(low_tom(82, 0.62), 0.0), t0 + 3.5 * BEAT)

    # --- Act 3 (87.5–114.5s, Bar 35–45)：温暖 F 大调两铁律 → 回场撕单高潮 → 片尾温柔落幕 ---
    # Bar 35–38：钢琴抒情分解和弦（每拍流动的八分柔和音型）+ 主题大调升华
    for b in range(35, 39):
        t0 = b * BAR
        notes = BARS[b][1]
        arp = [notes[0], notes[1], notes[2], notes[3], notes[4], notes[3], notes[2], notes[1]]
        for k, m in enumerate(arp):
            add_at(wet, pan(felt_piano(m + 12, 1.4, 0.50 + 0.04 * (k % 2)), (k - 3.5) * 0.07), t0 + k * (BEAT * 0.5))
    for t_mel, m, v in [(35 * BAR, 77, 0.68), (36 * BAR, 81, 0.70), (37 * BAR, 79, 0.68), (38 * BAR, 77, 0.66)]:
        add_at(wet, pan(felt_piano(m, 2.2, v), 0.15), t_mel)

    # Bar 39：回场撕单前略微收轻蓄势，Bar 40 (100.0–102.5s) 随撕单绽放主题大调高点
    add_at(wet, pan(felt_piano(74, 2.0, 0.58), -0.15), 39 * BAR + 0.10)
    add_at(wet, pan(felt_piano(76, 1.8, 0.60), 0.15), 39 * BAR + 1.25)

    for b in (40, 41, 42):
        t0 = b * BAR
        notes = BARS[b][1]
        arp = [notes[0], notes[1], notes[2], notes[4], notes[3], notes[2]]
        for k, m in enumerate(arp):
            add_at(wet, pan(felt_piano(m + 12, 1.6, 0.54), (k - 2.5) * 0.08), t0 + k * (BEAT * 0.66))
    for t_mel, m, v in [(40 * BAR + 0.25, 81, 0.80), (41 * BAR, 84, 0.74), (42 * BAR, 81, 0.68)]:
        add_at(wet, pan(felt_piano(m, 2.6, v), 0.12), t_mel)

    # Bar 43–45（片尾文献卡）：温和三音落定 F 大调主和弦
    add_at(wet, pan(felt_piano(77, 2.8, 0.58), -0.12), 43 * BAR)
    add_at(wet, pan(felt_piano(76, 2.8, 0.52), 0.12), 43 * BAR + 1.4)
    add_at(wet, pan(felt_piano(77, 4.4, 0.50), 0.0), 44 * BAR + 0.2)

    # =========================================================================
    # 统一音乐厅空间混响 + 温暖磁带轻微胶合饱和
    # =========================================================================
    ir_len = int(1.35 * SR)
    it = np.arange(ir_len) / SR
    rng_ir = np.random.default_rng(199504)
    ir = np.stack([
        rng_ir.normal(0, 1, ir_len) * np.exp(-it / 0.36),
        rng_ir.normal(0, 1, ir_len) * np.exp(-it / 0.36),
    ], axis=1)
    ir[:int(0.015 * SR)] *= np.linspace(0.0, 1.0, int(0.015 * SR))[:, None]
    ir = lowpass(highpass(ir, 180), 3800)
    ir /= np.sqrt(np.sum(ir[:, 0] ** 2)) + 1e-9

    wet_rev = np.stack([
        fftconvolve(wet[:, 0], ir[:, 0])[:len(dry)],
        fftconvolve(wet[:, 1], ir[:, 1])[:len(dry)],
    ], axis=1)

    mix = dry + wet * 0.72 + wet_rev * 0.50
    # 柔和总线胶合饱和，避免尖峰同时让多声部融为一体
    mix = np.tanh(mix * 1.15) / np.tanh(1.15)

    fade_out = int(2.4 * SR)
    mix[-fade_out:] *= np.linspace(1.0, 0.0, fade_out)[:, None]

    peak = np.max(np.abs(mix))
    if peak > 0.86:
        mix = mix * (0.86 / peak)
    pcm = (np.clip(mix, -1.0, 1.0) * 32767.0).astype(np.int16)

    with wave.open(str(out), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())
    print("done", out, f"dur={DUR:.2f}s")


if __name__ == "__main__":
    main()
