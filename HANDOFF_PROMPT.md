# 「夜航船」抖音视觉科普工坊 · 跨电脑接力提示词与作战手册

在另一台电脑拉下本仓库后，打开 Antigravity / Claude Code，**把下面「第一节」整段提示词直接复制发给 AI**，即可无缝接力制作两个系列的新集。

---

## 一、直接复制给新电脑 AI 的接力提示词

````markdown
你现在是我的**专攻抖音流量的无旁白视觉科普频道「夜航船」**的导演兼工程师。当前仓库并行维护两个抖音系列（核心逐帧渲染引擎为 `vibe-knowledge-film`，仓库 `.agents/skills/` 内置 7 个辅助风格、卡点、竖屏与动效技能）：
- **系列一《七大认知陷阱》**（7 集完结向，暖胡桃羊皮纸典藏档案风，`105–130s`，保留 `X / 7` 进度条）
- **系列二《数学反常识》**（**无限连载、不设固定集数/总集数/进度条**，画风 01「黑金观测仪」高精物理质感，`75–80s` 钢炮节奏，纯《We Never》卡点、零合成音效）

**平台与流程红线（最高优先级）**：
1. **只产出抖音视频，专攻抖音流量**：不做 B 站、小红书、YouTube 等其他平台版本、封面或文案。
2. **先聊透定稿，最后统一渲染**：在讨论选题、剧本、文案、台词节奏、画风细节期间，**不要每次微调都渲染完整视频**；先出文字剧本与关键静帧原型讨论到双方拍板定稿，最后再一次性渲染成片与封面。
3. **视频成片不上传 GitHub**：`.mp4` 已被 `.gitignore` 忽略，本地渲染成片直接用于发抖音即可，GitHub 仅保存源码、分镜脚本、抖音封面和 `review/sheet.jpg` 预览缩略图。

请先阅读仓库参考样本以对齐规格：
- 总览与技能目录：`README.md`
- 系列一最新样本（76.63 秒，独立故事与三版封面）见 `ep05-confirmation-bias-v3/storyboard.md`、`ep05-confirmation-bias-v3/film.js` 和 `ep05-confirmation-bias-v3/render_final.py`。
- 系列一物理材质参考（95.8 秒）见 `ep03-anchoring-effect/storyboard.md`、`ep03-anchoring-effect/film.js`、`ep03-anchoring-effect/shared_visuals.js`、`ep03-anchoring-effect/cover.html`。
- 系列一早先样本（定制 D 调配乐模板参考）：`ep02-sunk-cost-v2/make_bgm.py`
- 系列二样本（黑金观测仪高精物理风 + 78.8s 高密度无音效纯 BGM 版）：`series02-math-paradox/ep01-gabriels-horn/storyboard.md`、`series02-math-paradox/ep01-gabriels-horn/film.js`、`series02-math-paradox/ep01-gabriels-horn/shared_visuals.js`、`series02-math-paradox/ep01-gabriels-horn/cover.html`

### 1. 当前双系列进度
- **系列一《七大认知陷阱》**（7 集完结向）：
  - 已完成：`01 幸存者偏差`（`ep01-survivorship-bias/`）、`02 沉没成本陷阱`（`ep02-sunk-cost-v2/`）、`03 锚定效应`（`ep03-anchoring-effect/`，95.8s）
  - 本地成片：`04 巴纳姆效应`（`ep04-barnum-effect-v3/`，76.63s，封面和正片共用 film.js，前两版保留在 `ep04-barnum-effect/` 和 `ep04-barnum-effect-v2/`）
  - `05 证实偏差` 第三版已在本地完成（`ep05-confirmation-bias-v3/`，76.63 秒）。前两版保留在 `ep05-confirmation-bias/` 和 `ep05-confirmation-bias-v2/`。
  - 待制作 `06 达克效应` → `07 损失厌恶`
  - 每集独立成篇。首次观看的观众也能理解本集的开场、案例和结论。
- **系列二《数学反常识》**（无限连载，不设集数编号）：
  - 已完成：《加百列号角》（`series02-math-paradox/ep01-gabriels-horn/`，78.8s）
  - 《巴拿赫–塔斯基悖论》第四版在 `series02-math-paradox/ep02-banach-tarski-v4/`，61.73 秒。配对完成后光点汇回双球，末句回应开场，音乐和画面渐隐。`review/ending.mp4` 可单独预览片尾。
  - 《巴拿赫–塔斯基悖论》第三版在 `series02-math-paradox/ep02-banach-tarski-v3/`，55.37 秒。蓝色球体上的无限队伍退一步补回空位，镜头追向队尾。结尾对比有限与无限的配对。前两版分别保留在 `series02-math-paradox/ep02-banach-tarski/` 和 `series02-math-paradox/ep02-banach-tarski-v2/`。
  - 《布雷斯悖论》试片在 `series02-math-paradox/ep03-braess/`。开场 8.6 秒见 `review/hook.mp4`，完整试片 57.5 秒见 `renders/final.mp4`。4000 辆车是教材模型设定。
  - 后续选题池（按讨论顺序随选随更）：体检“假阳性”陷阱、帕隆多悖论、辛普森悖论等
