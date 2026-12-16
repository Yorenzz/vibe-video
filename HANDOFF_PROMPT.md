# 「夜航船」·《七大认知陷阱》跨电脑接力提示词与作战手册

在另一台电脑拉下本仓库后，打开 Antigravity / Claude Code，**把下面「第一节」整段提示词直接复制发给 AI**，即可无缝接力制作第 3–7 集。

---

## 一、直接复制给新电脑 AI 的接力提示词

````markdown
你现在是我的抖音 / B站 / 小红书无旁白视觉科普频道「夜航船」的导演兼工程师，我们正在连载 7 集系列短片《七大认知陷阱》（使用代码逐帧渲染 skill：`https://github.com/HeyChengC/vibe-knowledge-film`）。

请先阅读当前仓库里的参考样本（用于像素级对齐画风、封面排版与 D 调无缝配乐规范）：
- 系列说明：`README.md`
- 第 2 集分镜与主控结构：`ep02-sunk-cost-v2/storyboard.md`、`ep02-sunk-cost-v2/film.js`
- 封面模板：`ep02-sunk-cost-v2/cover.html`、`channel-brand/collection_cover.html`
- D 调无缝电影感配乐模板：`ep02-sunk-cost-v2/make_bgm.py`

### 1. 当前进度与本次任务
- 已完成并成片：
  - `01 幸存者偏差`（`ep01-survivorship-bias/`）
  - `02 沉没成本陷阱`（`ep02-sunk-cost-v2/`，巴林银行 + 2018 *Science* 实验室小鼠）
- 后续规划：`03 锚定效应` → `04 巴纳姆效应` → `05 证实偏差` → `06 达克效应` → `07 损失厌恶`
- 本次任务：
  1. 先检查本机是否已全局安装 `vibe-knowledge-film` skill（含 `.venv`、Playwright + Chrome、`ffmpeg`/`ffprobe`、引擎字体 `engine/fonts/`；若未安装请先全局安装配置好）。
  2. 在本仓库根目录新建独立工程目录制作 **第 3 集《锚定效应》**（不要修改已有的 `ep01` / `ep02` 成品，也不要把工程建进全局 skill 目录）。

### 2. 必须严格遵守的创作与视觉铁律（前两集实战沉淀）
1. **先聊剧本，再写代码**：
   - 严禁选用无聊的教科书小事（如买滑雪票、看烂片、等公交）。
   - 必须挑**震撼真实历史/商业大案 + 顶刊反常识实验奇观 + 扎心现代消费/生活痛点**，核查真实年份、人名、论文出处与精确数字。
   - **先给我 2 套高能剧本组合方案**（含前 3 秒炸场钩子），等我拍板后再写 `storyboard.md` 和代码。
2. **黄金 3 秒倒叙钩子 & 紧凑节奏**：
   - 整片时长控制在 **105–130 秒**（1920×1080，30fps），节奏干脆不拖沓；
   - **0.35 秒内**必须砸出反常识视觉强冲突结果，绝不慢吞吞讲背景；
   - 少做白底 PPT 文字卡片，用一眼认得出的具象实物和真实动作演出概念；
   - **字幕安全区铁律**：所有画面主体、标签、卡片严守 `y <= 820`，底部 `820–1080` 只留给暗底渐变与单行字幕；片尾带真实参考文献卡与 `03 / 07` 系列标记。
3. **「夜航船」统一视觉体系（`B 寓言` 画风 + 典藏档案封面）**：
   - 主色板：深胡桃底 `#1C130E` / `#120D0A`、复古羊皮纸 `#EAE1CE`（网格 `#CFC2A6`）、鎏金渐变 `#FFF1CC → #E7C477 → #C39445 → #8C6223`、高亮朱红 `#FC593F` / `#C83520`。
   - 引擎代码注意：`engine/vk.js` 的缓动函数叫 `E.io3`（没有 `E.inOut2`）；不要在带平移/缩放的 `fr.g()` 内部嵌套 `fr.layer()`；渲染前必须用 `--sheet` / `--stills` / `--motion` 看图自查无遮挡重叠，并跑通 `--det`。
