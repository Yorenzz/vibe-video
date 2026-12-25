# 夜航船 · 抖音视觉知识短片工坊

> **专攻抖音流量的无旁白、代码逐帧渲染视觉知识短片工作室**（主线 `16:9` / `1920×1080` / `30fps`，兼备工作区 `9:16` 竖屏与多风格 Skill 生态），核心引擎基于 [`HeyChengC/vibe-knowledge-film`](https://github.com/HeyChengC/vibe-knowledge-film)。

> **视频成片不入库说明**：自本次仓库整理起，所有渲染产出的 `.mp4` / `.mov` / `.mkv` 视频文件及单集大型音频缓存 `.wav` 均由 [`.gitignore`](.gitignore) 自动忽略、**不再上传 GitHub**（本地磁盘保留完整成片，线上最终版以抖音已发布成片为准）。GitHub 仅同步源码、分镜脚本文档、多规格抖音封面（`3:4` / `4:3` / `16:9`）、预览缩略图总表（`review/sheet.jpg`）及工作区技能库。

---

## Windows x64 快速开始

先安装 Python（已测试 3.10）、Git、Node.js（含 npm）和 Google Chrome。在仓库根目录打开 PowerShell，首次运行 `python setup_windows.py`。脚本优先使用 uv，找不到时使用 pip。引擎、字体、Python 依赖和视频工具都装在被 Git 忽略的 `.venv` 内。

```powershell
# 检查同一帧在不同播放顺序下是否一致，预期输出 deterministic
.\render.cmd ep03-anchoring-effect --det
# 导出两秒无声样片到单集 renders/preview.mp4
.\render.cmd ep03-anchoring-effect --clip 2 4 preview
# 浏览器预览
.\render.cmd ep03-anchoring-effect --serve
```

`render.cmd` 自动设置本次运行的 PATH 并关闭 Chrome 的 Canvas 硬件加速。只传单集目录会导出无声全片 `renders/raw.mp4`。使用 `--sheet 8` 会覆盖该集的 `review/sheet.jpg`。执行 `.venv\Scripts\python.exe ep03-anchoring-effect\make_cover.py` 会重新生成并覆盖三版封面。

## 换电脑复现带音乐的成片

建议用 Windows x64 和 Python 3.10。首次安装需联网下载指定版本的引擎、字体和工具。以《布雷斯悖论》为例，在 PowerShell 中运行以下命令。

```powershell
git clone https://github.com/Yorenzz/vibe-video.git
Set-Location vibe-video
python setup_windows.py
$project = 'series02-math-paradox/ep03-braess'
.\render.cmd $project --det
.\.venv\Scripts\python.exe -X utf8 "$project/render_final.py"
.\.venv\Scripts\ffprobe.exe -v error -show_entries stream=codec_name,duration,nb_frames "$project/renders/final.mp4"
```

预期为 H.264 视频和 AAC 音频，57.5 秒、1725 帧。其他含 `render_final.py` 的项目只需替换 `$project`，例如 `ep04-barnum-effect-v3`、`ep05-confirmation-bias-v3`、`series02-math-paradox/ep02-banach-tarski-v4`。首次完整渲染无需其他版本的成片。分镜中指向本地视频的链接在渲染后可用。

上述项目的混音脚本读取仓库中的 `.agents/skills/vibe-knowledge/assets/music/vibe-bgm.m4a`。新增备用音乐 `SVID_20261220_213921_1.mp3` 在仓库根目录，保留原名，现有脚本没有替换配乐。不同 Chrome 版本和硬件可能造成细微画面差异。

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
├── ep04-barnum-effect/               # 第 4 集《巴纳姆效应》95.8 秒初版
├── ep04-barnum-effect-v2/            # 第 4 集《巴纳姆效应》63.87 秒第二版
├── ep04-barnum-effect-v3/            # 第 4 集《巴纳姆效应》76.63 秒第三版，误发报告与选牌
├── ep05-confirmation-bias/           # 第 5 集《证实偏差》76.63 秒初版
├── ep05-confirmation-bias-v2/        # 第 5 集《证实偏差》68.13 秒第二版，验数机、疑邻盗斧与耳机评论
├── ep05-confirmation-bias-v3/        # 第 5 集《证实偏差》76.63 秒第三版，哥伦比亚号、马德里指纹案与耳机评论
├── ep06-dunning-kruger/              # 第 6 集《达克效应》76.63 秒，山脚拉远群山奇观、1995 柠檬汁银行案、1999 原论文 Study 2/4 数据与驾照/职场对照
├── ep07-loss-aversion/               # 第 7 集《损失厌恶》（终章）76.63 秒，黄铜天平猛倾、1979 前景理论曲线、1990 康奈尔马克杯、远古篝火与 DNA 锁、VIP 弹窗/炒股 K 线与全系列七枚徽章收官
└── series02-math-paradox/            # 系列二《数学反常识》（无限连载、不设集数）
    ├── style-board/                  # 风格定调对比板（A 暗夜观测仪 vs B 普鲁士蓝图）
    ├── ep01-gabriels-horn/           # 《加百列号角》（源码 + 78.8s 分镜 + 三版封面 + review 预览）
    │   └── style-explore/            # 3 套画风探索与高精度 3D 物理材质校准原型
    ├── ep02-banach-tarski/           # 《巴拿赫–塔斯基悖论》78.8 秒初版，金球与旋转路线树
    ├── ep02-banach-tarski-v2/        # 《巴拿赫–塔斯基悖论》42.6 秒第二版，黄金称重与点的分组
    ├── ep02-banach-tarski-v3/        # 《巴拿赫–塔斯基悖论》55.37 秒第三版，蓝色球体和无限队伍
    ├── ep02-banach-tarski-v4/        # 《巴拿赫–塔斯基悖论》61.73 秒第四版，光点汇成双球收尾
    ├── ep03-braess/                  # 《布雷斯悖论》57.5 秒试片，城市路网和导航选路
    ├── ep03-braess-v2/               # 《布雷斯悖论》78.80 秒 v2 爆款升级版（首尔清溪川 + 纽约 42 街 + 直观外环短跨桥路网模型 + 现实内卷升维）
    └── ep04-false-positive-9x16/     # 《体检“假阳性”陷阱》9:16 竖屏 53.50 秒实验版（万人矩阵 + Gasolina DJ Remix 精准卡点）
```

---

## 系列一：《七大认知陷阱》

> 全系列 7 集已全篇完结，每集独立成篇。统一使用暖胡桃木、羊皮纸与鎏金色，封面和片尾保留 `0X / 07` 进度条（第 7 集全满点亮）。第 3 至 7 集使用《We Never》配乐，无合成音效。

| 集数 | 主题 | 状态 | 时长 | 核心案例 | 分镜与封面 |
|---|---|---|---|---|---|
| 01 | 幸存者偏差 | 已完成（本地/抖音成片） | 150s | 沃德二战弹孔轰炸机 + 高楼猫坠落统计 + 时代封面陷阱 | [storyboard](ep01-survivorship-bias/storyboard.md) · [3:4封面](ep01-survivorship-bias/renders/cover_3x4.png) |
| 02 | 沉没成本陷阱 | 已完成（本地/抖音成片） | 114s | 1995 巴林银行 1 英镑易主（88888 账户）+ 2018 *Science* 小鼠实验 + 抽卡/补仓 | [storyboard](ep02-sunk-cost-v2/storyboard.md) · [3:4封面](ep02-sunk-cost-v2/renders/cover_3x4.png) |
| 03 | 锚定效应 | 已完成（本地/抖音成片） | 95.8s | 1978 纽约第五大道黑珍珠案 + 2006 德国 52 名法律专家掷灌铅骰子（5.28 vs 7.81 月）+ 1974 *Science* 转盘 + 2010 乔布斯 `$999→$499` + 1998 超市限购 12 罐 | [storyboard](ep03-anchoring-effect/storyboard.md) · [3:4封面](ep03-anchoring-effect/renders/cover_3x4.png) · [4:3封面](ep03-anchoring-effect/renders/cover_4x3.png) · [预览总表](ep03-anchoring-effect/review/sheet.jpg) |
| 04 | 巴纳姆效应 | 本地成片 | 76.63s | 发错的星座与 MBTI 报告、三次邀约、福勒课堂实验、选牌自测 | [分镜](ep04-barnum-effect-v3/storyboard.md) · [3:4 封面](ep04-barnum-effect-v3/renders/cover_3x4.png) · [预览总表](ep04-barnum-effect-v3/review/sheet.jpg) · [发布文案](ep04-barnum-effect-v3/publish.md) |
| 05 | 证实偏差 | 本地成片 | 76.63s | 哥伦比亚号、马德里列车爆炸案指纹误认、地铁降噪耳机评价 | [分镜](ep05-confirmation-bias-v3/storyboard.md) · [3:4 封面](ep05-confirmation-bias-v3/renders/cover_3x4.png) · [预览总表](ep05-confirmation-bias-v3/review/sheet.jpg) · [发布文案](ep05-confirmation-bias-v3/publish.md) |
| 06 | 达克效应 | 已完成（本地成片） | 76.63s | 山脚拉远群山奇观 + 1995 柠檬汁抢银行案 + 1999 原论文 Study 2（12% vs 68%）/ Study 4 培训反转 + 驾照/职场对照 + 达尔文 1871 原句 | [分镜](ep06-dunning-kruger/storyboard.md) · [3:4封面](ep06-dunning-kruger/renders/cover_3x4.png) · [4:3封面](ep06-dunning-kruger/renders/cover_4x3.png) · [预览总表](ep06-dunning-kruger/review/sheet.jpg) · [发布文案](ep06-dunning-kruger/publish.md) |
| 07 | 损失厌恶 | 已完成（终章 · 本地成片） | 76.63s | 黄铜天平猛倾（+100 vs -100）+ 抛硬币赌注阶梯 + 1979 前景理论价值曲线（λ≈2.25）+ 1990 康奈尔马克杯（$2.87 vs $7.12）+ 远古口粮与 DNA 锁 + VIP 弹窗/炒股 K 线 + 全系列七枚徽章收官 | [分镜](ep07-loss-aversion/storyboard.md) · [3:4封面](ep07-loss-aversion/renders/cover_3x4.png) · [4:3封面](ep07-loss-aversion/renders/cover_4x3.png) · [预览总表](ep07-loss-aversion/review/sheet.jpg) · [发布文案](ep07-loss-aversion/publish.md) |

---

## 系列二：《数学反常识》

> **无限连载、不设固定集数与进度条**；采用画风 01「黑金观测仪」高精物理质感，75–80s 高密度钢炮节奏，纯净《We Never》卡点、零合成音效。

| 主题 | 状态 | 时长 | 核心案例 | 分镜、封面与预览表 |
|---|---|---|---|---|
| 加百列号角 | 已完成（本地/抖音成片） | 78.8s | 1641 托里拆利旋转体 `y = 1/x` 体积 `π` 有限但表面积 `∞` 无限的“油漆桶悖论” | [storyboard](series02-math-paradox/ep01-gabriels-horn/storyboard.md) · [3:4封面](series02-math-paradox/ep01-gabriels-horn/renders/cover_3x4.png) · [4:3封面](series02-math-paradox/ep01-gabriels-horn/renders/cover_4x3.png) · [预览总表](series02-math-paradox/ep01-gabriels-horn/review/sheet.jpg) |
| 巴拿赫–塔斯基悖论 | 第四版 | 61.73s | 从球面拿走一个点，沿着没有尽头的队伍寻找空位，再回到两个等大的球 | [第四版分镜](series02-math-paradox/ep02-banach-tarski-v4/storyboard.md) · [封面与发布文案](series02-math-paradox/ep02-banach-tarski-v4/publish.md) · [预览总表](series02-math-paradox/ep02-banach-tarski-v4/review/sheet.jpg) · [片尾](series02-math-paradox/ep02-banach-tarski-v4/review/ending.jpg) · [第三版](series02-math-paradox/ep02-banach-tarski-v3/storyboard.md) · [第二版](series02-math-paradox/ep02-banach-tarski-v2/storyboard.md) · [初版及数学说明](series02-math-paradox/ep02-banach-tarski/storyboard.md) |
| 体检“假阳性”陷阱 | 已完成 9:16 竖屏（本地成片） | 53.50s | 9:16 竖屏满屏实验版：1978 哈佛医学院测试（NEJM）+ 10,000 人激光扫阵 + 110 阳性聚拢（9.02%）+ 二次复查反转（90.75%），精准卡点《Gasolina》DJ Remix | [分镜](series02-math-paradox/ep04-false-positive-9x16/storyboard.md) · [3:4封面](series02-math-paradox/ep04-false-positive-9x16/renders/cover_3x4.png) · [4:3封面](series02-math-paradox/ep04-false-positive-9x16/renders/cover_4x3.png) · [9:16封面](series02-math-paradox/ep04-false-positive-9x16/renders/cover_9x16.png) · [预览总表](series02-math-paradox/ep04-false-positive-9x16/review/sheet.jpg) · [发布文案](series02-math-paradox/ep04-false-positive-9x16/publish.md) |
| 布雷斯悖论 | 已完成 v2（本地成片） | 78.80s | 2003 首尔清溪川拆高架 + 1990 纽约 42 街封路 + 1968 直观外环短跨桥 4000 车模型（65→80→85→65 分钟）+ 现实内卷升维 | [v2 分镜](series02-math-paradox/ep03-braess-v2/storyboard.md) · [3:4封面](series02-math-paradox/ep03-braess-v2/renders/cover_3x4.png) · [4:3封面](series02-math-paradox/ep03-braess-v2/renders/cover_4x3.png) · [预览总表](series02-math-paradox/ep03-braess-v2/review/sheet.jpg) · [发布文案](series02-math-paradox/ep03-braess-v2/publish.md) · [原 57.5s 试片](series02-math-paradox/ep03-braess/storyboard.md) |
| 帕隆多悖论 | 待制作 | — | 无限连载选题池（两个必输游戏轮流玩反而必赢） | — |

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