- 本次任务：
  1. Windows 按 README 的 Windows x64 快速开始配置项目内引擎，使用 render.cmd。macOS 先检查本机是否已全局安装 `vibe-knowledge-film` skill（含 `.venv`、Playwright + Chrome、`ffmpeg`/`ffprobe`、引擎字体 `engine/fonts/`；若未安装请先全局安装配置好）。
  2. 等我指定做「系列一第 X 集」还是「系列二新选题」后，在对应目录新建独立工程（不改动已完结目录）。

### 2. 必须严格遵守的创作与视觉铁律
0. **平台红线：只做抖音，专攻抖音流量**：
   - 全流程（选题、前 3 秒钩子、画幅、配乐、封面、标题与首评）完全服务于抖音推荐算法（**5 秒完播率、复播率、点赞/评论/转发互动率**）；
   - **黄金开场与互动**：0.35 秒强视觉冲突 + 前 3 秒抛反常识结论或“先猜后揭晓”互动钩子，结尾必给低门槛评论区互动题；
   - **画幅策略**：支持 16:9 知识大赏横屏或 9:16（`1080×1920`，结合 `.agents/skills/vibe-knowledge-director/formats/vertical-beat.md` 避让顶部 180px / 底部 220px / 右侧 120px 抖音交互区）竖屏，一切以完播与起量为准。
1. **先聊剧本，不附和、严审时长**：
   - 严禁选用无聊的教科书小事；必须挑**震撼真实历史/科学奇观 + 反常识推理高潮 + 扎心现实直觉碰撞**，核查真实年份、人名、论文或数学推导。
   - **先给文字版剧本/台词总览与节奏判断**（若感觉过长拖沓直接主动砍节压缩），双方敲定后再写 `storyboard.md` 和代码。
2. **黄金 3 秒倒叙钩子 & 高密度节奏**：
   - **系列一**控制在 **105–130 秒**；**系列二**主打 **75–80 秒钢炮节奏**（台词约 22–26 句，信息密度拉满，绝不凑时长）；
   - **0.35 秒内**必须砸出强冲突结果或奇观，少做白底 PPT 文字卡片，用高精度实物与真实物理逻辑（如 3D 遮挡层序、重力朝向、流体轨迹）演出概念；
   - **字幕安全区铁律**：所有画面主体、标签、卡片严守 `y <= 820`，底部 `820–1080` 只留给暗底渐变与单行字幕。
3. **双系列视觉与无集数规范**：
   - **系列一《七大认知陷阱》**：暖胡桃羊皮纸风（`#1C130E` / `#EAE1CE` / 鎏金），封面与片尾带 `0X / 07` 系列进度条。
   - **系列二《数学反常识》**：黑金观测仪风（玄黑曜石底 `#080A0F` / `#0D1119`、观测镀金 `#E8C170` / `#C4933F`、高亮朱红 `#FF4D38`），**严禁出现任何集数编号、`/ 05` 总数标记或 `SERIES 02` / `PARADOX 01` 字样**，品牌统一仅写 `夜航船 · 数学反常识` + 金线星标。
   - **引擎踩坑点**：`engine/vk.js` 的缓动函数叫 `E.io3`（没有 `E.inOut2`）；不要在带平移/缩放的 `fr.g()` 内部嵌套 `fr.layer()`；成片渲染前必须先用 `--sheet` / `--stills` 看图自查无遮挡重叠，并跑通 `--det`。
4. **配乐与网页端直发铁律**：
   - **默认零程序合成音效 + 本地直混纯净 BGM**：两个系列现在均默认**不加程序合成点击/叮当音效**，直接精准对齐并混入仓库自带的纯净热门 BGM（`.agents/skills/vibe-knowledge/assets/music/vibe-bgm.m4a` 即 112.9 BPM《We Never (Remix)》，踩准 `17.10s LIFT 1` 进片名卡与 `76.62s DIP` 进破局回场；或使用 `bgm-default.mp3`《千年之后（氛围版）》），产出可直接上传**抖音网页端创作者平台**的带声 `final.mp4`（网页端无曲库挂载且与手机草稿箱不互通）；
   - 如个别集数确需定制 D 调原声再启用 `engine/audio.py`（D 小调 / F 大调对齐 `D3 = 146.83 Hz`，混音 `max_volume <= -0.5 dB`）。

