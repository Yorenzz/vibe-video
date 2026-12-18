# 夜航船 · 抖音视觉知识短片工坊

> **专攻抖音流量的无旁白、代码逐帧渲染视觉知识短片工作室**（主线 `16:9` / `1920×1080` / `30fps`，兼备工作区 `9:16` 竖屏与多风格 Skill 生态），核心引擎基于全局安装的 [`HeyChengC/vibe-knowledge-film`](https://github.com/HeyChengC/vibe-knowledge-film)。

> **视频成片不入库说明**：自本次仓库整理起，所有渲染产出的 `.mp4` / `.mov` / `.mkv` 视频文件及单集大型音频缓存 `.wav` 均由 [`.gitignore`](.gitignore) 自动忽略、**不再上传 GitHub**（本地磁盘保留完整成片，线上最终版以抖音已发布成片为准）。GitHub 仅同步源码、分镜脚本文档、多规格抖音封面（`3:4` / `4:3` / `16:9`）、预览缩略图总表（`review/sheet.jpg`）及工作区技能库。

---

## 快速接力（换电脑必看）

在新电脑 `git clone` 本仓库后，直接打开 **[HANDOFF_PROMPT.md](HANDOFF_PROMPT.md)**，把第一节提示词整段复制发给 AI 即可无缝续做两个系列的新集。

---

## 仓库目录结构

```text
vibe-video/
├── .gitignore                        # 忽略 .mp4 / .mov / .mkv 与单集音频缓存（本地保留成品）
├── README.md                         # 仓库总览、双系列进度与技能目录
├── HANDOFF_PROMPT.md                 # 跨电脑接力提示词 + 全套抖音创作/技术/运营作战手册
├── .agents/skills/                   # 工作区本地安装的 7 个视频/动效技能库
│   ├── vibe-knowledge-director/      # Remotion 路线，47 套风格 + 横竖屏双出规范
│   ├── vibe-zhishi/                  # 抖音精准卡点 + Suno 歌曲模式 + We Never 拍网
│   ├── vibe-knowledge/               # 含旁白/配音 + 爆款钩子 + 内置 We Never BGM 音频
│   ├── ai-teardown/                  # cine 引擎（Three.js / 粒子 / 着色器 / 中文字体依赖）
│   ├── vibe-explainer-video/         # Canvas 互动猜谜高留存模板
│   ├── vibe-knowledge-awards-production/ # 1–5 代提示词演进与单文件 HTML 实战教程
│   └── remotion-code-motion-explainer/   # 60+ 连续空间镜头与状态流转组件库
├── channel-brand/                    # 「夜航船」频道头像与《七大认知陷阱》合集封面
│   ├── avatar.html / make_avatar.py
│   ├── collection_cover.html / make_collection_cover.py
│   └── renders/                      # A/B/C 三款头像 + 1:1 / 4:3 / 16:9 合集封面
├── ep01-survivorship-bias/           # 系列一 第 1 集《幸存者偏差》（源码 + 150s 分镜 + 三版封面）
├── ep02-sunk-cost-v2/                # 系列一 第 2 集《沉没成本陷阱·巴林银行版》（源码 + 114s 分镜 + 三版封面）
├── ep02-sunk-cost/                   # 系列一 第 2 集早期初稿存档（Dollar Auction 版）
├── ep03-anchoring-effect/            # 系列一 第 3 集《锚定效应》（源码 + 95.8s 分镜 + 三版封面 + 纯净《We Never》卡拍）
└── series02-math-paradox/            # 系列二《数学反常识》（无限连载、不设集数）
    ├── style-board/                  # 风格定调对比板（A 暗夜观测仪 vs B 普鲁士蓝图）
    └── ep01-gabriels-horn/           # 《加百列号角》（源码 + 78.8s 分镜 + 三版封面 + review 预览）
        └── style-explore/            # 3 套画风探索与高精度 3D 物理材质校准原型
```

---

## 系列一：《七大认知陷阱》

> 7 集完结向，暖胡桃羊皮纸典藏档案风（`#1C130E` / `#EAE1CE` / 鎏金），保留 `X / 7` 系列进度条；自第 3 集起升级为 95s 左右紧凑高密度节奏 + 纯净《We Never》卡点（零合成音效）。

| 集数 | 主题 | 状态 | 时长 | 核心案例 | 分镜与封面 |
|---|---|---|---|---|---|
| 01 | 幸存者偏差 | 已完成（本地/抖音成片） | 150s | 沃德二战弹孔轰炸机 + 高楼猫坠落统计 + 时代封面陷阱 | [storyboard](ep01-survivorship-bias/storyboard.md) · [3:4封面](ep01-survivorship-bias/renders/cover_3x4.png) |
| 02 | 沉没成本陷阱 | 已完成（本地/抖音成片） | 114s | 1995 巴林银行 1 英镑易主（88888 账户）+ 2018 *Science* 小鼠实验 + 抽卡/补仓 | [storyboard](ep02-sunk-cost-v2/storyboard.md) · [3:4封面](ep02-sunk-cost-v2/renders/cover_3x4.png) |
| 03 | 锚定效应 | 已完成（本地/抖音成片） | 95.8s | 1978 纽约第五大道黑珍珠案 + 2006 德国 52 名法律专家掷灌铅骰子（5.28 vs 7.81 月）+ 1974 *Science* 转盘 + 2010 乔布斯 `$999→$499` + 1998 超市限购 12 罐 | [storyboard](ep03-anchoring-effect/storyboard.md) · [3:4封面](ep03-anchoring-effect/renders/cover_3x4.png) · [4:3封面](ep03-anchoring-effect/renders/cover_4x3.png) · [预览总表](ep03-anchoring-effect/review/sheet.jpg) |
| 04 | 巴纳姆效应 | 待制作 | — | 规划中 | — |
| 05 | 证实偏差 | 待制作 | — | 规划中 | — |
| 06 | 达克效应 | 待制作 | — | 规划中 | — |
| 07 | 损失厌恶 | 待制作 | — | 规划中 | — |

---

## 系列二：《数学反常识》

> **无限连载、不设固定集数与进度条**；采用画风 01「黑金观测仪」高精物理质感，75–80s 高密度钢炮节奏，纯净《We Never》卡点、零合成音效。

| 主题 | 状态 | 时长 | 核心案例 | 分镜、封面与预览表 |
|---|---|---|---|---|
| 加百列号角 | 已完成（本地/抖音成片） | 78.8s | 1641 托里拆利旋转体 `y = 1/x` 体积 `π` 有限但表面积 `∞` 无限的“油漆桶悖论” | [storyboard](series02-math-paradox/ep01-gabriels-horn/storyboard.md) · [3:4封面](series02-math-paradox/ep01-gabriels-horn/renders/cover_3x4.png) · [4:3封面](series02-math-paradox/ep01-gabriels-horn/renders/cover_4x3.png) · [预览总表](series02-math-paradox/ep01-gabriels-horn/review/sheet.jpg) |
| 体检“假阳性”陷阱 | 待制作 | — | 无限连载选题池（贝叶斯基准率悖论） | — |
| 布雷斯悖论 | 待制作 | — | 无限连载选题池（修一条新路反而全城更堵） | — |
| 帕隆多悖论 | 待制作 | — | 无限连载选题池（两个必输游戏轮流玩反而必赢） | — |
| 巴拿赫-塔斯基分球悖论 | 待制作 | — | 无限连载选题池（一个球切开重组出两个同样大小的球） | — |

---

## 已安装工作区 Skills（`.agents/skills/`）

> 原版逐帧 Canvas 渲染引擎 [`HeyChengC/vibe-knowledge-film`](https://github.com/HeyChengC/vibe-knowledge-film) 仍全局安装于本机 `~/.gemini/config/skills/vibe-knowledge-film`，负责逐帧渲染、字库与确定性校验；仓库内置的 7 个工作区 Skill 如下：

| Skill | 路径 | 核心能力 |
|---|---|---|
| `vibe-knowledge-director` | [`.agents/skills/vibe-knowledge-director/`](.agents/skills/vibe-knowledge-director/SKILL.md) | 47 套视觉风格、Remotion 路线与 `16:9` + `9:16` 竖屏安全区/双出规范 |
| `vibe-zhishi` | [`.agents/skills/vibe-zhishi/`](.agents/skills/vibe-zhishi/SKILL.md) | 抖音精准卡点节拍网（含《We Never》拍表）、17s 试片与 Suno 歌曲模式 |
| `vibe-knowledge` | [`.agents/skills/vibe-knowledge/`](.agents/skills/vibe-knowledge/SKILL.md) | 爆款钩子母版、事实核查规范，内置 `vibe-bgm.m4a`（*We Never (Remix)*） |
| `ai-teardown` | [`.agents/skills/ai-teardown/`](.agents/skills/ai-teardown/SKILL.md) | `cine` 引擎（Three.js、粒子、着色器）及中文字体与基础拟音素材依赖 |
| `vibe-explainer-video` | [`.agents/skills/vibe-explainer-video/`](.agents/skills/vibe-explainer-video/SKILL.md) | Canvas 引擎互动式“先猜后揭晓”强留存开场模板 |
| `vibe-knowledge-awards-production` | [`.agents/skills/vibe-knowledge-awards-production/`](.agents/skills/vibe-knowledge-awards-production/SKILL.md) | 1–5 代提示词演进复盘教程与单文件 HTML 逐帧渲染脚本 |
| `remotion-code-motion-explainer` | [`.agents/skills/remotion-code-motion-explainer/`](.agents/skills/remotion-code-motion-explainer/SKILL.md) | 60+ 连续空间镜头、状态流转与复杂数理动效工程化组件库 |
