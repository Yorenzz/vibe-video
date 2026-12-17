---
name: vibe-knowledge-awards-production
description: >
  Vibe 知识大赏单文件 HTML 科普动画制作实战教程与 1–5 代提示词演进参考。
  内含《记忆再巩固》176 秒 1080p 单文件 HTML 源码、1 到 5 代提示词演进记录、puppeteer-core + ffmpeg 逐帧渲染脚本及发布运营文案。
  当用户想参考提示词演进方法论、用单文件 HTML 快速制作无旁白科普短片或查阅《记忆再巩固》案例源码时使用。
---

# Vibe 知识大赏动画视频制作实战指南（Prompt 演进与单文件 HTML 渲染）

本 skill 整理自实战案例仓库 `Vibe-Knowledge-Awards-Video-Production`（《你从未真正"记住"过任何事》176 秒 · 1080p · 30fps · 零外部素材单文件 HTML 制作全流程）。

> 注：原仓库中的 65 MiB 成品示例视频 `记忆再巩固_1080p_发布版.mp4` 为避免触发 GitHub 100 MiB 单文件限制未随 skill 复制入库，其余源码、提示词、渲染脚本与发布文案均完整保留。

## 包含文件

- [完整实战教程 README.md](./README.md)：六阶段制作流程、选题公式、具象化锚点演进、技术踩坑与运营复盘
- 1–5 代提示词演进记录（`prompts/`）：
  - [01-初版分镜提示词.md](./prompts/01-初版分镜提示词.md)
  - [02-方法论提炼-汤姆CC.md](./prompts/02-方法论提炼-汤姆CC.md)
  - [03-网页Gemini单文件版.txt](./prompts/03-网页Gemini单文件版.txt)
  - [04-150s加长版提示词.txt](./prompts/04-150s加长版提示词.txt)
  - [05-画面重构提示词.txt](./prompts/05-画面重构提示词.txt)
- 工具脚本（`tools/`）：
  - [tools/check.js](./tools/check.js)
  - [tools/render.js](./tools/render.js)（`puppeteer-core` + `ffmpeg` 将单文件 HTML 逐帧渲染为 1080p MP4）
- 成品源码与运营文案：
  - [记忆再巩固_最终版.html](./记忆再巩固_最终版.html)
  - [发布文案.md](./发布文案.md)

## 使用方式

1. 撰写新片提示词或排查“画面不够直观/不够长”时，按顺序对照 `prompts/01` → `05` 学习具象化重构技巧与单文件约束。
2. 复用单文件 HTML 渲染管线时，参考 [README.md](./README.md) 第六节运行 `tools/render.js`。