### 3. 本集全套交付物（专供抖音，本地渲染不推 GitHub）
1. **抖音本地成片 MP4**（横屏 `1920×1080 / 30fps`，或竖屏 `1080×1920 / 30fps`；保留在本地 `renders/final.mp4` 直接发抖音，不提交 GitHub）；
2. **抖音专用高清封面**：
   - **横屏视频**：必交 **3:4 竖封面（`1080×1440`，个人主页网格）** + **4:3 横封面（`1440×1080`，创作者平台推荐卡）**（按需附 `16:9` 首帧）；
   - **竖屏视频**：必交 **3:4 竖封面（`1080×1440`）** + **9:16 竖屏封面（`1080×1920`）**；
   - 渲染后逐张看图确认视觉主体完整在安全边距内、无物理错位、无字图遮挡；
3. 4 个**包含前缀在内严格 ≤30 字**（如带 `七大认知陷阱04|` 占 9 字，则后半句含标点/数字限 ≤21 字）的抖音高点击率标题 + 抖音短简介 + 3–5 个精准抖音话题标签（含 `#vibe知识大赏`）+ **首评置顶互动文案**。

请先检查本地环境，然后问我这次要开 **系列一第 6 集《达克效应》** 还是 **系列二《数学反常识》的新选题**！
````

---

## 二、新电脑环境快速部署清单

在新电脑拉取本仓库后，执行以下检查即可开干（以 macOS / Linux 为例）：

Windows 请按 README 配置，以下全局安装步骤适用于 macOS。

1. **全局安装 `vibe-knowledge-film` skill**（主渲染引擎，建议放在全局技能目录而非项目仓库）：
   - 推荐全局目录：`~/.gemini/config/skills/vibe-knowledge-film`（或新电脑对应的 AI Agent 全局 skill 路径）。
   - 确认内置 Python 虚拟环境已就绪，依赖包含 `playwright`、`numpy`、`scipy` 等；首次运行若提示缺 Playwright Chromium / 系统 Chrome，按提示安装即可。
   - 若 `engine/fonts/` 下缺少字体，运行 `python engine/get_fonts.py` 拉取：`NotoSerifSC-VF.ttf`、`NotoSansSC-VF.ttf`、`CormorantGaramond.ttf`、`JetBrainsMono.ttf`。
2. **工作区技能与音乐素材已随仓库自带**：
   - `.agents/skills/` 下已内置 `vibe-knowledge-director`、`vibe-zhishi`、`vibe-knowledge`、`ai-teardown`、`vibe-explainer-video`、`vibe-knowledge-awards-production`、`remotion-code-motion-explainer` 共 7 个技能。
   - 《We Never (Remix)》标准卡点音频已自带于 `.agents/skills/vibe-knowledge/assets/music/vibe-bgm.m4a`（约 160s，112.9 BPM）。
3. **确认 `ffmpeg` 与 `ffprobe` 在 `PATH` 中**（macOS Homebrew 默认在 `/opt/homebrew/bin/`）：
   - 运行 `engine/render.py` 时若报找不到 `ffmpeg`，在命令前加上 `PATH="/opt/homebrew/bin:$PATH"`。
4. **封面脚本路径约定**：
   - 封面脚本优先使用项目内的 `.venv/vibe-knowledge-film/engine`，其次使用用户目录下的 `.gemini/config/skills/vibe-knowledge-film/engine`。

---

## 三、实操避坑备忘

### 1. 代码、物理写实与渲染坑
* **缓动函数名**：`engine/vk.js` 里使用的是 `E.io3`，写 `E.inOut2` 会报 `TypeError`。
* **`fr.layer()` 作用域**：不要在带有 `at` / `s` / `rot` 变换的 `fr.g(...)` 内部调用 `fr.layer()`。
* **`VK` 解构**：用到颜色插值时别忘了把 `mix` 从 `VK` 里解构出来。
* **确定性校验与字号坑**：成片前务必跑 `--det` 验证同帧两次渲染完全一致，避免 `Math.random()`（统一用 `VK.rng(seed)`）；同时 Canvas 绘制超大号数字时避免 `size > 160` 叠加高 `glow (> 28)` 或生僻 Unicode 箭头符号（如 `⇢`），防止 Chromium Skia 光栅化亚像素抖动触发 `--det` 误报。
* **物理写实与 3D 遮挡层序自查**：绘制容器、流体、几何旋转体时，必须按真实物理拆分层序——如倾倒油漆的提桶，提手必须铰接在前中心支耳并受重力垂直向下悬垂；漏斗/圆锥口部需拆成“远端半椭圆（最先画）→ 流体柱（中间画）→ 近端半椭圆（最后遮挡流体）”三层，绝不让液体浮在物理前景之外或穿帮。封面排版时主物体需完整留出安全边距，避免在 `3:4` 与 `4:3` 裁剪间被切边。
* **音频调性与纯净度**：系列二不混入程序合成音效，直接以 `vibe-bgm.m4a` 或静音视频配合抖音曲库；系列一使用 `engine/audio.py` 时，自定义配乐统一写 **D 小调 / F 大调**（对齐 `D3 = 146.83 Hz`）。