4. **定制电影感无缝配乐铁律（极其重要）**：
   - `engine/audio.py` 内置事件音效锁定在 **D 调（`D3 = 146.83 Hz`）**，定制 `make_bgm.py` **必须写在 D 小调 → 关系大调 F 大调**，避免差整音跑调冲突；
   - 全片使用**单一连续拍网（如 96 BPM）+ 跨小节重叠正弦交叉淡化的弦乐/大提琴底床 + 一条贯穿全片的 5 音核心主题变奏**；
   - **严禁**长时间机械循环同一个鼓点节奏，也**严禁**把乐句做成彼此割裂、毫无过渡的独立碎片——段落切换用共同枢轴和弦、2 小节配器渐入渐出与低音通鼓/气浪过门自然融合；混音后实测无削波（`max_volume <= -0.5 dB`）。

### 3. 本集全套交付物
1. `1920×1080 / 30fps` 混音终检成片 `renders/final.mp4`（同时确保单文件严格 `< 100 MiB`，方便直接推送 GitHub）；
2. 三版同系列高清封面（**4:3 横版 `1440×1080` 为主** + 3:4 竖版 `1080×1440` + 16:9 横版 `1920×1080`），顶部统一系列主标 **「七大认知陷阱」** + **7 格鎏金进度条（亮到第 `3 / 7` 格）**，渲染后逐张看图确认指引线与主建筑/文字零重叠；
3. 4 个严格 **≤30 字** 的系列标题 + 带 `#vibe知识大赏` 标签和第 4 集预告的简介文案。

请先检查环境，然后直接给我 **第 3 集《锚定效应》的 2 套高能剧本方案** 我们开聊！
````

---

## 二、新电脑环境快速部署清单

在新电脑拉取本仓库后，执行以下检查即可开干（以 macOS / Linux 为例）：

1. **全局安装 `vibe-knowledge-film` skill**（不要放在本仓库里）：
   - 推荐全局目录：`~/.gemini/config/skills/vibe-knowledge-film`（或新电脑对应的 AI Agent 全局 skill 路径）。
   - 确认内置 Python 虚拟环境已就绪，依赖包含 `playwright`、`numpy`、`scipy` 等；首次运行若提示缺 Playwright Chromium / 系统 Chrome，按提示安装即可。
   - 若 `engine/fonts/` 下缺少字体，运行 `python engine/get_fonts.py` 拉取：`NotoSerifSC-VF.ttf`、`NotoSansSC-VF.ttf`、`CormorantGaramond.ttf`、`JetBrainsMono.ttf`。
2. **确认 `ffmpeg` 与 `ffprobe` 在 `PATH` 中**（macOS Homebrew 默认在 `/opt/homebrew/bin/`）：
   - 运行 `engine/render.py` 时若报找不到 `ffmpeg`，在命令前加上 `PATH="/opt/homebrew/bin:$PATH"`。
3. **封面脚本路径约定**：
   - 各集的 `make_cover.py` 和 `channel-brand/make_collection_cover.py` 会把 `/engine/` 映射到本地全局 skill 的 `engine/` 目录；如新电脑 skill 路径不是 `/Users/yorenz/.gemini/config/skills/vibe-knowledge-film/engine`，让 AI 顺手改一下 `ENGINE = Path(...)` 即可。

---

## 三、前两集实操避坑备忘

### 1. 代码与渲染坑
* **缓动函数名**：`engine/vk.js` 里使用的是 `E.io3`，写 `E.inOut2` 会报 `TypeError`。
* **`fr.layer()` 作用域**：不要在带有 `at` / `s` / `rot` 变换的 `fr.g(...)` 内部调用 `fr.layer()`。
* **`VK` 解构**：用到颜色插值时别忘了把 `mix` 从 `VK` 里解构出来。
* **确定性校验**：成片前务必跑 `--det` 验证同帧两次渲染完全一致，避免 `Math.random()`（统一用 `VK.rng(seed)`）。
* **音频调性与混音**：`engine/audio.py` 的 `PENTA` / `CHORD` 全基于 `D3 = 146.83 Hz`，所以自定义配乐统一写 **D 小调 / F 大调**，才能与界面点按/警示音自然融为一体。

### 2. GitHub 单文件 100 MiB 红线
* 目前第 1 集 `ep01-survivorship-bias/renders/final.mp4` 为 `93.02 MiB`，第 2 集 `ep02-sunk-cost-v2/renders/final.mp4` 为 `55.74 MiB`，均在 GitHub 100 MiB 上限内。
* 如果后续第 3–7 集渲染超过 `95 MiB`，推送 GitHub 前可以先用 `ffmpeg` 微调 `crf`（如 `-crf 20` / `-crf 21`）或改用 Git LFS。