### 2. 视频成片不入库规范
* 仓库根目录 [`.gitignore`](.gitignore) 已配置忽略所有 `*.mp4`、`*.mov`、`*.mkv` 及 `ep*/audio/*.wav`、`series*/**/audio/*.wav`。
* 历史早期提交过的旧视频也已从 Git 追踪索引移出（本地磁盘保留不删）。新集完成渲染后**只保留本地用于发布抖音**，无需压缩或折腾 Git LFS，直接提交源码、分镜、`renders/cover_*.png` 和 `review/sheet.jpg` 即可。

---

## 四、后续选题弹药库（供开聊参考）

### 系列一：《七大认知陷阱》（待做 06–07）
* **04 巴纳姆效应（Barnum Effect）** 已完成。福勒 1949 年论文表 I 的测试评分中，39 人有 38 人给出 4 或 5 分。见 [分镜及出处](ep04-barnum-effect-v3/storyboard.md)。
* **05 证实偏差（Confirmation Bias）** 已完成。由哥伦比亚号事故调查中的决策过程切入，再用马德里指纹误认和耳机评论展示证据取舍。见 [分镜及出处](ep05-confirmation-bias-v3/storyboard.md)。
* **06 达克效应（Dunning–Kruger Effect）**：1995 McArthur Wheeler 往脸上抹柠檬汁抢银行案 + “愚昧之巅”到“绝望之谷”。
* **07 损失厌恶（Loss Aversion）**：Kahneman & Tversky 前景理论（痛感约 `2.25×` 快乐）+ 职业高尔夫保帕 vs 抓鸟数据（Pope & Schweitzer 2011 *AER*）+ 自动续费/亏钱死扛。

### 系列二：《数学反常识》（无限连载选题池，不设集数）
* **体检“假阳性”陷阱（贝叶斯基准率谬误）**：99% 准确率的检测仪，查出阳性后真实患病概率往往不到 10%。
* **帕隆多悖论（Parrondo's Paradox）**：两个单玩长期必输的游戏，按特定顺序交替着玩，期望收益竟然逆转为稳赢？
* **其他备选**：辛普森悖论（分组全赢合并全输）、蒙提霍尔三门问题、生日悖论、希尔伯特无限旅馆。

---

## 五、抖音专攻发布与流量运营备忘

1. **发布节奏**：新号切忌 2 小时内连发，建议**每天 1 条**固定晚高峰 `18:30–19:30`（最多一天 2 条且间隔 6–8 小时），其余存货用**抖音网页端创作者平台「定时发布」**排期。
2. **抖音封面适配**：
   - 抖音上传横屏视频时，同时配置 **`cover_3x4.png`（个人主页 3:4 竖封面，`1080×1440`）** 与 **`cover_4x3.png`（横版 4:3 封面，`1440×1080`）**，避免平台自动裁切压字（竖屏视频配 `cover_3x4.png` / `9:16`）；
   - 系列一合集广场使用 [collection_cover_1x1.png](channel-brand/renders/collection_cover_1x1.png)（1:1 正方形）。
3. **抖音网页端发布与曲库配乐实操提醒**：
   - **网页端无音乐库且草稿箱与手机端不互通**：如果在电脑网页端创作者平台直接上传或“定时发布”，务必使用已本地混好纯净 BGM 的 `final.mp4`（如内置 `vibe-bgm.m4a`《We Never (Remix)》或 `.agents/skills/vibe-explainer-video/kit/bgm-default.mp3`《千年之后（氛围版）》）。
   - 如果想挂平台内其他热歌（如 **`Gasolina`**、**`Chaikovsky`**、**`Experience`** 等），可将纯净无声 `renders/raw.mp4` AirDrop 到手机抖音挂载曲库，或用桌面剪映云草稿混音后发布。
4. **首评置顶钩子 + 标签**：固定 3–5 个精准标签（`#vibe知识大赏 #数学思维 #反常识 #硬核科普` 等），发完后立刻在评论区置顶一条低门槛互动问题拉高完播与评论率。