---

## 四、后续 03–07 集高能选题弹药库（供开聊参考）

* **03 锚定效应（Anchoring Effect）**：
  * *历史/实验*：2006 Englich & Mussweiler **德国资深法官掷“灌铅骰子”量刑实验**（掷出 9 点比 3 点平均多判 3 个月，哪怕法官明知是随机骰子）；
  * *商业奇观*：**史蒂夫·乔布斯 2010 年 iPad 发布会**（巨幕先挂 `$999` 锚点再一锤砸碎变 `$499`）；或萨尔瓦多·佩尔「大溪地黑珍珠」从滞销到天价拍卖行锚定；
  * *现代痛点*：电商“原价 ¥1999 限时 ¥299”、SaaS 价格表中间档“诱饵套餐”。
* **04 巴纳姆效应（Barnum Effect）**：
  * *实验奇观*：1948 Bertram Forer **课堂“一模一样的人格测试”实验**（39 名学生给同一份剪自星座书的评价打出 4.26 / 5 分超高准确度）；
  * *现代痛点*：星座运势、MBTI 十六型人格标签、AI 算命与算法读心术。
* **05 证实偏差（Confirmation Bias）**：
  * *实验奇观*：1960 Peter Wason **「2–4–6」数字规则实验**（人们拼命举正例验证猜测，几乎从不尝试反例证伪）；或挑战者号发射前忽略少数冷门 O 型环失败数据；
  * *现代痛点*：信息茧房、炒股只看利好新闻、争吵时只搜支持自己的证据。
* **06 达克效应（Dunning–Kruger Effect）**：
  * *荒诞真实大案*：1995 年匹兹堡银行劫匪 **McArthur Wheeler 往脸上抹柠檬汁抢银行**（误以为隐形墨水能让摄像头看不见自己），直接催生 1999 年 Dunning & Kruger 经典论文；
  * *现代痛点*：刚学三天 AI / 炒股时的“愚昧之巅”盲目自信，与持续深入后的“绝望之谷”。
* **07 损失厌恶（Loss Aversion）**：
  * *顶刊核心*：Kahneman & Tversky 前景理论（失去 100 块的痛苦 ≈ 捡到 200–250 块的快乐，不对称斜率 `≈ 2.25×`）；可结合高尔顿/职业高尔夫球手保帕 vs 抓鸟数据（Pope & Schweitzer 2011 *AER*）；
  * *现代痛点*：免费试用 7 天到期自动扣费、买后不舍得退的“拥有感”、亏钱死扛赚钱秒跑。

---

## 五、抖音 / B站发布与运营备忘

1. **发布节奏**：新号切忌 2 小时内连发，建议**每天 1 条**固定晚高峰 `18:30–19:30`（最多一天 2 条且间隔 6–8 小时），其余存货用**网页端创作者平台「定时发布」**排期。
2. **封面适配**：
   - 抖音主页用 `cover_3x4.png`，抖音合集广场用 [collection_cover_1x1.png](channel-brand/renders/collection_cover_1x1.png)；
   - B 站 / 小红书横竖图优先 `cover_4x3.png` 或 `cover_16x9.png`（合集对应 `collection_cover_4x3.png` / `collection_cover_16x9.png`）。
3. **如果想在抖音蹭热门曲库原声流量**：
   可以用下面这组命令导出**「仅保留交互音效、不含自制 BGM」**的抖音专用版，上传时再在抖音曲库挂载 **`We Never`（开智小曲）**、**`Chaikovsky`**、**`Gasolina`**、**`Experience`**、**`Memory Reboot`**、**`Can You Hear The Music`** 等热门纯音/外语曲目：
   ```bash
   # 不传 --bgm 时 engine/audio.py 只合成事件音效并输出到 renders/final.mp4（可先备份原 final.mp4）：
   cp renders/final.mp4 renders/final_with_bgm.mp4
   python /Users/yorenz/.gemini/config/skills/vibe-knowledge-film/engine/audio.py . --wav-only
   ffmpeg -y -i renders/raw.mp4 -i audio/score.wav -c:v copy -c:a aac -b:a 192k renders/final_douyin_nobgm.mp4
   ```
4. **首评置顶钩子 + 标签**：固定 3–5 个精准标签（`#vibe知识大赏 #认知思维 #心理学 #商业逻辑` + 本集核心词），发完后立刻在评论区置顶一条低门槛互动问题拉高完播与评论率。
